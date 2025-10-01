(
    function () {
        getCountries();
        insertCountries();
    }
)();

async function getCountries() {

    try {
        const urlContries = './data.json'
        const response = await fetch(urlContries);

        if (!response.ok) {
            throw new Error(`Erro HTTP! Status: ${response.status} ao buscar dados!`);
        }

        const data = await response.json();
        // console.log(data);
        return data;
    } catch (err) {
        console.log('Erro: ' + err);
    }

}

async function insertCountries() {

    const contriesContainer = document.querySelector('.countries__card__container');

    const countriesRequest = await getCountries();

    let countriesFiltrados

    const filterValue = document.querySelector('#countries__filter').value;

    const inputSearchValue = document.querySelector('#input__search').value;

    if (!filterValue && !inputSearchValue) {
        countriesFiltrados = countriesRequest;
        // console.log(countriesFiltrados);
    } else if (inputSearchValue) {
        countriesFiltrados = countriesRequest.filter(countrie => countrie.name.toLowerCase() === inputSearchValue);
        // console.log(countriesFiltrados);

        if(countriesFiltrados.length === 0) {
            contriesContainer.innerHTML = `
            <h2>Countrie '${inputSearchValue}' not found!</h2>
            `;
            return;
        }

    } else if (filterValue) {
        countriesFiltrados = countriesRequest.filter(countrie => countrie.region === filterValue);
        // console.log(countriesFiltrados);
        // console.log(filterValue);
    }

    contriesContainer.innerHTML = '';

    countriesFiltrados.map((countrie) => {
        contriesContainer.innerHTML += `
            <div class="countrie__card">

                <a href="#">
                    <img src="${countrie.flags.png}" alt="  img" class="img__card">
                </a>

                <h3 class="title__card">${countrie.name}</h3>

                <div class="info__card">
                    <p class="info__content">Population: <span>${countrie.population}</span></p>
                    <p class="info__content">Region: <span>${countrie.region}</span></p>
                    <p class="info__content">Capital: <span>${countrie.capital}</span></p>
                </div>

            </div>
        `;
    });

}


const filter = document.querySelector('#countries__filter');
const inputSearchValue = document.querySelector('#input__search');

filter.addEventListener('change', () => {
    inputSearchValue.value = '';
    insertCountries();
});

inputSearchValue.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        // const optionToChange = filter.options[0].value;
        filter.value = '';
        insertCountries();
    }
})