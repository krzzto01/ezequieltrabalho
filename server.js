const http = require('http')
const fs = require('fs')
const path = require('path')

const {executarQueryNeon} = require('./banco')
const { resolve } = require('dns')

const PORTA = process.env.PORT || 3001

const arquivos = {
    '/': { arquivo: 'index.html', tipo: 'text/html', charset: 'UTF-8' },
    '/index.html': { arquivo: 'index.html', tipo: 'text/html', charset: 'UTF-8' },
    '/login.html': { arquivo: 'login.html', tipo: 'text/html', charset: 'UTF-8' },
    '/home.html': { arquivo: 'home.html', tipo: 'text/html', charset: 'UTF-8' },
    '/login.js': { arquivo: 'login.js', tipo: 'text/html', charset: 'UTF-8' },
    '/home.js': { arquivo: 'home.js', tipo: 'text/html', charset: 'UTF-8' },
    '/login.css': { arquivo: 'login.css', tipo: 'text/css', charset: 'UTF-8' }
}

function responderJSON(res, status, dados)
{
    res.writeHead(status,{'Content-type':'application/json; charset=UTF-8'})
    res.end(JSON.stringify(dados))
}

function lerCorpo(req){
    return new Promise((resolve, reject) =>{
        let corpo = ''
        req.on('data',pedaco => corpo +=pedaco)
        req.on('end',()=> {
            try{resolve(JSON.parse(corpo||'{}'))}
            catch(erro){reject(erro)}
        })
    
    })
}

const servidor = http.createServer(async(req,res)=>{
    // GET /pi/login
    if (req.url === '/api/extrato' && req.method ==='GET')
    {
        const linha = await consultarExtrato(cliente_id)
        if(linha === null) return responderJSON(res,500,{erro:'falha ao consultar o banco'})
        return responderJSON(res,200,linhas)
    }
    // GET /api/saldo
    if (req.url === '/api/saldo' && req.method ==='GET')
    {
        const linha = await consultarSaldo(cliente_id)
        if(linha === null) return responderJSON(res,500,{erro:'falha ao consultar o banco'})
        return responderJSON(res,200,linhas)
    }
    // GET /api/depositos
    if (req.url === '/api/deposito' && req.method ==='GET')
    {
        const linha = await consultarDeposito(cliente_id)
        if(linha === null) return responderJSON(res,500,{erro:'falha ao consultar o banco'})
        return responderJSON(res,200,linhas)
    }
    // GET /api/cliente
    if (req.url === '/api/cliente' && req.method ==='GET')
    {
        const linha = await consultarCliente(cliente_id)
        if(linha === null) return responderJSON(res,500,{erro:'falha ao consultar o banco'})
        return responderJSON(res,200,linhas)
    }

    // POST /api/deposito > cadastra um deposito no banco
    if (req.url === '/api/deposito' && req.method ==='POST')
    {
        let corpo
        try {
            corpo = await lerCorpo(req)
        } catch (error) {
            return responderJSON(res,400,{erro:'JSON Inválido'})
        }
        // agencia
        // conta
        // valor
        const agencia = (corpo.agencia || '').trim()
        const conta = (corpo.conta || '').trim()
        const valor = (corpo.valor || '').trim()
        if (!agencia || !conta || !valor) return responderJSON( res, 400, 'Um dos campos está vazio!')
        const linhas = await deposito(agencia, conta, valor)
        if(linhas == null) return responderJSON(res,500,{erro:'falha ao depositar'})
            return responderJSON(res,201,linha[0])

    }
    //POST api/cliente > cadastra um cliente no banco
    //POST /api/sacar > cadastra um saque no banco

    //POST api/transferir > cadastra uma transferencai no banco
    //POST api/excluircliente > exclui um cliente do banco
    //POST /api/atualizarCLiente > atualiza os dados do cliente

})


    const rota = arquivos[req.url]
    if(rota)
    {
        res.writeHead(200,{'Content-Type': rota.tipo})
        return fs.createReadStream(path.join(__dirname, rota.arquivo)).pipe(res)
    }
    res.writeHead(404, {'Content-Type':'Text/plain;charset=utf-8'})
    res.end('Pagina nao encontrada')
})

servidor.listen(PORTA,() =>{
    console.log(`Banco do povo rodando em http://localhost:${PORTA}`)

})