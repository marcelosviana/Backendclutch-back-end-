const axios = require('axios');

// 1. Cole a sua chave da Riot aqui (Lembre-se de renovar no portal se der erro 403)
const API_KEY = 'RGAPI-5b80c348-98bf-4567-9711-b87d87f0559b'; 

// 2. Os dados do jogador profissional para o nosso teste
const gameName = 'Robo'; 
const tagLine = 'BR1';

async function buscarPartidaCompleta() {
    try {
        console.log(`1. Buscando o PUUID do jogador ${gameName}#${tagLine}...`);
        
        // Rota 1: Pegar o PUUID
        const urlConta = `https://americas.api.riotgames.com/riot/account/v1/accounts/by-riot-id/${gameName}/${tagLine}`;
        const respConta = await axios.get(urlConta, { headers: { "X-Riot-Token": API_KEY } });
        const puuid = respConta.data.puuid;
        
        console.log(`PUUID encontrado com sucesso!`);
        console.log(`2. Buscando o registro da última partida...`);
        
        // Rota 2: Pegar o ID da última partida jogada
        const urlMatchId = `https://americas.api.riotgames.com/lol/match/v5/matches/by-puuid/${puuid}/ids?start=0&count=1`;
        const respId = await axios.get(urlMatchId, { headers: { "X-Riot-Token": API_KEY } });
        
        if (respId.data.length === 0) {
            console.log('Nenhuma partida encontrada para esta conta.');
            return;
        }
        
        const matchId = respId.data[0];
        console.log(`ID da Partida encontrado: ${matchId}`);
        console.log(`3. Baixando os detalhes de Abates e Mortes...`);
        
        // Rota 3: Pegar os detalhes da partida
        const urlMatchDetails = `https://americas.api.riotgames.com/lol/match/v5/matches/${matchId}`;
        const respDetalhes = await axios.get(urlMatchDetails, { headers: { "X-Riot-Token": API_KEY } });
        
        // Acha o nosso jogador no meio dos 10 da partida
        const participante = respDetalhes.data.info.participants.find(p => p.puuid === puuid);
        
        console.log('\n--- RESUMO DO JOGADOR NA PARTIDA ---');
        console.log(`Campeão jogado: ${participante.championName}`);
        console.log(`KDA: ${participante.kills} Abates / ${participante.deaths} Mortes / ${participante.assists} Assistências`);
        console.log(`Tempo de partida: ${Math.floor(respDetalhes.data.info.gameDuration / 60)} minutos`);
        console.log(`Resultado: ${participante.win ? '🏆 VITÓRIA' : '💀 DERROTA'}`);
        console.log('------------------------------------\n');

    } catch (erro) {
        console.error('\n--- ERRO DETALHADO ---');
        if (erro.response) {
            console.error(`Status HTTP: ${erro.response.status}`);
            if (erro.response.status === 403) console.log('\nDica: A sua chave expirou. Vá no portal e gere uma nova!');
        } else {
            console.error(erro.message);
        }
    }
}

buscarPartidaCompleta();