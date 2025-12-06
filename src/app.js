import dotenv from 'dotenv'
import { Servidor } from './servidor/servidor.servidor.js';
dotenv.config()

console.log("Hola mundo");
console.log(`Hola mundo desde env":${process.env.SALUDO}`)
const servidor = new Servidor();
servidor.listen()
