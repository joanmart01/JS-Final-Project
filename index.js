
const requestAddress = "https://www.omdbapi.com/?apikey=58cf06a9&";
const searchKey = "s=";
const no_image_available = "assets/no-image-available-icon.jpg";
let movieContainer;

const loading_page = '<i class="fas fa-spinner movies__loading--spinner"></i>';
const no_results_page = '<p class="movies__no-results--text">Sorry... 0 results</p>';

const loadingClass = "movies__loading";
const noResultsClass = "movies__no-results";
const normalClass = "";

let movieData, sortValue; 
let currentClass = "";


async function searchMovies(event) {
    if(movieContainer==null) movieContainer = document.querySelector(".movies");
    movieContainer.innerHTML = loading_page;
    switchStateTo(loadingClass);
    const moviePromise = await fetch(requestAddress + searchKey + event.target.value);
    const movieJSON = await moviePromise.json();
    movieData = movieJSON.Search;
    if(movieData !== undefined && movieData !== null){
        sortData();
        movieContainer.innerHTML = movieData.map(movie => getMovieHtml(movie)).join("");
        switchStateTo(normalClass);
    }
    else {        
        movieContainer.innerHTML = no_results_page;
        switchStateTo(noResultsClass);
    }
}

function filterMovies(event){
    sortValue = event.target.value;
     if(movieData !== undefined && movieData !== null){
        sortData();
        document.querySelector(".movies").innerHTML 
                = movieData.map(movie => getMovieHtml(movie)).join("");
     }
}

function replaceErrorImage(event){
    event.srcElement.src = no_image_available;
}



function switchStateTo(nextClass){
    if(nextClass !== currentClass) {
        if(currentClass.length>0) movieContainer.classList.remove(currentClass);
        movieContainer.classList.add(nextClass);
    }
}

function sortData(){
    movieData.sort((a, b)=>{
        switch(sortValue){
            case "A_TO_Z":
                return a.Title.localeCompare(b.Title);
            case "Z_TO_A":
                return b.Title.localeCompare(a.Title);
            case "OLD_TO_NEW":
                return a.Year - b.Year;
            case "NEW_TO_OLD":
                return b.Year - a.Year;
            }      
        });
}

function getMovieHtml(movie) {
    return `
    <div class="movie">
        <figure class="movie__img--wrapper">
            <img class="movie__img" src="${movie.Poster}" alt="" onerror="replaceErrorImage(event)">
        </figure>
        <div class="movie__description">
            <div class="movie__title">
                ${movie.Title}
            </div>
            <div class="movie__year">
                ${movie.Year}
            </div>
        </div>
    </div>`
}