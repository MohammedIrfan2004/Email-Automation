import { Router } from 'express';
import { authController } from '../controllers/authController.js';

const router = Router();

router.post('/register', (req, res) => authController.register(req, res));
router.post('/login', (req, res) => authController.login(req, res));
router.get('/google', (req, res) => authController.getGoogleAuthUrl(req, res));
router.get('/google/callback', (req, res) => authController.handleGoogleCallback(req, res));
router.get('/me', (req, res) => authController.getMe(req, res));
router.post('/logout', (req, res) => authController.logout(req, res));
router.post('/demo', (req, res) => authController.enableDemoMode(req, res));

export default router;
