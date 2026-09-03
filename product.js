import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";
import { COLORS } from "./colors.js";

const SUPABASE_URL = "https://mpsltocppjctgnwfwgwh.supabase.co";


const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1wc2x0b2NwcGpjdGdud2Z3Z3doIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1NDc1NTMsImV4cCI6MjA5NzEyMzU1M30.RzQUfV3KuhfPXa4NvB5jpVOmbBc6fbwbIzSlhvERhcc";

const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);

/* ================= PRODUCT ID ================= */

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

/* ================= ELEMENTS ================= */

const mainMedia = document.getElementById("mainMedia");
const thumbs = document.getElementById("thumbs");
const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const productDescription = document.getElementById("productDescription");
const colorList = document.getElementById("colorList");
const qtyElement = document.getElementById("qty");
const cartCount = document.getElementById("cartCount");

const plusQty = document.getElementById("plusQty");
const minusQty = document.getElementById("minusQty");
const addCart = document.getElementById("addCart");
const buyNow = document.getElementById("buyNow");

/* ================= VARIABLES ================= */

let selectedColor = COLORS?.[0] || {
    name: "Black",
    code: "#000000"
};

let quantity = 1;
let currentProduct = null;

/* ================= CART COUNTER ================= */

function updateCartCounter() {

    const cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    const count = cart.reduce(
        (total, item) =>
            total + Number(item.quantity || 1),
        0
    );

    if (!cartCount) return;

    if (count > 0) {

        cartCount.textContent =
            count > 99 ? "99+" : count;

        cartCount.style.display = "flex";

    } else {

        cartCount.textContent = "";
        cartCount.style.display = "none";

    }
}

/* ================= NOTIFICATION ================= */

