import "express-async-errors"
import express from "express"
import cors from "cors"

import { routes } from "./routes"
import { errorHandling } from "./middlewares/error-handling"
import uploadConfig from "./configs/upload"

const app = express()
app.use(cors()) // Cross-Origin Resource Sharing
app.use(express.json())

app.use("/uploads", express.static(uploadConfig.UPLOADS_FOLDER))

app.use(routes)
app.use(errorHandling)

export { app }