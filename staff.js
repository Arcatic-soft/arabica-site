document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById('cashbackForm');
    const submitBtn = document.getElementById('submitBtn');
    const successMessage = document.getElementById('successMessage');
    const consentCheckbox = document.getElementById('consent');

    // Ссылка на вебхук n8n (пока заглушка)
    const WEBHOOK_URL = 'https://ai-arcatic.ddns.net/webhook/arabica-bonus'; 

    form.addEventListener('submit', function(e) {
        e.preventDefault(); 

        // Проверка галочки (без нее не отправится)
        if (!consentCheckbox.checked) {
            alert('Пожалуйста, подтвердите согласие на обработку персональных данных.');
            return;
        }

        const dateValue = document.getElementById('date').value;
        const timeValue = document.getElementById('time').value;

        // Блокируем кнопку
        submitBtn.disabled = true;
        submitBtn.textContent = 'Отправка...';

        const payload = {
            date: dateValue,
            time: timeValue,
            app_ver: "1.00.112b", // Наша "версия", которая работает как ключ доступа
            timestamp: new Date().toISOString()
        };

        // Для теста, пока нет n8n
        if (WEBHOOK_URL === 'ТУТ_БУДЕТ_ССЫЛКА_НА_N8N') {
            setTimeout(() => {
                form.style.display = 'none';
                successMessage.style.display = 'block';
            }, 500);
            return;
        }

        // Отправка в n8n
        fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        })
        .then(response => {
            if (response.ok) {
                form.style.display = 'none';
                successMessage.style.display = 'block';
            } else {
                alert('Ошибка сервера. Попробуйте позже.');
                submitBtn.disabled = false;
                submitBtn.textContent = 'Активировать';
            }
        })
        .catch(error => {
            console.error('Ошибка:', error);
            alert('Ошибка отправки. Проверьте интернет.');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Активировать';
        });
    });
});