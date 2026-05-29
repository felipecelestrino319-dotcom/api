const http = require ('http');
const fs = require('fs')

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/html'});

    console.log(req.url);
    console.log(req.method);

    let html;

    if(req.url === '/'){
    html = `<h1>Ola Mundo</h1>`
    } else if(req.url === '/home'){
        html = `<h1>Seja bem vindo ao servidor</h1>`
    } else if(req.url === '/sobre'){
        html = `<h1>Meu nome e Felipe Celestrino Candido, tenho 16 anos e estudo na Etec Bento Qurino</h1>`
    } else if(req.url === '/api'){
        html = `<h1>Felipe Celestrino Candido</h1>`
    } else {
        try{
            html = fs.readFileSync('./public/404.html', "utf8");
            res.statusCode = 404;
        } catch(err){
            html = `<h1> Erro interno do servidor </h1>`
            res.statusCode = 500;
        }
    }
    res.end(html);
});
server.listen(3000, ()=> {
    console.log('Servidor rodando em http://localhost:3000/')
});