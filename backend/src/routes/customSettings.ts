import { Router } from 'express';
import { CustomSettingsController } from '../controllers/customSettingsController';

const router = Router();

/**
 * @swagger
 * components:
 *   schemas:
 *     CustomSettings:
 *       type: object
 *       properties:
 *         gridOrder:
 *           type: array
 *           items:
 *             type: string
 *           example: ["memo", "calendar", "household", "empty"]
 *         theme:
 *           type: object
 *           properties:
 *             background:
 *               type: string
 *               example: "#f5f5f5"
 *             primary:
 *               type: string
 *               example: "#2196F3"
 *             text:
 *               type: string
 *               example: "#333333"
 *         typography:
 *           type: object
 *           properties:
 *             fontSize:
 *               type: number
 *               example: 16
 *             fontFamily:
 *               type: string
 *               example: "system"
 *             fontWeight:
 *               type: string
 *               example: "normal"
 *         background:
 *           type: object
 *           properties:
 *             type:
 *               type: string
 *               enum: ["color", "gradient", "image"]
 *               example: "color"
 *             value:
 *               type: string
 *               example: "#f5f5f5"
 *             opacity:
 *               type: number
 *               example: 1
 */

/**
 * @swagger
 * /api/settings/{userId}:
 *   get:
 *     summary: 사용자 커스텀 설정 조회
 *     tags: [Settings]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: 사용자 ID
 *     responses:
 *       200:
 *         description: 설정 조회 성공
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 settings:
 *                   $ref: '#/components/schemas/CustomSettings'
 *       400:
 *         description: 잘못된 요청
 *       500:
 *         description: 서버 오류
 */
router.get('/:userId', CustomSettingsController.getSettings);

/**
 * @swagger
 * /api/settings/{userId}:
 *   put:
 *     summary: 사용자 커스텀 설정 업데이트
 *     tags: [Settings]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: 사용자 ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CustomSettings'
 *     responses:
 *       200:
 *         description: 설정 업데이트 성공
 *       400:
 *         description: 잘못된 요청
 *       500:
 *         description: 서버 오류
 */
router.put('/:userId', CustomSettingsController.updateSettings);

/**
 * @swagger
 * /api/settings/{userId}/toggle-dark-mode:
 *   post:
 *     summary: 다크모드 토글
 *     tags: [Settings]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: 사용자 ID
 *     responses:
 *       200:
 *         description: 다크모드 토글 성공
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 settings:
 *                   $ref: '#/components/schemas/CustomSettings'
 *       400:
 *         description: 잘못된 요청
 *       500:
 *         description: 서버 오류
 */
router.post('/:userId/toggle-dark-mode', CustomSettingsController.toggleDarkMode);

/**
 * @swagger
 * /api/settings/{userId}/reset:
 *   post:
 *     summary: 사용자 커스텀 설정 초기화
 *     tags: [Settings]
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *         description: 사용자 ID
 *     responses:
 *       200:
 *         description: 설정 초기화 성공
 *       400:
 *         description: 잘못된 요청
 *       500:
 *         description: 서버 오류
 */
router.post('/:userId/reset', CustomSettingsController.resetSettings);

export default router;
