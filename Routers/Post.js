const express = require('express');
const Router = express.Router();
const UserController = require('../UserController/Codes')

Router.post('/order',UserController.Order);


module.exports = Router;