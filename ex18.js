const http = require('http');
const url = require('url');

let produtos = [];

const server = http.createServer((req, res) => {
  const q = url.parse(req.url, true).query;

  if (req.url === '/produtos' || req.url.startsWith('/produtos?')) {
    if (req.method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(produtos));
    } else if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk.toString(); });
      req.on('end', () => {
        const novoProduto = JSON.parse(body);
        produtos.push(novoProduto);
        res.writeHead(201, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ mensagem: 'Produto adicionado', produto: novoProduto }));
      });
    } else if (req.method === 'PUT') {
      let body = '';
      req.on('data', chunk => { body += chunk.toString(); });
      req.on('end', () => {
        const produtoAtualizado = JSON.parse(body);
        const index = produtos.findIndex(p => p.id === produtoAtualizado.id);
        if (index !== -1) {
          produtos[index] = produtoAtualizado;
          res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ mensagem: 'Produto atualizado', produto: produtoAtualizado }));
        } else {
          res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
          res.end(JSON.stringify({ mensagem: 'Produto não encontrado' }));
        }
      });
    } else if (req.method === 'DELETE') {
      const id = Number(q.id);
      const index = produtos.findIndex(p => p.id === id);
      if (index !== -1) {
        produtos.splice(index, 1);
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ mensagem: 'Produto removido' }));
      } else {
        res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify({ mensagem: 'Produto não encontrado' }));
      }
    }
  } else {
    res.writeHead(404);
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));