const { mongoose, model } = require("mongoose");


const UserScheema = mongoose.Schema({

    UserName: {
        type: String,
        required: [true, "Plase Enter Your Name"],
    },

    UserEmail: {
        type: String,
        required: [true, "Plase Enter Your Email"],
        unique : true,
        match: [
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            "Please Enter Valid Email"
        ]
    },

    UserPassword: {
        type: String,
        unique: true,
        required: [true, "Plase Enter Your Password"],
    },

    UserPhoneNumber: {
        type: Number,
        required: [true, "Plase Enter Your Phone Number"],
    },

},

    {
        timestamps: true
    }


)

const UserModel = mongoose.model('user', UserScheema);

module.exports = { UserModel };