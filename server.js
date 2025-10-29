import express from "express";
import routerPost from "./API/CRUD.js";

const app = express()
app.use(express.json())

app.use("/", routerPost)

app.listen(2005)