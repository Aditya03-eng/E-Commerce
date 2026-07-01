javascript
let cartCount = 0;
let cartIcon = document.querySelector(".fa-cart-shopping");
let addButtons = document.querySelectorAll(".product-card button");
let shopButton = document.querySelector(".hero button");
let searchIcon = document.querySelector(".fa-search");
let loginButton = document.querySelector(".login-btn");

for(let i = 0; i < addButtons.length; i++){
    addButtons[i].addEventListener("click", function(){
        cartCount++;
        cartIcon.innerHTML = `<sup>${cartCount}</sup>`;
        alert("Product added to cart!");
    });
}

shopButton.addEventListener("click", function(){
    document.getElementById("products").scrollIntoView({
        behavior:"smooth"
    });
});

searchIcon.addEventListener("click", function(){
    let productName = prompt("Enter product name");
    if(productName == "" || productName == null){
        return;
    }
    let products = document.querySelectorAll(".product-card");
    let found = false;
    for(let i = 0; i < products.length; i++){
        let name = products[i].querySelector("h3").innerText;
        if(name.toLowerCase().includes(productName.toLowerCase())){
            products[i].style.border = "3px solid blue";
            products[i].scrollIntoView({
                behavior:"smooth"
            });
            found = true;
            break;
        }
    }

    if(found == false){
        alert("Product not found!");
    }
});

let form = document.querySelector("form");
form.addEventListener("submit", function(event){
    event.preventDefault();
    let email = document.querySelector("input").value;
    if(email == ""){
        alert("Please enter your email.");
    }
    else{
        alert("Thank you for subscribing!");
        form.reset();
    }

});

loginButton.addEventListener("click", function(){
    alert("Login page will be added soon.");
});

let categoryCards = document.querySelectorAll(".card");
for(let i = 0; i < categoryCards.length; i++){
    categoryCards[i].addEventListener("click", function(){
        let category = this.querySelector("h3").innerText;
        alert("You selected " + category);
    });
}

let year = new Date().getFullYear();
document.querySelector(".copyright").innerHTML =
"© " + year + " ShopEase. All Rights Reserved.";

let products = document.querySelectorAll(".product-card");
for(let i = 0; i < products.length; i++){
    products[i].addEventListener("mouseenter", function(){
        this.style.boxShadow = "0px 5px 20px rgba(0,0,0,0.3)";
    });
    products[i].addEventListener("mouseleave", function(){
        this.style.boxShadow = "0px 2px 10px rgba(0,0,0,0.1)";
    });
}

