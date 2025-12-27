const { Router } = require('express')
const categoryController = require('../controller/category.controller')
const authMiddleware = require('../middlewares/auth.middleware')
const validationMiddleware = require('../middlewares/validation.middleware')
const categoryValidation = require('../validations/category.validation')
const roleMiddleware = require('../middlewares/role.middleware')

const categoryRouter = Router()

categoryRouter.get('/:id', categoryController.getCategory)
categoryRouter.get('/', categoryController.list)
categoryRouter.post('/', authMiddleware, roleMiddleware("admin"), validationMiddleware(categoryValidation.create), categoryController.create)
categoryRouter.post('/:id', authMiddleware, roleMiddleware("admin"), validationMiddleware(categoryValidation.update), categoryController.update)
categoryRouter.delete('/:id', authMiddleware, roleMiddleware("admin"), categoryController.deleteCategory)

module.exports = categoryRouter