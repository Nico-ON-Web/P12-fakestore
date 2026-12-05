function addItem(item){
    const items = getItems();
    items.push(item);
    localStorage.setItem("items", JSON.stringify(items));
}

function getItems(){
    return JSON.parse(localStorage.getItem("items")) || [];
}

function removeItem(id) {
    const items = getItems();
    const newItems = items.filter(item => item.id !== id);
    localStorage.setItem("items", JSON.stringify(newItems));
}

function findItem(id){
    const items = getItems()
    return items.filter(i=>{return i.id===id})
}

function numberOfItems(){
    return getItems().length
}