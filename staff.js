document.addEventListener("DOMContentLoaded", function() {
    const form = document.getElementById('cashbackForm');
    const submitBtn = document.getElementById('submitBtn');
    const successMessage = document.getElementById('successMessage');
    const consentCheckbox = document.getElementById('consent');

    // Ссылка на наш PHP-скрипт на Fornex
    const WEBHOOK_URL = 'https://api.arcatic.ru/Arabica/send_bonus.php';

    form.addEventListener('submit', function(e) {
        e.preventDefault(); 

        // Проверка галочки
        if (!consentCheckbox.checked) {
            alert('Пожалуйста, подтвердите согласие на обработку персональных данных.');
            return;
        }

        const dateValue = document.getElementById('date').value;
        const timeValue = document.getElementById('time').value;

        // Блокируем кнопку
        submitBtn.disabled = true;
        submitBtn.textContent = 'Отправка...';

        // Формируем данные для отправки
        const payload = {
            date: dateValue,
            time: timeValue,
            app_ver: "1.00.112b", // Наш секретный ключ
            timestamp: new Date().toISOString()
        };

        // Отправка на Fornex
        fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        })
        .then(response => {
            if (response.ok) {
                // Успех
                form.style.display = 'none';
                successMessage.style.display = 'block';
            } else {
                // Ошибка сервера (например, неверный токен в PHP)
                alert('Ошибка сервера. Попробуйте позже.');
                submitBtn.disabled = false;
                submitBtn.textContent = 'Активировать';
            }
        })
        .catch(error => {
            // Ошибка сети или CORS
            console.error('Ошибка:', error);
            alert('Ошибка отправки. Проверьте интернет.');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Активировать';
        });
    });
});