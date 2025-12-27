const { ValidationError } = require("../utils/error.ustils")

const validationMiddleware = (schema, type = "body") => {
    return (req, res, next) => {
        const payload = type === "body" ? req.body : req.query
        const isValid = schema?.validate(payload)
        if (isValid.error) {
            return next(new ValidationError(isValid?.error.details[0].message))
        }
        if (type === "body") {
            req.body = isValid.value
        } else {
            req.query = isValid.value;
        }
        next()
    }
}
module.exports = validationMiddleware