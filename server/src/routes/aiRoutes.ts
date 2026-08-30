import { Router } from 'express';
import { aiController } from '../controllers/aiController.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.use(requireAuth);

router.post('/summarize', (req, res) => aiController.summarize(req, res));
router.post('/analyze', (req, res) => aiController.analyze(req, res));
router.post('/explain', (req, res) => aiController.explain(req, res));
router.post('/generate-reply', (req, res) => aiController.generateReply(req, res));
router.post('/enhance-draft', (req, res) => aiController.enhanceDraft(req, res));

export default router;
