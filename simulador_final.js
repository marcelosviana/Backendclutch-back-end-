const axios = require('axios');

const URL_API = 'http://localhost:3000/api/bpm';

// Esta é a linha do tempo simulada da partida do Robo com a Elise
// Cruzamos o estresse do jogador (BPM) com os eventos que ocorreram na tela
const timelinePartida = [
    { bpm: 75, evento: "Farmando na Selva (Normal)" },
    { bpm: 78, evento: "Movimentação pelo mapa (Normal)" },
    { bpm: 110, evento: "Iniciou emboscada - Gank" },
    { bpm: 125, evento: "🔥 ABATE (Kill) - Robo eliminou o inimigo!" },
    { bpm: 90, evento: "Retorno base (Recuperação)" },
    { bpm: 80, evento: "Comprando itens (Normal)" },
    { bpm: 115, evento: "Luta por objetivo (Dragão)" },
    { bpm: 135, evento: "💀 MORTE (Death) - Robo foi eliminado!" },
    { bpm: 100, evento: "Tela Cinza - Frustração" },
    { bpm: 85, evento: "Aguardando Respawn (Recuperação)" }
];

let index = 0;

console.log('Iniciando Simulação: Cruzamento de Dados (IoT + Riot Games)...');
console.log('--------------------------------------------------------------');

const intervalo = setInterval(async () => {
    if (index >= timelinePartida.length) {
        console.log('--------------------------------------------------------------');
        console.log('Simulação Concluída! Todos os dados foram gravados no SQLite.');
        clearInterval(intervalo);
        return;
    }

    const momentoAtual = timelinePartida[index];

    try {
        // Envia o BPM e o Evento simultaneamente para a nossa API
        await axios.post(URL_API, { 
            bpm: momentoAtual.bpm, 
            evento: momentoAtual.evento 
        });
        console.log(`[Sensor API] Disparou: ${momentoAtual.bpm} BPM -> Ação: ${momentoAtual.evento}`);
    } catch (erro) {
        console.error(`[Erro de Rede] Não foi possível enviar o dado. O server.js está rodando?`);
    }

    index++;
}, 3000); // Envia um dado a cada 3 segundos para você conseguir ler na tela