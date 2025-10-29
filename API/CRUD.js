import express from "express"

const router = express.Router()

let Books = [
        {
            "id": 1761252255990,
            "title": "Book3",
            "author": "Marmik Vyas",
            "read": false
        },
        {
            "id": 1761252264953,
            "title": "Book1",
            "author": "Marmik Vyas",
            "read": false
        }
]

router.post("/", (req,res)=>{
    const {id, title, author, read} = req.body
    const newBook = {id : Date.now(), title, author, read : false }
    Books.push(newBook)
    res.json("Book added")
})

router.get("/", (req,res)=>{
    res.json(Books)
})

router.get("/:id", async(req,res)=>{
    const { id } = req.params

    const findBook = await Books.find(book => book.id == id)
    if(!findBook){
        res.status(404).send({
            message : "Book not found"
        })
    }
    res.status(200).send({
        message : "Book Found",
        findBook
    })
})

router.put("/:id", async(req,res)=>{
    const {id} = req.params
    const { read } = req.body
    const findBook = Books.find(book => book.id == id)
    if(findBook){
        findBook.read = read
        res.json({
            message : "Books Readed",
            findBook
        })
    }
})

router.delete("/:id", (req,res)=>{
    const {id} = req.params
    
    Books = Books.filter(book=> book.id != id)

    res.json({
        message : "Book deleted",
        Books
    })
})

router.patch("/:id", (req,res)=>{
    const {id} = req.params
    const {title, author} = req.body

    const findBook = Books.find(book=> book.id == id)
    if(findBook)
    {
        findBook.title = title,
        findBook.author = author
        res.json({
            message : "Author and Title changed of a book",
            findBook
        })
    }
})

export default router