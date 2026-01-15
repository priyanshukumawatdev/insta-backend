import express from 'express';
import { verifyToken } from '../middleware/Auth.js';
import * as InstaUserController from '../controller/InstaUserController.js';
const router = express.Router();

router.post('/save',InstaUserController.save);
router.post('/login',InstaUserController.login);
router.get('/fetch',verifyToken,InstaUserController.fetch);

export default router;