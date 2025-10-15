function initialLoad(){

    fetch("https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json")
    .then(function(response){
        return response.json()
    })
    .then(function(data){
        setheroeslist(data)
    })
}


function setheroeslist(heroes){

        heroes.forEach(function(heroes){
        insertheroes(heroes);       
    })
};

function insertheroes(heroes){

    const divList = document.getElementById("section-list");

     const divItem = document.createElement("div");

    const elementImg = document.createElement("img");
    elementImg.src = heroes.images.lg;
    divItem.appendChild(elementImg);

    const element = document.createElement("p");
    element.innerHTML = heroes.name;

    divItem.appendChild(element);

    divList.appendChild(divItem);
}


