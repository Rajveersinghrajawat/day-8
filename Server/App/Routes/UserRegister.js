const express = require('express');

const { AuthMiddleware } = require('../middleware/AuthMiddleware');
const { UserCreate, UserLogin } = require('../Controller/UserRegister');
const { LoginLimit } = require('../Limit/LoginLimit');

const RegisterRoutes = express.Router();

RegisterRoutes.post('/create', UserCreate);

RegisterRoutes.post('/login', LoginLimit ,UserLogin);

RegisterRoutes.get('/profile', AuthMiddleware, async (req, res) => {

    res.status(200).json({
        success: true,
        user: req.user
    });

});

module.exports = { RegisterRoutes };