const http = require('http');
let contadorVisitas = 0;

const server = http.createServer((req, res) => {
  if (req.url === '/visitas') {
    contadorVisitas++;
    res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end(`Esta página foi visitada ${contadorVisitas} vezes`);
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));