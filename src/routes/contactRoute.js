import { Router } from 'express';
import { contactAgent } from '../controllers/contactController.js';

const router = Router();

router.post('/contact-agent', contactAgent);

export default router; 