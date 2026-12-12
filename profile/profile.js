const btnMainMenuElement = document.querySelector('.profile__btn-back')
const inputElements = document.querySelectorAll('.profile__input')
const profileFormElement = document.querySelector('.profile__form')

btnMainMenuElement.addEventListener('click', () => {
    window.location.href = '../home/home.html'
})


inputElements.forEach(element => {

    element.addEventListener('focus', (event) => {
        event.currentTarget.classList.add('active-input');
    });

    element.addEventListener('blur', (event) => {
        event.currentTarget.classList.remove('active-input');
    });
});


const phoneNumberInputElement = document.querySelector('#phone-number')
const regionInputElement = document.querySelector('#region')


profileFormElement.addEventListener('submit', async (event) => {
    event.preventDefault();

    try {
        const response = await fetch('https://backend-dgfsdgsdg.msk1.amvera.tech/login/settings', {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                region_code: regionInputElement.value.trim(),
                phone_number: phoneNumberInputElement.value.trim()
            })
        });

        console.log('Статус ответа:', response.status);

        const data = await response.json();
        console.log('Данные от сервера:', data);

        if (response.status != 200) {
            alert(data)
            return;

        }
        if (response.status == 200) {
            alert('Данные успешно сохранены')
            window.location.href = '../home/home.html'
        }



    } catch (error) {
        console.error('Ошибка при отправке запроса:', error);
    }
});