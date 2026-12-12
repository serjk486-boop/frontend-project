const btnBackToMainMenu = document.querySelector('.auth__back-link')
const btnRegElement = document.querySelector('.auth__reg-link')
const inputElements = document.querySelectorAll('[input-data-js]')
const authFormElement = document.querySelector('.auth__form')

inputElements.forEach(element => {
    element.addEventListener('focus', (event) => {
        event.currentTarget.classList.add('active-input');
    });
    

    element.addEventListener('blur', (event) => {
        event.currentTarget.classList.remove('active-input');
    });
});

btnBackToMainMenu.addEventListener('click', () => {
    window.location.href = '../home/home.html'
})

btnRegElement.addEventListener('click', () => {
    window.location.href = '../registration/registration.html'
})


const emailInputElement = document.querySelector('#email')
const passwordInputElement = document.querySelector('#password')



authFormElement.addEventListener('submit', async (event) => {
    event.preventDefault();

    try {
        const response = await fetch('https://backend-dgfsdgsdg.msk1.amvera.tech/login/auth', {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email: emailInputElement.value.trim(),
                password: passwordInputElement.value.trim(),
            })
        });

        console.log('Статус ответа:', response.status);

        const data = await response.json();
        console.log('Данные от сервера:', data);
        if (response.status === 401) {
            alert(data)
            return;

        }
        if (response.status === 200) {
            alert('Вы успешно авторизовались')
            window.location.href = '../home/home.html'
        }

    } catch (error) {
        console.error('Ошибка при отправке запроса:', error);
    }
});