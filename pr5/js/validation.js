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
        }
    });
}

const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const name = document.getElementById('regLogin');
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
        }
    });
}

const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        let isValid = true;
        const phone = document.getElementById('bookPhone');
        const carModel = document.getElementById('bookCarModel');
        const date = document.getElementById('bookDate');

        if (!isValidPhone(phone.value)) {
            showError(phone, 'Введите корректный номер телефона');
            isValid = false;
        } else {
            showSuccess(phone);
        }

        if (carModel.value.trim().length < 3) {
            showError(carModel, 'Укажите марку и модель автомобиля');
            isValid = false;
        } else {
            showSuccess(carModel);
        }

        const selectedDate = new Date(date.value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (!date.value) {
            showError(date, 'Выберите дату');
            isValid = false;
        } else if (selectedDate < today) {
            showError(date, 'Дата не может быть в прошлом');
            isValid = false;
        } else {
            showSuccess(date);
        }

        if (isValid) {
            alert('Бронирование успешно создано!');
        }
    });
}
