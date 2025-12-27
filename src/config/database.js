const mongoose = require("mongoose")
const config = require(".")

const dbConnect = () => {
    return mongoose.connect(config.database_url).then(() => {
        console.log("Database connected succesfully");
        return true
    }).catch((err) => {
        console.log('db connect error', err)
        return false
    })
}

module.exports = dbConnect