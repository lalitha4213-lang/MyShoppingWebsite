
const products = [
    { id: 1, name: "T-Shirt", price: 499 },
    { id: 2, name: "Shoes", price: 999 },
    { id: 3, name: "Watch", price: 799 }
];

let cart = [];

const productList = document.getElementById("product-list");

products.forEach(function(product) {
    productList.innerHTML += `
        <div class="product">
            <h3>${product.name}</h3>
            <p>Price: ₹${product.price}</p>
            <button onclick="addToCart(${product.id})">
                Add to Cart
            </button>
        </div>
    `;
});

function addToCart(id) {
    const product = products.find(item => item.id === id);
    cart.push(product);
    showCart();
}

function showCart() {
    const cartItems = document.getElementById("cart-items");
    const total = document.getElementById("total");

    cartItems.innerHTML = "";

    let sum = 0;

    cart.forEach(function(item) {
        cartItems.innerHTML += `<p>${item.name} - ₹${item.price}</p>`;
        sum += item.price;
    });

    total.innerText = "Total: ₹" + sum;
}
