import express, { Application, Request, Response } from "express"

const app: Application = express()
const port: number = 8000

app.get('/', (req:Request, res:Response)=>{
    res.send("Hello")
})

app.listen(port, () => {
    console.log(`server running at ${port}`)
})