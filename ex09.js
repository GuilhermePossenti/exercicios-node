const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/frutas') {
    const frutas = ['Maçã', 'Banana', 'Laranja', 'Uva', 'Morango'];
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(frutas));
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));