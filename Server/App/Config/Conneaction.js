const { default: mongoose } = require("mongoose")

let Conneaction = async () => {
    try {
        await mongoose.connect(process.env.MONODB_URL);
        console.log("Db Conneact")
    }

    catch(error){
        console.log(error);
    }
    
}

module.exports = {Conneaction};