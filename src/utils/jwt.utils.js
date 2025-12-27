const jwt = require('jsonwebtoken')
const config = require('../config')

const encodePayload = (paylod) => {
    const token = jwt.sign(paylod, config.secret_key)
    return token
}
const decodeToken = (token) => {
    try {
        const payload = jwt.verify(token, config.secret_key)
        return payload
    } catch (error) {
        return false
    }
}

module.exports = {
    encodePayload,
    decodeToken
}