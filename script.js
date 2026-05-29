

var images = [
    "images/image-product-1.jpg",
    "images/image-product-2.jpg",
    "images/image-product-3.jpg",
    "images/image-product-4.jpg"
];

// thumbnail images
var thumbImages = [
    "images/image-product-1-thumbnail.jpg",
    "images/image-product-2-thumbnail.jpg",
    "images/image-product-3-thumbnail.jpg",
    "images/image-product-4-thumbnail.jpg"
];

var cartThumbImg = thumbImages[0];

var currentImg = 0;
var quantity = 0;
var cartItems = [];

// grabbing elements from html
var mainImg = document.getElementById("mainImg");
var prevBtn = document.getElementById("prevBtn");
var nextBtn = document.getElementById("nextBtn");
var decreaseBtn = document.getElementById("decreaseBtn");
var increaseBtn = document.getElementById("increaseBtn");
var qtyValue = document.getElementById("qtyValue");
var addToCartBtn = document.getElementById("addToCartBtn");
var cartBtn = document.getElementById("cartBtn");
var cartDropdown = document.getElementById("cartDropdown");
var cartBody = document.getElementById("cartBody");
var cartCount = document.getElementById("cartCount");
var burgerBtn = document.getElementById("burgerBtn");
var mainNav = document.getElementById("mainNav");
var navOverlay = document.getElementById("navOverlay");
var navClose = document.getElementById("navClose");
var lightboxOverlay = document.getElementById("lightboxOverlay");
var lightboxClose = document.getElementById("lightboxClose");
var lightboxImg = document.getElementById("lightboxImg");
var lightboxPrev = document.getElementById("lightboxPrev");
var lightboxNext = document.getElementById("lightboxNext");
var mainImgWrapper = document.getElementById("mainImgWrapper");

var lightboxCurrentImg = 0;

// changes the main image and updates which thumbnail is active
function updateMainImage(index) {
    currentImg = index;
    mainImg.src = images[index];

    var thumbs = document.querySelectorAll(".product-images .thumb-item");
    for (var i = 0; i < thumbs.length; i++) {
        thumbs[i].classList.remove("active");
    }
    thumbs[index].classList.add("active");
}

prevBtn.addEventListener("click", function() {
    var newIndex = currentImg - 1;
    if (newIndex < 0) {
        newIndex = images.length - 1;
    }
    updateMainImage(newIndex);
});

nextBtn.addEventListener("click", function() {
    var newIndex = currentImg + 1;
    if (newIndex >= images.length) {
        newIndex = 0;
    }
    updateMainImage(newIndex);
});

// clicking on thumbnails
var thumbItems = document.querySelectorAll(".product-images .thumb-item");
for (var i = 0; i < thumbItems.length; i++) {
    thumbItems[i].addEventListener("click", function() {
        var idx = parseInt(this.getAttribute("data-index"));
        updateMainImage(idx);
    });
}

// რაოდენობის დათვლა
decreaseBtn.addEventListener("click", function() {
    if (quantity > 0) {
        quantity--;
        qtyValue.textContent = quantity;
    }
});

increaseBtn.addEventListener("click", function() {
    quantity++;
    qtyValue.textContent = quantity;
});

// add to cart button
addToCartBtn.addEventListener("click", function() {
    if (quantity === 0) return;

    var existing = null;
    for (var i = 0; i < cartItems.length; i++) {
        if (cartItems[i].name === "Fall Limited Edition Sneakers") {
            existing = cartItems[i];
            break;
        }
    }

    if (existing) {
        existing.qty = quantity;
    } else {
        cartItems.push({
            name: "Fall Limited Edition Sneakers",
            price: 125.00,
            qty: quantity,
            img: cartThumbImg
        });
    }


    updateCartUI();
});

