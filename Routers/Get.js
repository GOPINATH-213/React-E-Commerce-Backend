const express = require('express');
const Router = express.Router();
const UserController = require('../UserController/Codes')

Router.get('/products',UserController.Products);
Router.get('/products/:id',UserController.SingleProduct);


module.exports = Router;