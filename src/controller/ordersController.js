const Order = require("../models/Order");       // Dhyan dein: 'O' capital hai
const Product = require("../models/Product");   // Dhyan dein: 'P' capital hai

// Sabhi orders get karein
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 }).populate("products.productId", "name price");
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Ek order ID se get karein
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate("products.productId", "name price");
    if (!order) return res.status(404).json({ message: "Order not found" });
    res.json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Naya order create karein (Secure Version)
const createOrder = async (req, res) => {
  try {
    const { products: itemsFromCart } = req.body;

    if (!itemsFromCart || itemsFromCart.length === 0) {
        return res.status(400).json({ message: "Cart is empty" });
    }

    const productIds = itemsFromCart.map(item => item.productId);
    const productsFromDB = await Product.find({ '_id': { $in: productIds } });

    let calculatedTotalAmount = 0;

    for (const item of itemsFromCart) {
        const productDetail = productsFromDB.find(p => p._id.toString() === item.productId);

        if (!productDetail) {
            return res.status(404).json({ message: `Product with ID ${item.productId} not found` });
        }

        if (productDetail.stock < item.quantity) {
            return res.status(409).json({
                message: `Insufficient stock for ${productDetail.name}. Available: ${productDetail.stock}, Requested: ${item.quantity}`
            });
        }
        
        calculatedTotalAmount += productDetail.price * item.quantity;
    }

    const order = new Order({ 
        products: itemsFromCart, 
        totalAmount: calculatedTotalAmount 
    });
    const savedOrder = await order.save();

    for (const item of itemsFromCart) {
        await Product.updateOne(
            { _id: item.productId },
            { $inc: { stock: -item.quantity } }
        );
    }

    res.status(201).json(savedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Order update karein
const updateOrder = async (req, res) => {
  try {
    const { status } = req.body;
    const updatedOrder = await Order.findByIdAndUpdate(
        req.params.id, 
        { status }, 
        { new: true }
    );
    if (!updatedOrder) return res.status(404).json({ message: "Order not found" });
    res.json(updatedOrder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Order delete karein
const deleteOrder = async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);
    if (!deletedOrder) return res.status(404).json({ message: "Order not found" });
    res.json({ message: "Order deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
};