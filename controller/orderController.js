import Product from "../model/product.js";
import order from "../model/order.js";

export const placeorder = async (req, res) => {
    try {
        const { orderItems } = req.body;
        if (!orderItems || orderItems.length === 0) {
            return res.status(400).json({ success: false, message: "cart is empty" });
        }

        let totalAmount = 0;
        const items = [];

        for (let item of orderItems) {
            const productData = await Product.findById(item.product);
            if (!productData) {
                return res.json({ success: false, message: "product not found" });
            }
            if (!Number.isInteger(item.quantity) || item.quantity < 1) {
                return res.status(400).json({ success: false, message: "invalid quantity" });
            }

            totalAmount += productData.price * item.quantity;

            items.push({
                product: productData._id,
                quantity: item.quantity,
                price: productData.price    
            });
        }

        const newOrder = new order({
            user: req.user.id,
            items,
            totalAmount
        });
        await newOrder.save();
        return res.status(201).json({ success: true, message: "order placed successfully", order: newOrder });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: error.message });
    }

}


export const getAllorders = async (req, res) => {
    try {
        const orders = await order.find()
        .populate("user", "name email")
        .populate("items.product", "title price image")
        .sort({ createdAt: -1 });
        if (!orders) {
            return res.status(404).json({ success: false, message: "no orders found" });
        }
        return res.status(200).json({ success: true, message: "All orders fetched successfully", orders });
    }catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: error.message });
    }
}

export const getuserOrders = async (req, res) => {
    try {
        const orders = await order.find({ user: req.user.id })
        .populate("items.product", "title price image")
        .sort({ createdAt: -1 });
        if (!orders) {
            return res.status(404).json({ success: false, message: "no orders found" });
        }
        return res.status(200).json({ success: true, message: "User orders fetched successfully", orders });
    }catch (error) {
        console.log(error);
        return res.status(500).json({ success: false, message: error.message });
    }   
}

