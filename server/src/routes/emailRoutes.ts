import { Router } from 'express';
import { emailController } from '../controllers/emailController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.use(requireAuth);

router.get('/', (req, res) => emailController.getThreads(req, res));
router.get('/:id', (req, res) => emailController.getThreadById(req, res));
router.post('/:id/action', (req, res) => emailController.updateAction(req, res));
router.post('/send', (req, res) => emailController.sendEmail(req, res));

export default router;
