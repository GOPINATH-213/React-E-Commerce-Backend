const productModel = require('../Models/ProductModel');
const orderModel = require('../Models/OrderModel');

exports.Products = async (req, res, next) => {
    // Ternary operation
    const query = req.query.keyword ? {
        name: {
            $regex: req.query.keyword,
            $options: 'i'
        }
    } : {}

    const products = await productModel.find(query);

    res.json({
        success: true,
        products
    })
};

exports.SingleProduct = async (req, res, next) => {
    try {
        const id = req.params.id;
        const Singleproduct = await productModel.findById(id);
        res.json({
            success: true,
            Singleproduct
        })

    } catch (error) {
        res.status(404).json({
            success: false,
            message: error.message
        })
    }
};

exports.Order = async (req, res, next) => {

    const cartItems = req.body;
    const amount = Number(cartItems.reduce((acc, curr) => (acc + curr.product.price * curr.qty), 0)).toFixed(2);
    const status = "Completed";
    const order = await orderModel.create({ cartItems, amount, status, createdAt: new Date().toISOString() });

    cartItems.forEach(async (item)=>{
        const product =  await productModel.findById(item.product._id);
        product.stock = product.stock - item.qty;
        await product.save();
    })
    res.json({
        success: true,
        order,
        message: 'Here the Order is Placed'
    })
};