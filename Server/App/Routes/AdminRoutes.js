const express = require('express');
const { RegisterRoutes } = require('./UserRegister');

const AdminRoutes = express.Router();


AdminRoutes.use('/admin', RegisterRoutes);


module.exports = {AdminRoutes};