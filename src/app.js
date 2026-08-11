const express = require("express");

const app = express();

app.use(express.json());


// Banco temporário em memória

let livros = [];
let leitores = [];
let emprestimos = [];

let livroId = 1;
let leitorId = 1;
let emprestimoId = 1;


// ==========================
// ROTA INICIAL
// ==========================

app.get("/", (req, res) => {
    res.json({
        mensagem: "API Biblioteca Digital funcionando 🚀"
    });
});


// ==========================
// LIVROS
// ==========================


// Cadastrar livro
app.post("/livros", (req, res) => {

    const livro = {
        id: livroId++,
        ...req.body,
        disponivel: true
    };

    livros.push(livro);

    res.status(201).json(livro);
});


// Consultar livros
app.get("/livros", (req, res) => {

    res.json(livros);

});


// Buscar livro por ID
app.get("/livros/:id", (req, res) => {

    const livro = livros.find(
        item => item.id == req.params.id
    );


    if (!livro) {

        return res.status(404).json({
            mensagem: "Livro não encontrado"
        });

    }


    res.json(livro);

});


// Atualizar livro
app.put("/livros/:id", (req, res) => {

    const livro = livros.find(
        item => item.id == req.params.id
    );


    if (!livro) {

        return res.status(404).json({
            mensagem: "Livro não encontrado"
        });

    }


    Object.assign(livro, req.body);


    res.json(livro);

});


// Excluir livro
app.delete("/livros/:id", (req, res) => {


    const index = livros.findIndex(
        item => item.id == req.params.id
    );


    if (index === -1) {

        return res.status(404).json({
            mensagem: "Livro não encontrado"
        });

    }


    livros.splice(index, 1);


    res.json({
        mensagem: "Livro removido com sucesso"
    });

});



// ==========================
// LEITORES
// ==========================


// Cadastrar leitor

app.post("/leitores", (req, res) => {


    const leitor = {

        id: leitorId++,
        ...req.body

    };


    leitores.push(leitor);


    res.status(201).json(leitor);

});



// Consultar leitores

app.get("/leitores", (req,res)=>{

    res.json(leitores);

});



// Buscar leitor por ID

app.get("/leitores/:id",(req,res)=>{


    const leitor = leitores.find(
        item => item.id == req.params.id
    );


    if(!leitor){

        return res.status(404).json({
            mensagem:"Leitor não encontrado"
        });

    }


    res.json(leitor);

});



// ==========================
// EMPRÉSTIMOS
// ==========================


// Registrar empréstimo

app.post("/emprestimos",(req,res)=>{


    const {livroId, leitorId} = req.body;



    const livro = livros.find(
        item => item.id == livroId
    );


    if(!livro){

        return res.status(404).json({
            mensagem:"Livro não encontrado"
        });

    }



    if(!livro.disponivel){

        return res.status(409).json({
            mensagem:"Livro já está emprestado"
        });

    }



    const emprestimo = {

        id: emprestimoId++,

        livroId,

        leitorId,

        dataEmprestimo: new Date(),

        dataPrevistaDevolucao:
        new Date(Date.now() + 15 * 24 * 60 * 60 * 1000)

    };



    livro.disponivel = false;


    emprestimos.push(emprestimo);



    res.status(201).json(emprestimo);


});




// Consultar empréstimos

app.get("/emprestimos",(req,res)=>{

    res.json(emprestimos);

});




// Buscar empréstimo por ID

app.get("/emprestimos/:id",(req,res)=>{


    const emprestimo = emprestimos.find(
        item => item.id == req.params.id
    );


    if(!emprestimo){

        return res.status(404).json({
            mensagem:"Empréstimo não encontrado"
        });

    }


    res.json(emprestimo);


});




// Registrar devolução

app.put("/emprestimos/:id/devolucao",(req,res)=>{


    const emprestimo = emprestimos.find(
        item => item.id == req.params.id
    );


    if(!emprestimo){

        return res.status(404).json({
            mensagem:"Empréstimo não encontrado"
        });

    }



    const livro = livros.find(
        item => item.id == emprestimo.livroId
    );



    livro.disponivel = true;


    emprestimo.dataDevolucao = new Date();



    res.json({

        mensagem:"Livro devolvido com sucesso",

        emprestimo

    });


});



// Exportação da API

module.exports = app;