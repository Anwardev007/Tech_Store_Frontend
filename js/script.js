const Base_URL = "http://127.0.0.1:5000/api"

function loadProducts() {
    fetch(`${Base_URL}/products`)
        .then(res => res.json())
        .then(products => {

            let output = "";

            products.forEach((p, index) => {

                //  Stock display logic
                let stockText = "";
                let buttonDisabled = "";

                if (p.quantity === 0) {
                    stockText = `<p class="out-stock">Out of Stock</p>`;
                    buttonDisabled = "disabled";
                } else if (p.quantity <= 5) {
                    stockText = `<p class="low-stock">Only ${p.quantity} left</p>`;
                } else {
                    stockText = `<p class="in-stock">In Stock (${p.quantity})</p>`;
                }

                output += `
                <div class="product-card">

                    <img src="images/${p.image}">

                    <h3>${p.name}</h3>

                    <p class="price">$${p.price}</p>

                    ${stockText}

                    <div class="product-buttons">
                        <button ${buttonDisabled}
                            onclick="addToCart('${p.name}', ${p.price})">
                            ${p.quantity === 0 ? "Unavailable" : "Add to Cart"}
                        </button>

                        <a href="product-details.html?name=${p.name}">
                            Details
                        </a>
                    </div>

                </div>
            `;
            });

            document.getElementById("product-list").innerHTML = output;
        });
}

function addToCart(name, price, quantity) {
    fetch(`${Base_URL}/cart/add`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({ name, price, quantity })
    })
        .then(res => {
            if (res.status === 401) {
                alert("Please login first");
                window.location.href = "login.html";
                throw new Error("Not logged in");
            }
            return res.text();
        })
        .then(data => {
            alert(data);
            loadProducts(); // refresh stock instantly
        });
}

function loadProductDetails() {

    const params = new URLSearchParams(window.location.search);
    const name = params.get("name");

    fetch(`${Base_URL}/products`, {
        credentials: "include"
    })
        .then(res => res.json())
        .then(products => {

            const product = products.find(p => p.name === name);

            if (!product) return;

            //  SET STOCK LIMIT FOR QUANTITY SELECTOR
            maxStock = product.quantity;
            currentQty = 1;
            document.getElementById("qty").innerText = 1;

            //  Update UI
            document.getElementById("product-img").src = "images/" + product.image;
            document.getElementById("product-name").innerText = product.name;
            document.getElementById("product-price").innerText = "$" + product.price;

            document.getElementById("product-desc").innerText =
                "High quality product with excellent performance.";

            // Stock display
            let stockText = "";
            if (product.quantity === 0) {
                stockText = "Out of Stock";
            } else if (product.quantity <= 5) {
                stockText = "Only " + product.quantity + " left";
            } else {
                stockText = "In Stock (" + product.quantity + ")";
            }

            document.getElementById("product-stock").innerText = stockText;

            // ✅ Add to cart button
            const btn = document.getElementById("add-btn");

            if (product.quantity === 0) {
                btn.disabled = true;
                btn.innerText = "Unavailable";
            } else {
                btn.onclick = () => addToCart(product.name, product.price, currentQty);
            }

        });
}

function displayCart() {
    fetch(`${Base_URL}/cart`, {
        credentials: "include"
    })
        .then(res => res.json())
        .then(cart => {

            let output = "";
            let total = 0;

            if (cart.length === 0) {
                output = "<p>Your cart is empty</p>";
            } else {
                cart.forEach(item => {

                    output += `
                    <div class="cart-item">
                        <div>
                            <h4>${item.name}</h4>
                            <p>Qty: ${item.quantity}</p>
                        </div>

                        <div>
                            <p>$${item.price * item.quantity}</p>
                            <button onclick="removeItem('${item.name}')">
                                Remove
                            </button>
                        </div>
                    </div>
                `;

                    total += item.price * item.quantity;
                });
            }

            document.getElementById("cart-items").innerHTML = output;
            document.getElementById("total").innerText = "Total: $" + total;
        });
}

