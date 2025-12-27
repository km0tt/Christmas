async function getMovies(){
    let responce = await fetch("http://www.omdbapi.com/?s=christmas&apikey=ed7a4ffc")
    let data = await responce.json()
    console.log(data)
    draw(data)
}

getMovies()

function draw(data){
    let container = document.querySelector(".container")
    data.Search.forEach((m)=>{
        container.innerHTML += `
        <div class="movie">
            <h2>${m.Title}</h2>
            <img src="${m.Poster}">
            <p>${m.Year}</p>
        </div>`
    })
}