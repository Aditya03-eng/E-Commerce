const products = [
{
    name:"Laptop",
    price:65000,
    image:"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300"
},
{
    name:"Smartphone",
    price:25000,
    image:"https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300"
},
{
    name:"Headphones",
    price:3500,
    image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300"
},
{
    name:"Smart Watch",
    price:5000,
    image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300"
},
{
    name:"Camera",
    price:45000,
    image:"https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300"
},
{
    name:"Speaker",
    price:4000,
    image:"https://images.unsplash.com/photo-1545454675-3531b543be5d?w=300"
}
];
const container = document.getElementById("productContainer");
function displayProducts(productList){
    container.innerHTML="";
    productList.forEach(product=>{
        container.innerHTML+=`
        <div class="card">
            <img src="${product.image}" alt="${product.name}">
            <div class="card-content">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price}</p>
                <button onclick="addToCart('${product.name}')">
                    Add to Cart
                </button>
            </div>
        </div>
        `;
    });
}
displayProducts(products);
document.getElementById("search").addEventListener("keyup",function(){
    let value=this.value.toLowerCase();
    let filtered=products.filter(product=>
        product.name.toLowerCase().includes(value)
    );
    displayProducts(filtered);
});
function addToCart(name){
    let cart=JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(name);
    localStorage.setItem("cart",JSON.stringify(cart));
    alert(name+" added to cart!");
}