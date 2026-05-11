const axios = require('axios');

// Nosso "Dataset" de mentirinha imitando uma partida de LoL
const datasetBPM = [
    72, 73, 74, 73, 75, // Fase de rotas / Farmando (Calmo)
    85, 95, 110, 125, 130, // Gank inimigo e Teamfight (Pico de estresse)
    115, 100, 85, 80, 75  // Tela cinza / Aguardando Respawn (Recuperação)
];

const URL_API = 'http://localhost:3000/api/bpm';
let index = 0;

console.log('Iniciando o simulador de hardware (Falso ESP32)...');

// Cria um loop que executa a cada 2000 milissegundos (2 segundos)
const intervalo = setInterval(async () => {
    // Verifica se já lemos todos os dados da lista
    if (index >= datasetBPM.length) {
        console.log('--- Fim da simulação da partida. ---');
        clearInterval(intervalo); // Para o loop
        return;
    }

    const bpmAtual = datasetBPM[index];

    try {
        // Dispara o POST para a nossa API (como se fosse o módulo Wi-Fi do ESP32)
        const resposta = await axios.post(URL_API, { bpm: bpmAtual });
        console.log(`[ESP32 Simulado] Enviou: ${bpmAtual} BPM | Status: ${resposta.data.mensagem}`);
    } catch (erro) {
        console.error(`[Erro] Falha na comunicação com a API:`, erro.message);
    }

    index++; // Pula para o próximo batimento da lista
}, 2000);