const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
  if (req.url.startsWith('/media')) {
    const q = url.parse(req.url, true).query;
    const a = Number(q.a) || 0;
    const b = Number(q.b) || 0;
    const media = (a + b) / 2;
    const resposta = { media: media };

    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(resposta));
  } else {
    res.writeHead(404);
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));