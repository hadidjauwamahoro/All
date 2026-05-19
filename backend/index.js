const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());




const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "PSSMS"
})

db.connect(res =>{
if(err){
    console.log("database error", err)
}

else{
    ("  MYSQL connected");
}
})

app.post("/signup", (req, res) =>{
    const {username, password} = req.body;
    const sql = "INSERT INTO Users(username, password) VALUES (?, ?)";

    db.query(sql, [username, password], (res) =>{
        if(err) return res.json(err);
        res.json({data:"user registered"})
    })
})

app.post("/login", (req, res) =>{
    const {username, password} = req.body;

    const sql = "SELECT * FROM Users WHERE username=? and password =?"
})


//test route

app.get("/", (req, res) =>{
    res.json("Backend running...")
});


//Add student

app.post("/student", (req, res) =>{
    const {name, email, course} = req.body;
    const sql = "INSERT INTO student (name, email, course)VALUES(?,?,?)";

    db.query = (sql, [name, email, course], (err, result) => {
        if(err){
            res.json(err)
        }

        else{
            res.json("inserted successfully")
        }
    });
});


app.get("/student", (req, res) =>{
    const sql = "SELECT * FROM student";

    db.query(sql, (err, result) =>{
        if(err){
            res.json(err)
        }

        else{
            res.json(result)
        }
    });
});


app.delete("/student/:id", (req, res) =>{

const id = req.params.id;
const sql = "DELETE FROM student where id".id;
db.query = (sql, [id], (err, result) =>{
    if(err) return res.json({err})
        delete success
})
})


