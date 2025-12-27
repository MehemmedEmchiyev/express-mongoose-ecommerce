const ImageModel = require("../models/Image.model")
const saveImage = async (file) => {
    const filename = file.filename

    const image = new ImageModel({
        url: `uploads/${filename}`
    })
    await image.save()
    return image
}

const uploadService = {
    saveImage
}

module.exports = uploadService