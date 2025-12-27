const { Router } = require("express")
const userController = require("../controller/user.conrtoller")

const userRouter = Router()

userRouter.get('/profile', userController.myProfile)
userRouter.post('/profile', userController.updateProfile)

module.exports = userRouter