function removeItem(name) {
    fetch(`${Base_URL}/cart/remove`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({ name })
    })
        .then(res => res.text())
        .then(data => {
            alert(data);
            displayCart();
            loadProducts(); // update stock
        });
}


function validateLogin() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    fetch(`${Base_URL}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        credentials: "include",
        body: JSON.stringify({ email, password })
    })
        .then(res => res.json())
        .then(data => {
            alert(data.message);
            if (data.message === "Login successful") {
                window.location.href = "index.html";
            }
        });

    return false;
}

function registerUser() {
    let name = document.getElementById("regName").value;
    let email = document.getElementById("regEmail").value;
    let password = document.getElementById("regPassword").value;

    if (email === "" || password === "" || name === "") {
        alert("All fields required");
        return false;
    }

    fetch(`${Base_URL}/auth/register`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, password })
    })
        .then(res => res.json())
        .then(data => {
            alert(data.message);
            window.location.href = "login.html";
        });

    return false;
}

function logout() {
    fetch(`${Base_URL}/auth/logout`, {
        method: "POST",
        credentials: "include"
    })
        .then(res => res.text())
        .then(data => {
            console.log(data)
            alert(data);
            window.location.href = "login.html";
            checkLoginStatus()
            // window.location.reload();
        });
}

function checkLoginStatus() {
    fetch(`${Base_URL}/auth/check`, {
        credentials: "include"
    })
        .then(res => res.json())
        .then(data => {

            const loginLink = document.getElementById("login-link");
            // const registerLink = document.getElementById("register-link");
            const logoutBtn = document.getElementById("logout-btn");
            const userName = document.getElementById("user-name");

            if (data.loggedIn) {
                console.log("data1", data.loggedIn)
                loginLink.style.display = "none";
                // registerLink.style.display = "none";
                logoutBtn.style.display = "inline-block";
                userName.style.display = "inline-block";
            } else {
                console.log("data2", data.loggedIn)
                loginLink.style.display = "inline-block";
                // registerLink.style.display = "inline-block";
                logoutBtn.style.display = "none";
                userName.style.display = "none";
            }
        });
}

function checkout() {
    fetch(`${Base_URL}/cart/checkout`, {
        method: "POST",
        credentials: "include"
    })
        .then(res => res.text())
        .then(data => {
            alert(data);
            displayCart();
            loadProducts(); // update stock again
        });
}


function validateContact() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("contactEmail").value;
    let message = document.getElementById("message").value;

    if (name === "" || email === "" || message === "") {
        alert("All fields required");
        return false;
    }

    alert("Message Sent Successfully");
    return true;
}

// function seedProducts() {

//     const products = [
//         {
//             name: "Gaming1 Laptop",
//             price: 800,
//             quantity: 10,
//             image: "laptop1.png"
//         },
//         {
//             name: "Smartphone",
//             price: 500,
//             quantity: 15,
//             image: "mobile1.png"
//         },
//         {
//             name: "Wireless Headphones",
//             price: 120,
//             quantity: 20,
//             image: "headphone1.png"
//         },
//         {
//             name: "Ultrabook Laptop",
//             price: 950,
//             quantity: 8,
//             image: "laptop1.png"
//         },
//         {
//             name: "Android Phone",
//             price: 450,
//             quantity: 12,
//             image: "mobile1.png"
//         },
//         {
//             name: "Bluetooth Earbuds",
//             price: 90,
//             quantity: 25,
//             image: "headphone1.png"
//         }
//     ];

//     products.forEach(product => {
//         fetch(`${Base_URL}/products/add`, {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify(product)
//         })
//             .then(res => res.text())
//             .then(data => console.log(data));
//     });

//     alert("Products added successfully!");
//     window.location.href = "products.html";
// }

let currentQty = 1;
let maxStock = 0;

function increaseQty() {
    if (currentQty < maxStock) {
        currentQty++;
        document.getElementById("qty").innerText = currentQty;
    }
}

function decreaseQty() {
    if (currentQty > 1) {
        currentQty--;
        document.getElementById("qty").innerText = currentQty;
    }
}