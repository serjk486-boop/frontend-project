const btnMainMenuElement = document.querySelector('.checks__btn-back')
const personalAccBtnElement = document.querySelector('.checks__bottom-link')
const allDataElement = document.querySelector('.checks__bottom')
const test = document.querySelector('.checks__bottom-text')

btnMainMenuElement.addEventListener('click', () => {
    window.location.href = '../home/home.html'
})

personalAccBtnElement.addEventListener('click', () => {
    window.location.href = '../personal_acc/index.html'
})


document.addEventListener('DOMContentLoaded', async () => {
    try {
        const response = await fetch('https://backend-dgfsdgsdg.msk1.amvera.tech/login/get_data', {
            method: 'GET',
            credentials: 'include',
            headers: {
                'Content-Type': 'application/json'
            },
        });

        const data = await response.json();
        console.log('Данные от сервера:', data);

        if (response.status == 200 && data.length === 0) {
            console.log('У вас нет записей')
            return
        }

        if (response.status == 200 && data.length !== 0) {
            const listMeterReadings = ['Дата измерения', 'Холодная вода', 'Горячая вода', 'Электричество', 'Итого']

            document.querySelectorAll('[delete-data-js]').forEach((el) => el.remove())

            let headerTable = document.createElement('div')
            headerTable.className = 'checks__bottom-header'

            listMeterReadings.forEach((element) => {
                const meterReading = document.createElement('div')
                meterReading.className = 'checks__header-title'
                meterReading.textContent = element

                headerTable.append(meterReading)

            })
            allDataElement.append(headerTable)

            score = 0
            while (score < data.length) {
                console.log(data[score])
                
                data_score = data[score]
                
                let dateRowTable = document.createElement('div')
                dateRowTable.className = 'checks__date-table'
                dateRowTable.textContent = data_score['date']


                let coldWaterRowTable = document.createElement('div')
                coldWaterRowTable.className = 'checks__cold-water-table'

                let coldWaterConsTable = document.createElement('div')
                coldWaterConsTable.className = 'checks__cold-water-cons'
                coldWaterConsTable.textContent = `${data_score['cold_water']} м³`

                let coldWaterCostTable = document.createElement('div')
                coldWaterCostTable.className = 'checks__cold-water-cost'
                coldWaterCostTable.textContent = `${data_score['cold_water_cost'].toFixed(2)} ₽`
                coldWaterRowTable.append(coldWaterConsTable, coldWaterCostTable) 


                let hotWaterRowTable = document.createElement('div')
                hotWaterRowTable.className = 'checks__hot-water-table'

                let hotWaterConsTable = document.createElement('div')
                hotWaterConsTable.className = 'checks__hot-water-cons'
                hotWaterConsTable.textContent = `${data_score['hot_water']} м³`

                let hotWaterCostTable = document.createElement('div')
                hotWaterCostTable.className = 'checks__hot-water-cost'
                hotWaterCostTable.textContent = `${data_score['hot_water_cost'].toFixed(2)} ₽`
                hotWaterRowTable.append(hotWaterConsTable, hotWaterCostTable)


                let electricityRowTable = document.createElement('div')
                electricityRowTable.className = 'checks__electricity-table'

                let electricityConsTable = document.createElement('div')
                electricityConsTable.textContent = `${data_score['electricity']} кВт·ч`
                electricityConsTable.className = 'checks__electricity-cons'

                let electricityCostTable = document.createElement('div')
                electricityCostTable.className = 'checks__electricity-cost'
                electricityCostTable.textContent = `${data_score['electricity_cost'].toFixed(2)} ₽`

                electricityRowTable.append(electricityConsTable, electricityCostTable)


                let resultRowTable = document.createElement('div')
                resultRowTable.className = 'checks__result-table'
                resultRowTable.textContent = `${data_score['all_cost'].toFixed(2)} ₽`
                



                
                let rowTable = document.createElement('div')
                rowTable.className = 'checks__row-table'

                rowTable.append(dateRowTable, coldWaterRowTable, hotWaterRowTable, electricityRowTable, resultRowTable)
                allDataElement.append(rowTable)

                

                score++
                
            }
        }
    } catch (error) {
        console.error('Ошибка при отправке запроса:', error);
    }
})