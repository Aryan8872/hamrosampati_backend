import express from 'express';
import { getData, createData, updateData } from '../controllers/index.js';
import contactRoute from './contactRoute.js';

const router = express.Router();

// Define routes
router.get('/user', getData);
router.post('/user', createData);
router.put('/user/:id', updateData);

router.use('/', contactRoute);

export default router;