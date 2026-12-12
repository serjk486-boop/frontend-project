const btnBackToMainMenu = document.querySelector('.reg__back-link')
const btnAuthElement = document.querySelector('.reg__auth-link')
const inputElements = document.querySelectorAll('[input-data-js]')
const inputPasswordElement = document.querySelector('#reg-password')
const confirmPasswordElement = document.querySelector('#confirm-password')
const submitButtonElement = document.querySelector('.reg__btn')


inputElements.forEach(element => {

    element.addEventListener('focus', (event) => {
        event.currentTarget.classList.add('active-input');
    });

    element.addEventListener('blur', (event) => {
        event.currentTarget.classList.remove('active-input');
    });
});

const validatePassword = () => {
    if (inputPasswordElement.value !== confirmPasswordElement.value) {
        confirmPasswordElement.setCustomValidity("Пароли не совпадают")
    } else {
        confirmPasswordElement.setCustomValidity("")
    }
}

submitButtonElement.addEventListener('click', validatePassword)

btnBackToMainMenu.addEventListener('click', () => {
    window.location.href = '../home/home.html'
})

btnAuthElement.addEventListener('click', () => {
    window.location.href = '../auth/auth.html'
})


const nameInputElement = document.querySelector('#name')
const emailInputElement = document.querySelector('#email')
const regionInputElement = document.querySelector('#region_code')
const regFormElement = document.querySelector('.reg__form')


regFormElement.addEventListener('submit', async (event) => {
    event.preventDefault();

    try {
        const response = await fetch('https://backend-dgfsdgsdg.msk1.amvera.tech/register/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: emailInputElement.value.trim(),
                password: inputPasswordElement.value.trim(),
                name: nameInputElement.value.trim(),
                region_code: regionInputElement.value.trim()
            })
        });

        console.log('Статус ответа:', response.status);

        const data = await response.json();
        console.log('Данные от сервера:', data);
        if (response.status === 409) {
            alert('Пользователь с таким email уже есть')
            return;
        }
        if (response.status === 200) {
            alert('Вы успешно зарегестрированы')
            window.location.href = '../home/home.html'
        }

    } catch (error) {
        console.error('Ошибка при отправке запроса:', error);
    }
});