
const products = [
    {
        id: 1,
        name: "T-Shirt",
        price: 499,
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400"
    },
    {
        id: 2,
        name: "Shoes",
        price: 999,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400"
    },
    {
        id: 3,
        name: "Watch",
        price: 799,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400"
            {
        id: 4,
        name: "Bag",
        price: 599,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400"
    },
    {
        id: 5,
        name: "Headphones",
        price: 899,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400"
    },
    {
        id: 6,
        name: "Sunglasses",
        price: 399,
        image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400"
    },
    {
        id: 7,
        name: "Mobile Cover",
        price: 249,
        image: "https://images.unsplash.com/photo-1603313011108-4b4e100b5a8c?w=400"
    },
    {
        id: 8,
        name: "Laptop",
        price: 45000,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400"
    },
    {
        id: 9,
        name: "Dress",
        price: 1299,
        image: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400"
    }
    }
],

let cart = [];

const productList = document.getElementById("product-list");

products.forEach(function(product) {
    productList.innerHTML += `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">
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
        cartItems.innerHTML +=
            `<p>${item.name} - ₹${item.price}</p>`;
        sum += item.price;
    });

    total.innerText = "Total: ₹" + sum;
}


