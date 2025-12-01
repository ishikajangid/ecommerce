let cart = [];
let total = 0;

function addToCart(name, price) {
    cart.push({ name, price });
    total += price;

    document.getElementById("cart-count").innerText = cart.length;
    updateCart();
}

function updateCart() {
    let cartList = document.getElementById("cart-list");
    cartList.innerHTML = "";

    cart.forEach(item => {
        let li = document.createElement("li");
        li.innerText = `${item.name} - ₹${item.price}`;
        cartList.appendChild(li);
    });

    document.getElementById("total-price").innerText = total;
}

document.getElementById("cart-btn").addEventListener("click", toggleCart);

function toggleCart() {
    document.getElementById("cart-sidebar").classList.toggle("open");
}
