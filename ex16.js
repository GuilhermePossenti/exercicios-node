const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/login' && req.method === 'POST') {
    let body = '';

    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      const dados = JSON.parse(body);
      const sucesso = dados.usuario === 'admin' && dados.senha === '1234';
      const mensagem = sucesso ? 'Login bem-sucedido' : 'Usuário ou senha inválidos';
      const resposta = { sucesso: sucesso, mensagem: mensagem };
      
      res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
      res.end(JSON.stringify(resposta));
    });
  } else {
    res.writeHead(404);
    res.end('Página não encontrada');
  }
});

server.listen(3000, () => console.log('Servidor rodando na porta 3000'));