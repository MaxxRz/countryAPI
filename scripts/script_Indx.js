




const filter = document.querySelector('.selectFilter');

filter.addEventListener("click", () => {
    if (!filter.classList.contains('selectFilterActiv')) {
        filter.classList.add('selectFilterActiv');
    } else {
        filter.classList.remove('selectFilterActiv');
    }
});



/*  !!!! CREACION DE VARIABLES !!!! */

const contenedorFilter = document.querySelector('.filterOptions'); // listado de opciones de filtro
const inputSearch = document.getElementById('search'); // input para buscar por search

const contenedor = document.querySelector('.containerFlags'); // contenedor donde se mostraran las banderas
const template = document.getElementById("templateCard"); // template base para las cards


let finalData; // variable donde se guardara el total de data en base al filtro 
let totalPageData; // total de paginas de la data

const contenedorPagination = document.querySelector('.containerPagination');
const listaPAgination = document.getElementById('listaPagination');
const btnsPage = document.querySelectorAll('.btnPage')  // botones para la paginacion



inputSearch.value = "";

// obtenemos la data el json
const returnData = async () => {
    let data = await fetch('data.json');
    data = await data.json()

    return data
}

// funcion para crear el template de las cards
const showCard = (data) => {

    const clon = template.content.cloneNode(true);
    clon.querySelector('img').src = data.flags.png;
    clon.querySelector('.contry p').textContent = data.name;
    clon.querySelector('.population p').textContent = data.population;
    clon.querySelector('.region p').textContent = data.region;
    clon.querySelector('.capital p').textContent = data.capital;

    contenedor.appendChild(clon);

}



// funcion para hacer el filtrado de datos
// se pasan dos valores 
// option: "search" o "filter"
// value: los valores en base a la opcion dada
const showFilter = async (option, value) => {
    let data = await returnData();

    let arrayData = [];

    data.forEach(contry => {

        // filtro para la opcion por region
        if (option == "filter") {

            inputSearch.value = "";

            if (contry.region == value) {
                arrayData.push(contry)
            }
        }

        // filtro para la opcion por search
        if (option == "search") {
            if (contry.name.toLowerCase().indexOf(value) === 0) {
                arrayData.push(contry)
            }
        }
    });

    // regresamos el valor en base a el filto
    return arrayData;
};




// PAGINATION
const listPagination = (totalPage) => {
    let listSpan;
    listaPAgination.innerHTML = "";

    for (let i = 1; i <= totalPage; i++) {
        let span = document.createElement('span');

        span.innerHTML = i;

        listaPAgination.appendChild(span)
    }

    listaPAgination.firstElementChild.classList.add('paginationActiv');
}



btnsPage.forEach(btnPage => {
    btnPage.addEventListener("click", () => {

        let pageActiva = listaPAgination.querySelector('.paginationActiv').textContent;
        let totalPagination = listaPAgination.querySelectorAll("span").length;

        // validamos que btn se presona
        if (btnPage.dataset.page == "before") {
            pageActiva--;
        }
        if (btnPage.dataset.page == "after") {
            pageActiva++;
        }
        // si sale del rango no se ejucta nada
        if (pageActiva <= 0 || pageActiva > totalPagination) {
            return;
        }

        // quitanmos la clase anterior
        listaPAgination.querySelector('.paginationActiv').classList.remove("paginationActiv");
        // para agregarla a una nueva
        listaPAgination.querySelectorAll("span").forEach((page, inx) => {
            if (page.textContent == pageActiva) {
                page.classList.add("paginationActiv");
            }
        });


        contenedor.innerHTML = "";
        finalData.forEach((data, inx) => {
            if (inx <= (pageActiva * 8) - 1 && inx > ((pageActiva - 1) * 8) - 1) {
                showCard(data);
            }
        });

        changePage();

    });
});





const funcionFinalMostrar = async (option, value) => {
    finalData = "";
    finalData = await showFilter(option, value)

    totalPageData = Math.ceil(finalData.length / 8);

    contenedor.innerHTML = "";

    // validamos cuantos elementos de la data tenemos
    // si menos de 9 recorremos solo esos
    // si son de 10 o mas le solo correremos hasta el 10 
    let finalInx;
    if (finalData.length <= 7) {
        finalInx = finalData.length;
    } else {
        finalInx = 8
    }

    // recorremos el primer rango para mostrar los elementos 
    for (let i = 0; i < finalInx; i++) {
        showCard(finalData[i]);
    }

    // modificamos el listado de paginas en base a lo solicitado
    listPagination(totalPageData);

    // si la data es menor a 10, se borra la paginacion
    if (finalData.length <= 8) {
        contenedorPagination.style.display = "none";
    } else {
        contenedorPagination.style.display = "flex";
    }

    changePage();

}


funcionFinalMostrar("search", "");










// los eventos que mostraran el contenido
// por medio de filtrado
contenedorFilter.querySelectorAll('li').forEach(option => {
    option.addEventListener("click", async () => {
        filter.classList.remove('selectFilterActiv');
        funcionFinalMostrar("filter", option.innerHTML);
    });
});

// por medio de palabra
inputSearch.addEventListener("input", () => {
    funcionFinalMostrar("search", inputSearch.value);
});


// Cambiar de pagina Mostrar datos bandera
const changePage = () => {
    let cards = contenedor.querySelectorAll('.containerCard');

    cards.forEach(card => {
        card.addEventListener("click", event => {
            console.log(card)
            let flag = card.querySelector('.contry p');

            window.location.href = `flag.html?flag=${flag.textContent}`;
        })
    });
}