function showCartNotification(message) {

    const old =
        document.querySelector(".cart-notification");

    if (old) old.remove();

    const notification =
        document.createElement("div");

    notification.className =
        "cart-notification";

    notification.innerHTML = `
        <i class="fa-solid fa-circle-check"></i>
        <span>${message}</span>
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.classList.add("show");
    }, 10);

    setTimeout(() => {

        notification.classList.remove("show");

        setTimeout(() => {
            notification.remove();
        }, 400);

    }, 2500);
}

/* ================= LOAD PRODUCT ================= */

async function loadProduct() {

    if (!productId) {

        console.error("No product ID found.");

        if (productName)
            productName.textContent = "Product Not Found";

        return;
    }

    console.log("Loading product:", productId);

    const {
        data,
        error
    } = await supabase

        .from("products")

        .select("*")

        .eq("id", productId)

        .single();

    if (error) {

        console.error("Product Error:", error);

        if (productName)
            productName.textContent = "Unable to Load Product";

        if (productDescription)
            productDescription.textContent =
                "There was a problem loading this product.";

        return;
    }

    if (!data) {

        console.error("Product does not exist.");

        if (productName)
            productName.textContent = "Product Not Found";

        return;
    }

    currentProduct = data;

    /* ================= PRODUCT INFO ================= */

    productName.textContent =
        data.name || "Unnamed Product";

    productPrice.textContent =
        `${data.price || 0} EGP`;

    productDescription.textContent =
        data.description || "No Description";

    /* ================= MEDIA ================= */

    const media = [];

    if (data.product_image) {

        media.push({
            type: "image",
            url: data.product_image
        });

    }

    if (data.product_image2) {

        media.push({
            type: "image",
            url: data.product_image2
        });

    }

    if (data.product_video) {

        media.push({
            type: "video",
            url: data.product_video
        });

    }

    renderGallery(media);

    /* ================= COLORS ================= */

    renderColors();

}

/* ================= GALLERY ================= */

function renderGallery(media) {

    if (!mainMedia || !thumbs)
        return;

    mainMedia.innerHTML = "";
    thumbs.innerHTML = "";

    if (!media.length) {

        mainMedia.innerHTML = `
            <div style="
                width:100%;
                height:100%;
                display:flex;
                align-items:center;
                justify-content:center;
                color:#777;
                font-size:18px;
            ">
                No Image
            </div>
        `;

        return;
    }

    media.forEach((item, index) => {

        const thumb =
            document.createElement("div");

        thumb.className = "thumb";

        if (index === 0) {
            thumb.classList.add("active");
        }

        if (item.type === "image") {

            thumb.innerHTML = `
                <img
                    src="${item.url}"
                    alt="Product Image"
                >
            `;

        } else {

            thumb.innerHTML = `
                <video
                    src="${item.url}"
                    muted
                    playsinline
                ></video>
            `;

        }

        thumb.addEventListener("click", () => {

            document
                .querySelectorAll(".thumb")
                .forEach(t =>
                    t.classList.remove("active")
                );

            thumb.classList.add("active");

            if (item.type === "image") {

                mainMedia.innerHTML = `
                    <img
                        src="${item.url}"
                        alt="${currentProduct?.name || "Product"}"
                    >
                `;

            } else {

                mainMedia.innerHTML = `
                    <video
                        src="${item.url}"
                        controls
                        autoplay
                        playsinline
                    ></video>
                `;

            }

        });

        thumbs.appendChild(thumb);

    });

    /* ================= FIRST MEDIA ================= */

    if (media[0].type === "image") {

        mainMedia.innerHTML = `
            <img
                src="${media[0].url}"
                alt="${currentProduct?.name || "Product"}"
            >
        `;

    } else {

        mainMedia.innerHTML = `
            <video
                src="${media[0].url}"
                controls
                autoplay
                playsinline
            ></video>
        `;

    }

}

/* ================= COLORS ================= */

function renderColors() {

    if (!colorList)
        return;

    colorList.innerHTML = "";

    if (!COLORS || COLORS.length === 0) {

        selectedColor = {
            name: "Black",
            code: "#000000"
        };

        return;
    }

    COLORS.forEach((color, index) => {

        const div =
            document.createElement("div");

        div.className = "color-item";

        div.style.background =
            color.code;

        div.title =
            color.name;

        if (index === 0) {
            div.classList.add("active");
        }

        div.addEventListener("click", () => {

            document
                .querySelectorAll(".color-item")
                .forEach(c =>
                    c.classList.remove("active")
                );

            div.classList.add("active");

            selectedColor = color;

        });

        colorList.appendChild(div);

    });

}

/* ================= QUANTITY ================= */

if (plusQty) {

    plusQty.addEventListener("click", () => {

        quantity++;

        if (qtyElement)
            qtyElement.textContent = quantity;

    });

}

if (minusQty) {

    minusQty.addEventListener("click", () => {

        if (quantity > 1) {

            quantity--;

            if (qtyElement)
                qtyElement.textContent =
                    quantity;

        }

    });

}

/* ================= ADD TO CART ================= */

function addProductToCart() {

    if (!currentProduct) {

        showCartNotification(
            "Product is still loading..."
        );

        return false;
    }

    let cart =
        JSON.parse(localStorage.getItem("cart")) || [];

    const selectedColorName =
        selectedColor?.name || "Black";

    const existing =
        cart.find(item =>
            item.id == currentProduct.id &&
            item.color == selectedColorName
        );

    if (existing) {

        existing.quantity =
            Number(existing.quantity || 0) +
            quantity;

    } else {

        cart.push({

            id: currentProduct.id,

            name: currentProduct.name,

            price: Number(currentProduct.price),

            image:
                currentProduct.product_image || "",

            product_image:
                currentProduct.product_image || "",

            product_image2:
                currentProduct.product_image2 || "",

            product_video:
                currentProduct.product_video || "",

            quantity: quantity,

            color: selectedColorName

        });

    }

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

    updateCartCounter();

    showCartNotification(
        "Added To Cart"
    );

    return true;
}

/* ================= ADD TO CART BUTTON ================= */

if (addCart) {

    addCart.addEventListener(
        "click",
        () => {

            addProductToCart();

        }
    );

}

/* ================= BUY NOW ================= */

if (buyNow) {

    buyNow.addEventListener(
        "click",
        () => {

            const added =
                addProductToCart();

            if (!added)
                return;

            window.location.href =
                "checkout.html";

        }
    );

}

/* ================= START ================= */

updateCartCounter();

loadProduct();