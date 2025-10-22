import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import swaggerJsdoc from 'swagger-jsdoc';
import swaggerUi from 'swagger-ui-express';
import cron from 'node-cron';

import authRoutes from './routes/auth';
import customSettingsRoutes from './routes/customSettings';
import folderRoutes from './routes/folders';
import memoRoutes from './routes/memos';
import goalRoutes from './routes/goals';
import eventRoutes from './routes/events';
import aiRoutes from './routes/ai';
import { folderService } from './services/folderService';

// 환경 변수 로드
dotenv.config();

const app = express();
const PORT = parseInt(process.env.PORT || '3001', 10);

// Swagger 설정
const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Rotora API',
      version: '1.0.0',
      description: 'Rotora 앱을 위한 REST API',
    },
    servers: [
      {
        url: `http://localhost:${PORT}`,
        description: 'Development server',
      },
    ],
  },
  apis: ['./src/routes/*.ts'],
};

const specs = swaggerJsdoc(swaggerOptions);

// 미들웨어
app.use(cors());
app.use(express.json());

// Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

// 라우트
app.use('/api/auth', authRoutes);
app.use('/api/settings', customSettingsRoutes);
app.use('/api/folders', folderRoutes);
app.use('/api/memos', memoRoutes);
app.use('/api/goals', goalRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/ai', aiRoutes);

// 기본 라우트
app.get('/', (req, res) => {
  res.json({
    message: 'Rotora API Server',
    version: '1.0.0',
    docs: `/api-docs`,
  });
});

// 404 핸들러
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
  });
});

// 에러 핸들러
app.use(
  (
    error: any,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.error('Error:', error);
    res.status(500).json({
      success: false,
      message: '서버 내부 오류가 발생했습니다.',
    });
  }
);

// 매일 자정에 10일 이상 지난 휴지통 항목 자동 삭제
cron.schedule('0 0 * * *', async () => {
  console.log('🗑️ 휴지통 자동 정리 시작...');
  try {
    const deletedCount = await folderService.cleanupOldTrash();
    console.log(`✅ ${deletedCount}개의 오래된 항목이 삭제되었습니다.`);
  } catch (error) {
    console.error('❌ 휴지통 정리 중 오류:', error);
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`🚀 Rotora Server running on port ${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}/api-docs`);
  console.log(`🌐 Network access: http://192.168.11.9:${PORT}/api-docs`);
  console.log(`🗑️ 휴지통 자동 정리: 매일 자정`);
});
