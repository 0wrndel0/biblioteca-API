
import express from 'express';
import adminController from '../controllers/adminController.js';

const router = express.Router();

router.get('/dashboard', adminController.getDashboard);
router.get('/users/with-active-loans', adminController.getUsersWithLoans);
router.get('/books/most-borrowed', adminController.getMostBorrowed);
router.get('/fines', adminController.getFines);

export default router;
