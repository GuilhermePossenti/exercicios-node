const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
  const q = url.parse(req.url, true).query;

  if (req.url.startsWith('/soma')) {
    const a = Number(q.a) || 0;
    const b = Number(q.b) || 0;
    const resultado = { soma: a + b };
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(resultado));
  } else {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));