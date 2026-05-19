const bcrypt = require('bcrypt');
const { UserModel } = require('../Model/UserRegister');
const saltRounds = 10;
const jwt = require('jsonwebtoken')

let UserCreate = async (req, res) => {
    try {
        let { UserName, UserEmail, UserPassword, UserPhoneNumber } = req.body;

        const salt = bcrypt.genSaltSync(saltRounds);

        const hash = bcrypt.hashSync(UserPassword, salt);

        let InsertData = { UserName, UserEmail, UserPassword, UserPhoneNumber };

        InsertData.UserPassword = hash;

        let UserData = await UserModel.create(InsertData);

        if (!UserData) {
            return res.status(404).json({
                _status: 1,
                _massage: "Something Wrong"
            })
        }

        res.status(201).json({
            _status: 1,
            _massage: "Data Create",
            _data: UserData
        })

    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            _status: 0,
            _massage: "Internal Error"
        })
    }
}


let UserLogin = async (req, res) => {
    try {

        if (!req.body || !req.body.UserEmail || !req.body.UserPassword) {

            return res.status(400).json({
                success: false,
                message: "All fields required"
            });

        }

        let { UserEmail, UserPassword } = req.body;



        let CheckEmail = await UserModel.findOne({ UserEmail });

        if (!CheckEmail) {
            return res.status(404).json({
                _status: 0,
                _massage: "Email Already Exists"
            })
        }


        if (!bcrypt.compareSync(UserPassword, CheckEmail.UserPassword)) {
            return res.status(404).json({
                _status: 0,
                _massage: "Password Already Exists"
            })
        }

        const token = jwt.sign(
            {
                CheckEmail
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "7d"
            }
        )


        res.status(200).json({
            success: true,
            message: "Login Successfully",
            token
        });
    }
    catch (error) {
        console.log(error);
        res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}


module.exports = {UserCreate, UserLogin};