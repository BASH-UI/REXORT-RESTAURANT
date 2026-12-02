// SELECT THE BUTTON
const hoursButton = document.getElementById("hours-button");

// SELECT THE OPENING HOURS
const openingHours = document.getElementById("opening-hours");

// LISTEN FOR A CLICK
hoursButton.addEventListener("click", function () {

    openingHours.hidden = !openingHours.hidden;

});
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});


// SHOPPING CART
let cart = [];

// SELECT ALL ADD TO CART BUTTONS
// SELECT ALL ADD TO CART BUTTONS

 const menuContainer= document.getElementById("menu-container");

menuContainer.addEventListener("click", function(event) {
    if (event.target.classList.contains("add-to-cart")) {
        const button = event.target;

        const foodName = button.dataset.name;
        const foodPrice = Number(button.dataset.price);

        const existingItem = cart.find(function(item) {
    return item.id === button.closest(".menu-card").dataset.id;
});

        if (existingItem) {
            existingItem.quantity++;
        } else {
       cart.push({
    id: button.closest(".menu-card").dataset.id,
    name: foodName,
    price: foodPrice,
    quantity: 1
});
        }

        displayCart();
    }
});


// SELECT THE CART DISPLAY
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const cartCount = document.getElementById("cart-count");


// DISPLAY CART ITEMS

function displayCart() {
    cartItems.innerHTML = "";

    let total = 0;

    cart.forEach(function(item, index) {
        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        const cartItem = document.createElement("div");
        cartItem.classList.add("cart-item");

        cartItem.innerHTML = `
            <h3>${item.name}</h3>
            <p>Price: ₦${item.price.toLocaleString()}</p>
            <p>Quantity: ${item.quantity}</p>
            <p>Subtotal: ₦${itemTotal.toLocaleString()}</p>

            <button onclick="changeQuantity(${index}, 1)">+</button>
            <button onclick="changeQuantity(${index}, -1)">-</button>
            <button onclick="removeItem(${index})">Remove</button>
        `;

        cartItems.appendChild(cartItem);
        let itemCount = 0;

cart.forEach(function(item) {
    itemCount += item.quantity;
});

cartCount.textContent = itemCount;
    });

    cartTotal.textContent = total.toLocaleString();
}

// CHANGE FOOD QUANTITY
function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    displayCart();
}

// REMOVE FOOD FROM CART
function removeItem(index) {
    cart.splice(index, 1);

    displayCart();
}

// CHECKOUT FORM
// CHECKOUT FORM
const checkoutForm = document.getElementById("checkout-form");

checkoutForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty. Please add meals before checkout.");
        return;
    }

    const customerName = document.getElementById("customer-name").value;
    const customerPhone = document.getElementById("customer-phone").value;
    const customerAddress = document.getElementById("customer-address").value;

    const total = cart.reduce(function(sum, item) {
        return sum + item.price * item.quantity;
    }, 0);

    const orderData = {
        customer_name: customerName,
        customer_phone: customerPhone,
        delivery_address: customerAddress,
        total_amount: total,
        items: cart.map(function(item) {
            return {
                menu_item_id: Number(item.id),
                quantity: item.quantity,
                unit_price: item.price
            };
        })
    };

    try {
        const response = await fetch("/api/orders", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(orderData)
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.error || "Order submission failed.");
        }

        const orderMessage = document.getElementById("order-message");

orderMessage.textContent =
    "Your order has been placed successfully! Your order number is " + result.order_id;

orderMessage.style.color = "green";
        cart = [];
        displayCart();
        checkoutForm.reset();

    } catch (error) {
        console.error("Order error:", error);
        alert("Unable to place your order: " + error.message);
    }
});
// CLEAR CART
const clearCartButton = document.getElementById("clear-cart");

clearCartButton.addEventListener("click", function() {
    cart = [];
    displayCart();
});// MENU CATEGORY FILTER

const filterButtons = document.querySelectorAll(".filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        const selectedCategory = button.dataset.category;

        menuCards.forEach(function(card) {

            const cardCategory = card.dataset.category;

            if (selectedCategory === "all" ||
                selectedCategory === cardCategory) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }
        });

        filterButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");
    });
});


// Load menu items from our Express backend
async function loadMenu() {
    const menuContainer = document.getElementById("menu-container");

    try {
        const response = await fetch("/api/menu");

        if (!response.ok) {
            throw new Error("Failed to load menu");
        }

        const menuItems = await response.json();

        menuContainer.innerHTML = "";

        menuItems.forEach((item) => {
            const menuCard = document.createElement("div");
            menuCard.classList.add("menu-card");
           menuCard.dataset.id = item.id;
            menuCard.innerHTML = `
                <div class="food-image">
                    <img src="${item.image_url}" alt="${item.name}">
                </div>

                <h3>${item.name}</h3>
                <p>${item.description || ""}</p>
                <span>₦${Number(item.price).toLocaleString("en-NG")}</span>

                <button class="add-to-cart"
                    data-name="${item.name}"
                    data-price="${item.price}">
                    Add to Cart
                </button>
            `;

            menuContainer.appendChild(menuCard);
        });

    } catch (error) {
        console.error("Menu loading error:", error);
        menuContainer.innerHTML = "<p>Unable to load menu. Please try again.</p>";
    }
}

loadMenu();

