const http = require('http');

let usuarios = [];

const server = http.createServer((req, res) => {
  if (req.url === '/usuarios') {
    if (req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(usuarios));
    } else if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk.toString(); });
      req.on('end', () => {
        const novoUsuario = JSON.parse(body);
        usuarios.push(novoUsuario);
        res.writeHead(201, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ mensagem: 'Usuário cadastrado', usuario: novoUsuario }));
      });
    }
  } else {
    res.writeHead(404);
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));