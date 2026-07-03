// console.log('Local Storage JS file added')
// localStorage - setItem(), getItem(), removeItem(), clear()


const loadData = () => {

    let name = document.getElementById('item-name')
    let itemName = name.value
    let quantity = document.getElementById('item-quantity')
    let itemQuantity = parseInt(quantity.value)
    // console.log(itemName, itemQuantity);
    makeCart(itemName, itemQuantity)

    name.value = ""
    quantity.value = ""

    displayData()

}

const makeCart = (name, quantity) => {
    let cart = {}

    const cartJSON = localStorage.getItem('products')
    if (cartJSON) {
        cart = JSON.parse(cartJSON)
    }
    console.log(cart[name])

    if (cart[name]) {

        cart[name] += quantity
    } else {
        cart[name] = quantity
    }

    // console.log(cart)


    const cartString = JSON.stringify(cart)
    localStorage.setItem('products', cartString)

}

const displayData = () => {
    const itemContainer = document.getElementById('item-container');
    if (itemContainer) {
        itemContainer.innerHTML = ""
    }
    const products = localStorage.getItem('products');
    // console.log(products)
    const productsJSON = JSON.parse(products)
    // console.log(productsJSON)

    if (productsJSON.length != 0) {
        for (let item in productsJSON) {
            // console.log(item)
            // console.log(productsJSON[item])

            const li = document.createElement('li');
            li.innerText = `${item} - ${productsJSON[item]}`
            li.setAttribute('onclick', `removeItem(id)`)
            li.setAttribute('id', `${item}`)
            itemContainer.append(li)
        }
    }
    // console.log(productsJSON)

}

displayData()

const removeItem = (id) => {
    const cart = JSON.parse(localStorage.getItem("products"));

    console.log(id)
    console.log(cart[id])

    if(cart[id]){
        delete cart[id]
    }
    
    console.log(cart)

    const cartString = JSON.stringify(cart)
    localStorage.setItem('products', cartString)
    displayData()


}