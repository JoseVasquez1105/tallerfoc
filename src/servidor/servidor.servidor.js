import express from 'express'

import path from 'path'
import { fileURLToPath } from 'url'
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
/*

import dotenv from `dotenv`
dotenv.config()
const app = express()

app.get('/', (req, res) => {
  res.send('Hello World')
})

app.listen(process.env.API_PORT, () => {
  console.log('Server is running on http://localhost:${process.env.API_PORT}')

})
*/

export class Servidor {
    port;
    app;

    constructor() {
        this.port = process.env.API_PORT;
        this.app = express()

        this.middlewares()
        this.rutas()
    }
    rutas = () => {
        this.app.get(`/hola`, (reg, res) => {
            res.send(`Hello World`)
        })

    }

    middlewares = () => {
        /* this.app.use(cors))
        this.app.use(express.json());*/
        this.app.use(express.static(path.join(__dirname, `../public`)));

    }
    listen = () => {
        this.app.listen(this.port, () => {
            console.log(`Server is running on http://localhost:${this.port}`)
        })
    }
}

