const express = require("express")
const mongoconnect = require("./config/dbconnect.js")
const cors = require("cors")
const app = express()

app.use(express.json())

app.listen(8080,async () => {
    console.log("App started")
    await mongoconnect()
})

app.get("/",async (req,res) => {
    res.send("Welcome to the expense tracker.")
})