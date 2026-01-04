const API = "YOUR_API_KEY"

const form = document.querySelector("form")
form.addEventListener("submit", (evt) => {
    evt.preventDefault()
    const inputname = document.querySelector("input")
    const moviename = inputname.value
    console.log(moviename)
    APICall(moviename)
})

async function APICall(moviename = "3 idiots") {
    const URL = `https://www.omdbapi.com/?t=${moviename}&apikey=${API}`
    const response = await fetch(URL)
    const data = await response.json()
    console.log(data)
    if( data.Response === "False") {
        alert(`${moviename} not found.`)
    }

    bindmovie(data)
}

window.onload = function () {
    APICall("kalki 2898 AD")
}

function bindmovie (movie) {
    const type = document.querySelector(".typeeeeeeeeeeeeeeeeeeeeeeeeeeeeee")
    const title = document.querySelector(".moviename")
    const discription = document.querySelector(".discription")
    const gaundra = document.querySelector(".appendgernes")
    const imdbbtn = document.querySelector("a")
    const year = document.querySelector(".year")
    const runtime = document.querySelector(".runtime")
    const language = document.querySelector(".language")
    const country = document.querySelector(".country")
    const rated = document.querySelector(".rated")
    const release = document.querySelector(".release")
    const boxoffice = document.querySelector(".boxoffice")
    const direcandwritter = document.querySelector(".directorandwritter")  // add director and writter here
    const cast = document.querySelector(".cast")  // add actors here
    const award = document.querySelector(".awards") 

    const lanstr = movie.Language
    const lanarr = lanstr.split(",")

    const constr = movie.Country
    const conarr = constr.split(",")

    function capitalizeFirstLetter(str) {
    if (!str) return str; // handle null / empty
    return str.charAt(0).toUpperCase() + str.slice(1);
    }



    const mtype = capitalizeFirstLetter(movie.Type)


    document.querySelector("img").src = movie.Poster
    type.textContent = "Type : " + mtype
    title.textContent = movie.Title
    discription.innerHTML = movie.Plot
    year.textContent = movie.Year
    runtime.textContent = movie.Runtime
    language.textContent = lanarr[0]
    country.textContent = conarr[0]
    rated.textContent = movie.Rated
    release.textContent = movie.Released
    boxoffice.textContent = movie.BoxOffice
    award.textContent = movie.Awards
    imdbbtn.href = `https://www.imdb.com/title/${movie.imdbID}`

    cast.innerHTML = ""
    movie.Actors.split(",").forEach(actor => {
        const card = document.createElement("div")
        card.className = "act"
        card.innerHTML = `<div class="act"> <div class="circle"><img src="circle.jpg" ><p class="actor text2 c">${actor.trim()}</p><label  class="d">Actor</label></div> </div>`
        cast.appendChild(card)
    });

    let helpers = movie.Director
    let helper2 = movie.Writer
    direcandwritter.innerHTML = ""
    helpers.split(",").forEach(Director => {
        const card = document.createElement("div")
        card.className = "card2"
        card.innerHTML = `<div><label for="">Director</label>   <p class="text2">${Director}</p></div> `
        direcandwritter.appendChild(card)

    })

    helper2.split(",").forEach(Writter => {
        const card = document.createElement("div")
        card.className = "card2"
        card.innerHTML = `<div><label for="">Writter</label>   <p class="text2">${Writter}</p></div> `
        direcandwritter.appendChild(card)
    })

    let gen = movie.Genre
    gaundra.innerHTML = ""
    gen.split(",").forEach(gern => {
        const card = document.createElement("div")
        card.className = "gerne"
        card.innerHTML = `<div>${gern}</div>`
        gaundra.appendChild(card)
    })

}