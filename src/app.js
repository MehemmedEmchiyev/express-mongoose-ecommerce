const express = require("express")
const cors = require('cors')
const dbConnect = require("./config/database")
const config = require("./config")
const path = require('path')
const router = require("./router")
const errorMiddleware = require("./middlewares/error.middleware")
const app = express()

app.use(cors())
app.use(express.json())
const staticPath = path.join(__dirname, "../public")
const uploadPath = path.join(__dirname, "../uploads")
app.use(express.static(staticPath))
app.use("/uploads", express.static(uploadPath))
app.use('/api', router)

app.use(errorMiddleware)
dbConnect().then((result) => {
    if (!result) return process.exit(1)
    app.listen(config.port, () => {
        console.log(`app is running on http://localhost:${config.port}`);
    })
})

