const products = [
    { "name": "Smartphone", "price": 30000, "category": "Electronics", "image": "smartphone.jpg" },
    { "name": "Laptop", "price": 55000, "category": "Electronics", "image": "laptop.jpg" },
    { "name": "T-Shirt", "price": 500, "category": "Clothing", "image": "t-shirt.jpg" },
    { "name": "Football", "price": 800, "category": "Sports", "image": "football.jpg" }
];
let cart = JSON.parse(localStorage.getItem("cartData")) || [];
function displayProducts(productList) {
    const container = document.getElementById("productContainer");
    container.innerHTML = "";

    productList.forEach(product => {
        container.innerHTML += `
            <div class="card">
                <img src="${product.image}">
                <h3>${product.name}</h3>
                <p>Price: ₹${product.price}</p>
                <p>Category: ${product.category}</p>
                <button onclick="addToCart('${product.name}')">Add to Cart</button>
            </div>
        `;
    });
}
function addToCart(productName) {
    const item = products.find(p => p.name === productName);

    const exists = cart.find(c => c.name === productName);

    if (exists) {
        exists.quantity += 1;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    saveCart();
    updateCart();
}
function saveCart() {
    localStorage.setItem("cartData", JSON.stringify(cart));
}
function updateCart() {
    const cartDiv = document.getElementById("cartContainer");

    if (cart.length === 0) {
        cartDiv.innerHTML = "No items in cart.";
        return;
    }

    let total = 0;

    cartDiv.innerHTML = cart.map(item => {
        total += item.price * item.quantity;
        return `
            <p>
                ${item.name} - ₹${item.price} × 
                <input type="number" min="1" value="${item.quantity}" 
                    onchange="changeQuantity('${item.name}', this.value)">
                = ₹${item.price * item.quantity}
            </p>
                `;
    }).join("");

    cartDiv.innerHTML += `<h3>Total: ₹${total}</h3>`;
}
function changeQuantity(name, qty) {
    const item = cart.find(p => p.name === name);
    item.quantity = Number(qty);
    saveCart();
    updateCart();
}
function applyFilters() {
    let filtered = [...products];

    const searchText = document.getElementById("searchInput").value.toLowerCase();
    const category = document.getElementById("filterCategory").value;
    const sortType = document.getElementById("sortPrice").value;
    filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchText)
    );
    if (category !== "all") {
        filtered = filtered.filter(product => product.category === category);
    }
    if (sortType === "low-high") {
        filtered.sort((a, b) => a.price - b.price);
    } else if (sortType === "high-low") {
        filtered.sort((a, b) => b.price - a.price);
    }

    displayProducts(filtered);
}
document.getElementById("searchInput").addEventListener("input", applyFilters);
document.getElementById("filterCategory").addEventListener("change", applyFilters);
document.getElementById("sortPrice").addEventListener("change", applyFilters);
displayProducts(products);
updateCart();