
let produitSection = document.querySelector("#produit")

const params = new URLSearchParams(window.location.search);
const id = params.get("id")

const cta = document.querySelector("#ajouter")

// si j'ai des elements dans mon panier je les affiche 
let panierPicto = document.querySelector("#panier span")
panierPicto.innerHTML = numberOfItems()



if(id){
    fetch('https://fakestoreapi.com/products/'+id)
    .then(response => response.json())
    .then(data => {

        console.log(data)
        afficheLeProduit(data)

        let inCart = findItem(data.id)
        console.log("in cart", inCart)
        if( inCart.length !== 0){
            cta.classList.add("already-in-cart")
        }

        cta.addEventListener("click",()=>{
            
            let inCart = findItem(data.id)
        

            if(inCart.length !==0){  
                removeItem(data.id)
            } else{
                addItem(data)
            }
            toggleCta()
            // je change la valeur du panier : 
            panierPicto.innerHTML = numberOfItems()
        })

        

    });
    
}else{
    produitSection.innerHTML = "<h1>Aucun article ne correspond à votre recherche</h1>"
}


function afficheLeProduit(prod){
    produitSection.innerHTML =  `
    <div class="large-6">
        <img src="${prod.image}" alt="">
    </div>
    <div class="large-6">
        <h1>${prod.title}</h1>
        <h2>${prod.price} $</h2>
        <p>${prod.description}</p>
        <hr>
        <p>Rating : ${prod.rating.rate} / ( ${prod.rating.count} )</p>
    </div>
    
`
}

function toggleCta(){
    cta.classList.toggle('already-in-cart')
}