// კარტის განსანახლებლად
function updateCartUI() {
    var totalQty = quantity;
    
  

    if (totalQty > 0) {
        cartCount.style.display = "flex";
        cartCount.textContent = totalQty;
    } else {
        cartCount.style.display = "none";
    }

    if (cartItems.length === 0) {
        cartBody.innerHTML = '<p class="cart-empty">Your cart is empty.</p>';
        return;
    }

    cartBody.innerHTML = "";

    for (var j = 0; j < cartItems.length; j++) {
        var item = cartItems[j];
        var totalPrice = (item.price * item.qty).toFixed(2);

        var itemEl = document.createElement("div");
        itemEl.className = "cart-item";
        itemEl.innerHTML =
            '<img src="' + item.img + '" alt="' + item.name + '" class="cart-item-img">' +
            '<div class="cart-item-info">' +
                '<p class="cart-item-name">' + item.name + '</p>' +
                '<p class="cart-item-price">$' + item.price.toFixed(2) + ' x ' + item.qty + ' <span>$' + totalPrice + '</span></p>' +
            '</div>' +
            '<button class="cart-delete-btn" data-index="' + j + '">' +
                '<img src="images/icon-delete.svg" alt="delete">' +
            '</button>';

        cartBody.appendChild(itemEl);
    }

    var checkoutBtn = document.createElement("button");
    checkoutBtn.className = "checkout-btn";
    checkoutBtn.textContent = "Checkout";
    cartBody.appendChild(checkoutBtn);

    // attach delete events to each delete button
    var deleteBtns = cartBody.querySelectorAll(".cart-delete-btn");
    for (var k = 0; k < deleteBtns.length; k++) {
        deleteBtns[k].addEventListener("click", function() {
            var idx = parseInt(this.getAttribute("data-index"));
            cartItems.splice(idx, 1);
            updateCartUI();
        });
    }
}

// გახსნისთვის და დახურვისთვის
cartBtn.addEventListener("click", function(e) {
    e.stopPropagation();
    cartDropdown.classList.toggle("open");
});

document.addEventListener("click", function(e) {
    if (!cartDropdown.contains(e.target) && e.target !== cartBtn) {
        cartDropdown.classList.remove("open");
    }
});

// ტელეფონის მენიუსთვის
burgerBtn.addEventListener("click", function() {
    mainNav.classList.add("open");
    document.body.style.overflow = "hidden";
});

navOverlay.addEventListener("click", function() {
    mainNav.classList.remove("open");
    document.body.style.overflow = "";
});

navClose.addEventListener("click", function() {
    mainNav.classList.remove("open");
    document.body.style.overflow = "";
});

// ფოტოს განსანახლებლად
function updateLightboxImage(index) {
    lightboxCurrentImg = index;
    lightboxImg.src = images[index];

    var lbThumbs = document.querySelectorAll("#lightboxThumbs .thumb-item");
    for (var i = 0; i < lbThumbs.length; i++) {
        lbThumbs[i].classList.remove("active");
    }
    lbThumbs[index].classList.add("active");
}

for(let i=0;i<10;i++){
  console.log(i+ ") i do not like Front-End for many reasons but still  beka is the best:)\n")
  
}

// ფოტოს გასახსნელად
mainImgWrapper.addEventListener("click", function(e) {
    if (window.innerWidth < 768) return;
    if (e.target.closest(".arrow-btn")) return;

    lightboxOverlay.classList.add("open");
    updateLightboxImage(currentImg);
});

lightboxClose.addEventListener("click", function() {
    lightboxOverlay.classList.remove("open");
});

lightboxOverlay.addEventListener("click", function(e) {
    if (e.target === lightboxOverlay) {
        lightboxOverlay.classList.remove("open");
    }
});

lightboxPrev.addEventListener("click", function() {
    var newIdx = lightboxCurrentImg - 1;
    if (newIdx < 0) newIdx = images.length - 1;
    updateLightboxImage(newIdx);
});

lightboxNext.addEventListener("click", function() {
    var newIdx = lightboxCurrentImg + 1;
    if (newIdx >= images.length) newIdx = 0;
    updateLightboxImage(newIdx);
});

var lbThumbItems = document.querySelectorAll("#lightboxThumbs .thumb-item");
for (var t = 0; t < lbThumbItems.length; t++) {
    lbThumbItems[t].addEventListener("click", function() {
        var idx = parseInt(this.getAttribute("data-index"));
        updateLightboxImage(idx);
    });
}

// ფოტოდან გამოსასვლელად esc-ით
document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        lightboxOverlay.classList.remove("open");
        mainNav.classList.remove("open");
        document.body.style.overflow = "";
    }
    if (lightboxOverlay.classList.contains("open")) {
        if (e.key === "ArrowLeft") lightboxPrev.click();
        if (e.key === "ArrowRight") lightboxNext.click();
    }
});