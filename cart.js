let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartBadge() {

    const badge = document.getElementById("cartCount");

    if (!badge) return;

    let count = 0;

    cart.forEach(item => {

        count += item.quantity || item.qty || 1;

    });

    if (count > 0) {

        badge.style.display = "flex";
        badge.textContent = count;

    } else {

        badge.style.display = "none";

    }

}

export function addToCart(product) {

    const existing = cart.find(item => item.id === product.id);

    if (existing) {

        existing.quantity = (existing.quantity || 1) + 1;

    } else {

        product.quantity = 1;
        cart.push(product);

    }

    localStorage.setItem("cart", JSON.stringify(cart));

    updateCartBadge();

    alert("Added to cart");

}

export function getCart() {
    return cart;
}

export function clearCart() {

    cart = [];

    localStorage.removeItem("cart");

    updateCartBadge();

}

export { updateCartBadge };