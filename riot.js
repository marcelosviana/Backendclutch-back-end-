const axios = require('axios');

// 1. Cole a sua chave gerada no portal da Riot (entre as aspas)
const API_KEY = 'RGAPI-5b80c348-98bf-4567-9711-b87d87f0559b'; 

// 2. Coloque seu nome de jogador e a sua tag (ex: Se for Marcelo#BR1)
const gameName = 'Robo'; // Ex: 'Marcelo'
const tagLine = 'BR1';   // Ex: 'BR1'

async function buscarJogador() {
    try {
        console.log(`Conectando aos servidores da Riot para buscar: ${gameName}#${tagLine}...`);
        
        // Rota oficial da Riot para buscar o seu ID Universal (PUUID)
        const url = `https://americas.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${gameName}/${tagLine}`;
        
        const resposta = await axios.get(url, {
            headers: {
                "X-Riot-Token": API_KEY // É aqui que entregamos nosso "crachá" para a Riot
            }
        });

        console.log('\n--- CONEXÃO BEM-SUCEDIDA! ---');
        console.log('Nome Registrado:', resposta.data.gameName + '#' + resposta.data.tagLine);
        console.log('Seu PUUID:', resposta.data.puuid);
        console.log('------------------------------\n');
        console.log('Guarde este PUUID. Nós vamos usá-lo para puxar o histórico de partidas!');
        
    } catch (erro) {
        console.error('\n--- ERRO DE CONEXÃO ---');
        if (erro.response) {
            console.error('Código do Erro:', erro.response.status);
            if (erro.response.status === 403) {
                console.error('Dica: O Erro 403 significa que sua API Key expirou ou foi colada errado.');
            } else if (erro.response.status === 404) {
                console.error('Dica: Erro 404 significa que o jogador não foi encontrado. Verifique o Nick e a Tag.');
            }
        } else {
            console.error(erro.message);
        }
    }
}

// Executa a função
buscarJogador();