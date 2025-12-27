const dotenv = require("dotenv")
const path = require("path")
const envPath = path.join(__dirname, "../../.env")

dotenv.config({ path: envPath })

module.exports = {
    port: process.env.PORT,
    database_url: process.env.DATABASE_URL,
    secret_key: process.env.SUPER_SECRET
}