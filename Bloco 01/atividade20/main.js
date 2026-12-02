// 20. Agenda de horários. Exiba todos os horários de atendimento entre 08:00 e 12:00, de 15 em 15 minutos, no formato 08:15 (com zero à esquerda).

for (let hora = 8; hora <= 12; hora++) {
    
    for (let minuto = 0; minuto < 60; minuto += 15) {
        

        if (hora === 12 && minuto > 0) {
            break;
        }

        let horaTexto = hora < 10 ? "0" + hora : hora;
        let minutoTexto = minuto < 10 ? "0" + minuto : minuto;

        console.log(`Sao ${horaTexto}:${minutoTexto}`);
    }
}