import express from 'express'
import { addProduct, getAllProduct, deleteProduct } from '../controller/producrController.js'
import adminAuth from '../middleware/adminAuth.js'
import upload from '../middleware/multer.js'

const router = express.Router()

router.post('/add', adminAuth, upload.single('image'), addProduct)
router.get('/get', getAllProduct)
router.delete('/delete/:id', adminAuth, deleteProduct)
export default router