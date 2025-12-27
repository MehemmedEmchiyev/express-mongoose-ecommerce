const userService = require("../services/user.service")

const myProfile = async (req, res, next) => {
    const userId = req.user._id
    try {
        const user = await userService.myProfile(userId)
        res.json(user)
    } catch (error) {
        next(error)
    }
}
const updateProfile = async (req, res, next) => {
    try {
        const user = await userService.updateProfile(req.user._id, req.body)
        res.json({ message: "User updated succesfully", user })
    } catch (error) {
        next(error)
    }
}
const userController = {
    myProfile,
    updateProfile
}

module.exports = userController