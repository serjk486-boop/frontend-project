const btnMainMenuElement = document.querySelector('.acc__btn-back')
const inputElements = document.querySelectorAll('.acc__input')
const formElement = document.querySelector('.acc__form')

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

const ownerNameElement = document.querySelector('.acc__owner-name')
const ownerRegionElement = document.querySelector('.acc__city-name')


document.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch('https://backend-dgfsdgsdg.msk1.amvera.tech/login/get_user_data', {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
        });

        const data = await response.json();
        console.log('Данные от сервера:', data);
        
        if (response.status == 200) {
            ownerNameElement.textContent = data[0]
            ownerRegionElement.textContent = data[1]
            return
        }
        
        if (response.status !== 200) {
            console.log('Произошла ошибка на сервере')
        }
    } catch (error) {
        console.error('Ошибка при отправке запроса:', error);
    }
})


const waterColdInputElement = document.querySelector('#cold-water')
const waterHotInputElement = document.querySelector('#hot-water')
const energyInputElement = document.querySelector('#energy')


formElement.addEventListener('submit', async (event) => {
    event.preventDefault();

    try {
        const response = await fetch('https://backend-dgfsdgsdg.msk1.amvera.tech/login/add_data', {
            method: 'POST',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                electricity: energyInputElement.value.trim(),
                cold_water: waterColdInputElement.value.trim(),
                hot_water: waterHotInputElement.value.trim()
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

