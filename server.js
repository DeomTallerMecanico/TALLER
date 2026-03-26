const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const cors = require('cors');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());

const db = new sqlite3.Database('taller.db');

db.serialize(()=>{
  db.run("CREATE TABLE IF NOT EXISTS clientes(id INTEGER PRIMARY KEY, cliente TEXT, vehiculo TEXT)");
});

app.get('/clientes',(req,res)=> db.all("SELECT * FROM clientes",[],(e,r)=>res.json(r)));

app.post('/clientes',(req,res)=>{
  db.run("INSERT INTO clientes(cliente,vehiculo) VALUES (?,?)",[req.body.cliente,req.body.vehiculo]);
  res.sendStatus(200);
});

app.use(express.static(path.join(__dirname,'public')));

const PORT = process.env.PORT || 3000;
app.listen(PORT,()=> console.log("Servidor DEOM corriendo"));
