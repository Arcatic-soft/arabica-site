document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById('cashbackForm');
    const submitBtn = document.getElementById('submitBtn');
    const successMessage = document.getElementById('successMessage');
    const consentCheckbox = document.getElementById('consent'); // Добавили проверку галочки

    const WEBHOOK_URL = 'ТУТ_БУДЕТ_ССЫЛКА_НА_N8N'; 

    form.addEventListener('submit', function(e) {
        e.preventDefault(); 

        // Проверка на галочку (на всякий случай, если браузер пропустит)
        if (!consentCheckbox.checked) {
            alert('Пожалуйста, подтвердите согласие на обработку персональных данных.');
            return;
        }

        const dateValue = document.getElementById('date').value;
        const timeValue = document.getElementById('time').value;

        submitBtn.disabled = true;
        submitBtn.textContent = 'Отправка...';

        const payload = {
            date: dateValue,
            time: timeValue,
            timestamp: new Date().toISOString()
        };

        if (WEBHOOK_URL === 'ТУТ_БУДЕТ_ССЫЛКА_НА_N8N') {
            setTimeout(() => {
                form.style.display = 'none';
                successMessage.style.display = 'block'; // Покажет "Данные отправлены"
            }, 500);
            return;
        }

        // Отправка в n8n (оттуда уже полетит пуш в MAX)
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
                successMessage.style.display = 'block'; // "Данные отправлены"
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