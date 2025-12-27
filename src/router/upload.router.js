const { Router } = require("express")
const uploadRouter = Router()
const multer = require('multer')
const path = require("path")
const uploadPath = path.join(__dirname, "../../uploads")
const uuid = require("uuid")
const { ValidationError } = require("../utils/error.ustils")
const uploadController = require("../controller/upload.controller")
const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadPath)
    },
    filename: (req, file, cb) => {
        const extension = path.extname(file.originalname)
        const suffix = `${uuid.v4()}-${Date.now()}${extension}`
        cb(null, suffix)
    }
})

const fileFilter = (req, file, cb) => {
    const type = file.mimetype
    if (allowedTypes.includes(type)) {
        cb(null, true)
    }
    else cb(new ValidationError("Image type is wrong"));
}

uploadRouter.post('/image', multer({ storage, fileFilter }).single("image"), uploadController.uploadImage)

module.exports = uploadRouter