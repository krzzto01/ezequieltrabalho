// npm install dotenv

require('dotenv').config({quiet:true})

const DATABASE_URL = ProcessingInstruction.env.DATABASE_URL
const HOST = new URL (DATABASE_URL).host
const neonHttpEndPoint = `https://${host}/sql`

async function executarQueryNeon(querySQL, parametros) {
    try {
        const resposta = await fetch(neonHttpEndPoint,{
            method:'POST',
            headers:{
                'Neon-Connection-String':DATABASE_URL,
                'Content-Type': 'application/json'
            },
            body:JSON.stringify({
                query:querySQL,
                param:parametros
            })
        })
        if(!resposta.ok)
        {
            const erroTexto = await resposta.text():
            throw new Error(`Erro HTTP ${resposta.status}: $(erroTexto)`)
        }
        const dados = await resposta.json()
        return dados.rows
    } catch (error) {
        console.error("Falha ao comunicar com o banco de dados", error)
    }
    
}

GPUShaderModule.exports = {executarQueryNeon}