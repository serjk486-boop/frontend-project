const addRedirect = (selector, url) => {
    const element = document.querySelector(selector);
    if (element) {
        element.addEventListener('click', () => {
            window.location.href = url;
        });
    }
};

addRedirect('.header__reg-link', '../registration/registration.html');
addRedirect('.header__auth-link', '../auth/auth.html');
addRedirect('.main_button', '../auth/auth.html');
addRedirect('[data-js-acc]', '../personal_acc/index.html');
addRedirect('[data-js-settings]', '../profile/profile.html');
addRedirect('[data-js-nums]', '../checks/checks.html');

const navListElement = document.querySelector('.header__nav-list');
const headerBlockRegElement = document.querySelector('.header__block-reg');
const mainTextElement = document.querySelector('.main_text');
const authBtnFromMainMenu_1 = document.querySelector('.main_button');
const authBtnFromMainMenu_2 = document.querySelector('.footer_button');


let footerTargetUrl = '../auth/auth.html';

if (authBtnFromMainMenu_2) {
    authBtnFromMainMenu_2.addEventListener('click', () => {
        window.location.href = footerTargetUrl;
    });
}

document.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch('http://127.0.0.1:8000/login/check_login', {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
        });

        console.log('Статус ответа:', response.status);
        const data = await response.json();
        console.log('Данные от сервера:', data);

        if (response.status === 401) {
            navListElement?.remove();
        }

        if (response.status === 200) {
            headerBlockRegElement?.remove();
            authBtnFromMainMenu_1?.remove();
            mainTextElement?.classList.add('margin-bottom');

            if (authBtnFromMainMenu_2) {
                authBtnFromMainMenu_2.textContent = "Личный кабинет";
                authBtnFromMainMenu_2.classList.remove('footer_button');
                authBtnFromMainMenu_2.classList.add('footer__button-personal-acc');
                // Меняем ссылку перехода на личный кабинет
                footerTargetUrl = '../personal_acc/index.html';
            }
        }
    } catch (error) {
        console.error('Ошибка при отправке запроса:', error);
    }
});