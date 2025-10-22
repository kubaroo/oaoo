import express from 'express';
import { memoController } from '../controllers/memoController';

const router = express.Router();

/**
 * @swagger
 * /api/memos/{userId}:
 *   get:
 *     summary: 사용자의 모든 메모 조회
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: 메모 목록
 */
router.get('/:userId', (req, res) => memoController.getUserMemos(req, res));

/**
 * @swagger
 * /api/memos/{userId}/folder/{folderId}:
 *   get:
 *     summary: 특정 폴더의 메모 조회
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: folderId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: 메모 목록
 */
router.get('/:userId/folder/:folderId', (req, res) => memoController.getFolderMemos(req, res));

/**
 * @swagger
 * /api/memos/{userId}:
 *   post:
 *     summary: 새 메모 생성
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               folderId:
 *                 type: string
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *     responses:
 *       200:
 *         description: 생성된 메모
 */
router.post('/:userId', (req, res) => memoController.createMemo(req, res));

/**
 * @swagger
 * /api/memos/{userId}/{memoId}:
 *   put:
 *     summary: 메모 수정
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: memoId
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               content:
 *                 type: string
 *               isPinned:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: 수정된 메모
 */
router.put('/:userId/:memoId', (req, res) => memoController.updateMemo(req, res));

/**
 * @swagger
 * /api/memos/{userId}/{memoId}:
 *   delete:
 *     summary: 메모 삭제
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *       - in: path
 *         name: memoId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: 삭제 성공
 */
router.delete('/:userId/:memoId', (req, res) => memoController.deleteMemo(req, res));

/**
 * @swagger
 * /api/memos/{userId}/search:
 *   get:
 *     summary: 메모 검색
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *       - in: query
 *         name: query
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: 검색 결과
 */
router.get('/:userId/search', (req, res) => memoController.searchMemos(req, res));

export default router;
