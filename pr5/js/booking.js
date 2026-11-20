document.addEventListener('DOMContentLoaded', function() {
    const dateButtons = document.querySelectorAll('.date-btn');
    const summaryDate = document.querySelector('.table tbody tr:nth-child(1) td');

    dateButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            dateButtons.forEach(b => {
                b.classList.remove('btn-primary', 'active-date');
                b.classList.add('btn-outline-secondary');
            });
            this.classList.remove('btn-outline-secondary');
            this.classList.add('btn-primary', 'active-date');
            
            if (summaryDate) {
                summaryDate.textContent = this.textContent;
            }
        });
    });

    const timeButtons = document.querySelectorAll('.time-btn');
    const summaryTime = document.querySelector('.table tbody tr:nth-child(2) td');

    timeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            timeButtons.forEach(b => {
                b.classList.remove('btn-dark', 'active-time');
                b.classList.add('btn-outline-secondary');
            });
            this.classList.remove('btn-outline-secondary');
            this.classList.add('btn-dark', 'active-time');
            
            if (summaryTime) {
                summaryTime.textContent = this.textContent;
            }
        });
    });
});
