function showError(input, message) {
    const formControl = input.parentElement;
    let feedback = formControl.querySelector('.invalid-feedback');
    if (!feedback) {
        feedback = document.createElement('div');
        feedback.className = 'invalid-feedback';
        formControl.appendChild(feedback);
    }
    feedback.textContent = message;
    
    input.classList.add('is-invalid');
    input.classList.remove('is-valid');
}

function showSuccess(input) {
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
    
    const feedback = input.parentElement.querySelector('.invalid-feedback');
    if (feedback) feedback.textContent = '';
}

function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function isValidPhone(phone) {
    const re = /^\+?[0-9\s\-]{10,15}$/;
    return re.test(phone);
}

const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const email = document.getElementById('loginEmail');
        const password = document.getElementById('loginPassword');

        if (!email.value.trim()) {
            showError(email, 'Email обязателен');
            isValid = false;
        } else if (!isValidEmail(email.value)) {
            showError(email, 'Введите корректный email');
            isValid = false;
        } else {
            showSuccess(email);
        }

        if (!password.value.trim()) {
            showError(password, 'Пароль обязателен');
            isValid = false;
        } else if (password.value.length < 6) {
            showError(password, 'Пароль должен быть не менее 6 символов');
            isValid = false;
        } else {
            showSuccess(password);
        }

        if (isValid) {
            alert('Вход выполнен успешно!');
            window.location.href = 'orders.html';
        }
    });
}

const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const login = document.getElementById('regLogin');
        const email = document.getElementById('regEmail');
        const password = document.getElementById('regPassword');
        const confirmPassword = document.getElementById('regConfirmPassword');

        if (login.value.trim().length < 2) {
            showError(login, 'Логин должен содержать минимум 2 символа');
            isValid = false;
        } else {
            showSuccess(login);
        }

        if (!isValidEmail(email.value)) {
            showError(email, 'Введите корректный email');
            isValid = false;
        } else {
            showSuccess(email);
        }

        if (password.value.length < 6) {
            showError(password, 'Пароль должен быть не менее 6 символов');
            isValid = false;
        } else {
            showSuccess(password);
        }

        if (password.value !== confirmPassword.value) {
            showError(confirmPassword, 'Пароли не совпадают');
            isValid = false;
        } else if (confirmPassword.value === '') {
            showError(confirmPassword, 'Подтвердите пароль');
            isValid = false;
        } else {
            showSuccess(confirmPassword);
        }

        if (isValid) {
            alert('Регистрация прошла успешно!');
            window.location.href = 'login.html';
        }
    });
}

const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const brand = document.getElementById('bookBrand');
        const model = document.getElementById('bookModel');
        const year = document.getElementById('bookYear');
        const plate = document.getElementById('bookPlate');

        if (brand.value.trim().length < 2) {
            showError(brand, 'Укажите марку автомобиля');
            isValid = false;
        } else {
            showSuccess(brand);
        }

        if (model.value.trim().length < 2) {
            showError(model, 'Укажите модель автомобиля');
            isValid = false;
        } else {
            showSuccess(model);
        }

        const yearValue = parseInt(year.value);
        if (!year.value || isNaN(yearValue) || yearValue < 1900 || yearValue > 2026) {
            showError(year, 'Введите корректный год (1900-2026)');
            isValid = false;
        } else {
            showSuccess(year);
        }

        if (plate.value.trim().length < 5) {
            showError(plate, 'Введите корректный номерной знак');
            isValid = false;
        } else {
            showSuccess(plate);
        }

        if (isValid) {
            alert('Бронирование успешно подтверждено! Мы свяжемся с вами.');
        }
    });
}
