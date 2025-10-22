import express from 'express';
import { folderController } from '../controllers/folderController';

const router = express.Router();

/**
 * @swagger
 * /api/folders/{userId}:
 *   get:
 *     summary: 사용자의 모든 폴더 조회
 *     parameters:
 *       - in: path
 *         name: userId
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: 폴더 목록
 */
router.get('/:userId', (req, res) => folderController.getFolders(req, res));

/**
 * @swagger
 * /api/folders/{userId}:
 *   post:
 *     summary: 새 폴더 생성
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
 *               name:
 *                 type: string
 *               icon:
 *                 type: string
 *               type:
 *                 type: string
 *     responses:
 *       200:
 *         description: 생성된 폴더
 */
router.post('/:userId', (req, res) => folderController.createFolder(req, res));

/**
 * @swagger
 * /api/folders/{userId}/{folderId}:
 *   put:
 *     summary: 폴더 수정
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
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               icon:
 *                 type: string
 *     responses:
 *       200:
 *         description: 수정된 폴더
 */
router.put('/:userId/:folderId', (req, res) => folderController.updateFolder(req, res));

// 휴지통 폴더 조회
router.get('/:userId/trash', (req, res) => folderController.getTrashFolders(req, res));

// 폴더를 휴지통으로 이동
router.post('/:userId/:folderId/trash', (req, res) => folderController.moveToTrash(req, res));

// 폴더 복구
router.post('/:userId/:folderId/restore', (req, res) => folderController.restoreFolder(req, res));

// 폴더 영구 삭제
router.delete('/:userId/:folderId/permanent', (req, res) => folderController.permanentlyDeleteFolder(req, res));

export default router;
