document.addEventListener('DOMContentLoaded', () => {
    // Логіка додавання товарів до кошика
    const cartCountElement = document.getElementById('cart-count');
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    let cartCount = 0;

    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            cartCount++;
            cartCountElement.textContent = cartCount;
            
            // Проста анімація при натисканні
            button.style.color = '#4CAF50'; // Зелений колір при успішному додаванні
            const originalText = button.innerHTML;
            button.innerHTML = 'Додано ✓';
            
            setTimeout(() => {
                button.style.color = '';
                button.innerHTML = originalText;
            }, 1500);
        });
    });

    // Обробка відправки форми контактів
    const contactForm = document.getElementById('contactForm');
    
    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Запобігаємо перезавантаженню сторінки
            
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalBtnText = submitBtn.textContent;
            
            submitBtn.textContent = 'Відправка...';
            
            // Симуляція запиту на сервер
            setTimeout(() => {
                submitBtn.textContent = 'Заявка успішно відправлена!';
                submitBtn.style.backgroundColor = '#4CAF50';
                submitBtn.style.color = 'white';
                contactForm.reset();
                
                // Повертаємо кнопку в початковий стан через 3 секунди
                setTimeout(() => {
                    submitBtn.textContent = originalBtnText;
                    submitBtn.style.backgroundColor = '';
                    submitBtn.style.color = '';
                }, 3000);
            }, 1000);
        });
    }
});