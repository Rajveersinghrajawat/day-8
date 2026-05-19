const express = require('express')

const app = express();

let cors = require('cors');
const { Conneaction } = require('./App/Config/Conneaction');
const { AdminRoutes } = require('./App/Routes/AdminRoutes');
const { AuthMiddleware } = require('./App/middleware/AuthMiddleware');

require('dotenv').config();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

Conneaction();



app.use('/api', AdminRoutes);

//server

let port = process.env.PORT || 8000;

app.listen(port, ()=>{
    console.log(`Server Start http://localhost:${port}/`)
})