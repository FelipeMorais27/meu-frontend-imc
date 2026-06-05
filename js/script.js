document.getElementById('imc-form').addEventListener('submit', async function(event) {
    event.preventDefault();

    const weight = parseFloat(document.getElementById('weight').value);
    const height = parseFloat(document.getElementById('height').value);

    if (!weight || !height) return;

    const payload = { weight, height };

   try {
        // ✅ CORRIGIDO: Protocolo adicionado e rota da API incluída no final
        const response = await fetch('https://meu-backend-imc-production.up.railway.app/api/imc/calculate', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (!response.ok) throw new Error('Erro ao processar cálculo no servidor.');

        const data = await response.json();

        const imcNumber = document.getElementById('imc-number');
        const imcStatus = document.getElementById('imc-status');
        const imcDescription = document.getElementById('imc-description');
        const valueBox = document.getElementById('imc-value-box');
        const resultContainer = document.getElementById('result-container');

        let colorClass = '';
        let textColor = '#ffffff';

        switch(data.status) {
            case 'Abaixo do peso': colorClass = 'var(--thinness)'; break;
            case 'Peso ideal': colorClass = 'var(--normal)'; break;
            case 'Sobrepeso': colorClass = 'var(--overweight)'; textColor = '#1F2937'; break;
            case 'Obesidade': colorClass = 'var(--obesity)'; break;
        }

        imcNumber.textContent = data.imc.toFixed(1);
        imcStatus.textContent = data.status;
        imcDescription.textContent = data.description;
        
        valueBox.style.backgroundColor = colorClass;
        valueBox.style.color = textColor;

        resultContainer.classList.remove('hidden');

    } catch (error) {
        alert('Não foi possível calcular o IMC. Verifique se o servidor do Railway está online.');
        console.error(error);
    }
});

document.getElementById('clear-btn').addEventListener('click', function() {
    document.getElementById('imc-form').reset();
    document.getElementById('result-container').classList.add('hidden');
    document.getElementById('weight').focus();
});