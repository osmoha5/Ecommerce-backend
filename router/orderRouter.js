import express from 'express'
import userAuth from '../middleware/userAuth.js'
import adminAuth from '../middleware/adminAuth.js'
import { placeorder, getAllorders, getuserOrders} from '../controller/orderController.js'
const orderRouter = express.Router()
orderRouter.post('/place', userAuth, placeorder)
orderRouter.get('/getAllorders', adminAuth, getAllorders)
orderRouter.get('/myorders', userAuth, getuserOrders)
export default orderRouter