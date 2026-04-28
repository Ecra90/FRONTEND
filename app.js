const { json } = require("express");
//Array to store cart items
//store token
let token ="";
//login function
function login(){
    fetch('http://localhost:3000/api/users/login',{
        method: 'POST',
        headers;{'content-TYpe',}
    })
}
let cart = [];
//fetch products from the backend
fetch('http://localhost:3000/api/products')
.then(response => response.json()) //convert response to json
.then(data => {
    let container =
    document.getElementById('products'); //get product div
    data.forEach(product => { //loop through the products
    let div =
    document.createElement('div'); //create div
    div.className = 'product'; //assign a class
    //set html ontent
    div.innerHTML = `
    <h3>${product.name}</h3> <!--product name -->
    <p>KES ${product.price}</p> <!--price-->
    <button onclick="addToCart(${product.id}, '${product.name}', $ {product.price)"})>
    Add to cart
    </button>
    `;
    container.appendChild(div); //add to page    
    });
});
//Function to add item in the cart
function addToCart(Id, name, price){
    cart.push({ id, name, price}); //add item 
    displayCart(); //update cart UI
}
//Display Cart Items
function displayCart(){
    let cartUI = 
    document.getElementById('cart'); //get cart element
    cartUI.innerHTML = ''; //clear cart
    cart.forEach(item =>{ //loop through items
        let li = 
        document.createElement('li'); //create list item
        li.textContent = `${item.name} - KES ${item.price}`; //text
        cartUI.appendChild(li); //add to list
    })
}
//CHECK OUT
function checkout(){
    fetch('http://localhost:3000/api/orders',{
        method: 'POST',
        headers: {'content-Type': 'application/json' },
            body: JSON.stringify({
                userId:"demoUser",
                items:cart,
                total:cart.reduce((sum, item)=>sum + item.price, o)
            })
    })
    .then(res => res.json())
    .then(data => alert(data.message));
}
