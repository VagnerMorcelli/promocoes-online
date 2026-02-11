const express = require("express");
const fs = require("fs");
const cors = require("cors");
const multer = require("multer");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const storage = multer.diskStorage({
 destination:(req,file,cb)=>cb(null,"imagens"),
 filename:(req,file,cb)=>cb(null,Date.now()+"_"+file.originalname)
});

const upload = multer({storage});

app.get("/api/promocoes",(req,res)=>{
 const dados = JSON.parse(fs.readFileSync("banco.json"));
 res.json(dados);
});

app.post("/api/promocoes", upload.single("imagem"), (req,res)=>{

 const banco = JSON.parse(fs.readFileSync("banco.json"));

 banco.push({
   produto:req.body.produto,
   promocao:req.body.promocao,
   imagem:"imagens/"+req.file.filename
 });

 fs.writeFileSync("banco.json",JSON.stringify(banco,null,2));

 res.json({ok:true});
});

app.listen(3000,()=>console.log("Servidor rodando http://localhost:3000"));
