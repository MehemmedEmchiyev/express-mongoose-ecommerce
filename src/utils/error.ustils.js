class AppError extends Error {
    constructor(message, statusCode) {
        super(message)
        this.statusCode = statusCode
    }
}

class NotFound extends AppError {
    constructor(message) {
        super(message, 404)
    }
}
class ValidationError extends AppError {
    constructor(message) {
        super(message, 400)
    }
}
class UnauthorizedError extends AppError {
    constructor(message = "Unauthorized") {
        super(message, 401)
    }
}

module.exports = {
    AppError,
    NotFound,
    ValidationError,
    UnauthorizedError
}
