/**
 * Rôle : Ajoute un élément dans le localStorage a la clé items
 * Paramètres : item (Object) - L'objet représentant l'élément à ajouter
 * Retour : Aucun 
 */
function addItem(item){
    const items = getItems();
    items.push(item);
    localStorage.setItem("items", JSON.stringify(items));
}

/**
 * Rôle : Récupère la liste des éléments stockés dans le localStorage a la clé items
 * Paramètres : Aucun
 * Retour :  Un tableau contenant les éléments stockés, ou un tableau vide
 */
function getItems(){
    return JSON.parse(localStorage.getItem("items")) || [];
}

/**
 * Rôle : Supprime du panier l'élément correspondant à l'identifiant fourni
 * Paramètres : id (Number) - L'identifiant de l'élément à supprimer
 * Retour : Aucun
 */
function removeItem(id) {
    const items = getItems();
    const newItems = items.filter(item => item.id !== id);
    localStorage.setItem("items", JSON.stringify(newItems));
}

/**
 * Rôle : Recherche un item connaissant son identifiant 
 * Paramètres : id (Number) - L'identifiant de l'élément recherché
 * Retour :  l' élément correspondant (vide si aucun résultat)
 */
function findItem(id){
    const items = getItems()
    return items.filter(i => { return i.id === id })
}

/**
 * Rôle : Retourne le nombre d'éléments présents dans le localStorage a la clé items
 * Paramètres : Aucun
 * Retour : Number - Le nombre total d'éléments dans le localStorage
 */
function numberOfItems(){
    return getItems().length
}