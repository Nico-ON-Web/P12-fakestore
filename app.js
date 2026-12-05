
// si j'ai des elements dans mon panier je les affiche 
let panierPicto = document.querySelector("#panier span")
panierPicto.innerHTML = numberOfItems()

fetch('https://fakestoreapi.com/products')
  .then(response => response.json())
  .then(data => {
    console.log(data)
    afficheLesProduits(data)

    document.querySelectorAll(".filter").forEach(filter=>{
        filter.addEventListener("click",()=>{
            toggleSelectedFilter(filter)
            afficheLesProduitsTriés(data,filter)
        })
    })

});


function afficheLesProduits(prods){
    let section = document.querySelector("#products")
    section.innerHTML =""
    prods.forEach(prod=>{
        let template = `
            <div class="card">
                <img src="${prod.image}" alt="">
                <h2>${prod.title}</h2>
                <p>${prod.price}</p>
                <a href="detail.html?id=${prod.id}" title="voir le détail">Voir le détail</a>
            </div>`
        section.innerHTML+=template
   })
   
}

function afficheLesProduitsTriés(prods,filter){
    if(filter.id === "women"){
        afficheLesProduits(prods.filter((p)=>{return p.category === "women's clothing"}))
    }else if(filter.id === "men"){
        afficheLesProduits(prods.filter((p)=>{return p.category === "men's clothing"}))
    }else if(filter.id === "jewelery"){
        afficheLesProduits(prods.filter((p)=>{return p.category === "jewelery"}))
    }else if(filter.id=== "electronics"){
        afficheLesProduits(prods.filter((p)=>{return p.category === "electronics"}))
    }else{
        afficheLesProduits(prods)
    }
}

function toggleSelectedFilter(selectedFilter){
    document.querySelector(".filter-selected").classList.remove("filter-selected")
    selectedFilter.classList.add("filter-selected")
}