document.addEventListener('DOMContentLoaded', function() {
    const cancelButtons = document.querySelectorAll('.btn-cancel-order');

    cancelButtons.forEach(button => {
        button.addEventListener('click', function() {
            const isConfirmed = confirm('Вы уверены, что хотите отменить эту запись? Это действие нельзя будет отменить.');
            
            if (isConfirmed) {
                const card = this.closest('.order-card');
                
                const statusBadge = card.querySelector('.badge');
                statusBadge.textContent = 'ОТМЕНЕНО';
                statusBadge.className = 'badge bg-secondary';
                
                const changeBtn = card.querySelector('.btn-change-order');
                changeBtn.disabled = true;
                changeBtn.textContent = 'Недоступно';
                
                this.disabled = true;
                this.textContent = 'Отменено';
                
                alert('Встреча успешно отменена. Мы отправили уведомление механику.');
            }
        });
    });

    const changeButtons = document.querySelectorAll('.btn-change-order');
    changeButtons.forEach(button => {
        button.addEventListener('click', function() {
            alert('Открытие формы редактирования времени...\n(В ПР7 здесь будет переход на страницу редактирования или модальное окно)');
        });
    });
});
