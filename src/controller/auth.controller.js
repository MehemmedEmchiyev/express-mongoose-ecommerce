const authService = require("../services/auth.service")

const register = async (req, res, next) => {
    try {
        const result = await authService.register(req.body)
        res.status(201).json(result)
    } catch (error) {
        next(error)
    }
}
const login = async (req, res, next) => {
    try {
        const result = await authService.login(req.body)
        res.json(result)
    } catch (error) {
        next(error)
    }
}
const authController = {
    register,
    login
}

module.exports = authController