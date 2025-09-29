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

    const contriesContainer = document.querySelector('.contries__container');

    const countries = await getCountries();

    let countriesFiltrados

    const filter = document.querySelector('#contries__filter');

    const inputSearch = document.querySelector('#input__search');

    if (!filter.value && !inputSearch.value) {

        countries.map((countrie) => {
            contriesContainer.innerHTML += `
                <div class="contrie__card">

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
    // else if () {
        
    // }



}


const filter = document.querySelector('#contries__filter');

filter.addEventListener('change', (event) => {

    const valorSelecionado = event.target.value;

});