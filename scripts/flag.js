

const params = new URLSearchParams(window.location.search);
const contry = params.get("flag");

const container = document.querySelector('.oneFlagBody');
const flag = document.querySelector('.oneFlagImg img');


const returnData = async () => {
    let data = await fetch('data.json');
    data = await data.json()

    return data
};


const mostrar = async () => {
    let data = await returnData();

    let dataContry;

    data.forEach(pais => {
        if (pais.name == contry) {
            dataContry = pais;
        }
    });


    flag.src = dataContry.flags.png;
    container.querySelector("#name").textContent = dataContry.name;
    container.querySelector("#native").textContent = dataContry.nativeName;
    container.querySelector("#population").textContent = dataContry.population.toLocaleString();
    container.querySelector("#region").textContent = dataContry.region;
    container.querySelector("#subregion").textContent = dataContry.subregion;
    container.querySelector("#capital").textContent = dataContry.capital;
    container.querySelector("#topLevelDomain").textContent = dataContry.topLevelDomain;
    container.querySelector("#currencies").textContent = dataContry.currencies[0]["name"];


    dataContry.languages.forEach((lenguage, inx) => {

        if (dataContry.languages.length != inx + 1) {
            container.querySelector("#lenguages").textContent += lenguage.name + ", ";
        } else {
            container.querySelector("#lenguages").textContent += lenguage.name;
        }
    });

    if (!dataContry.borders) {
        return
    }
    dataContry.borders.forEach((border) => {

        let div = document.createElement('div');
        div.classList.add('border');


        data.forEach(pais => {
            if (pais.alpha3Code == border) {
                div.textContent = pais.name
            }
        });

        container.querySelector('.oneFlagBorder').appendChild(div);

    });
}

mostrar();