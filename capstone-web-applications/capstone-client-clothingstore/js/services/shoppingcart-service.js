let cartService;

class ShoppingCartService {

    cart = {
        items: [],
        total: 0
    };

    addToCart(productId)
    {
        const url = `${config.baseUrl}/cart/products/${productId}`;

        axios.post(url)
            .then(response => {
                this.setCart(response.data);
                this.updateCartDisplay();
            })
            .catch(() => {
                templateBuilder.append(
                    "error",
                    { error: "Add to cart failed." },
                    "errors"
                );
            });
    }

    setCart(data)
    {
        this.cart.items = [];
        this.cart.total = data.total || 0;

        if (data.items) {
            for (const value of Object.values(data.items)) {
                this.cart.items.push(value);
            }
        }

        const totalSpan = document.getElementById("cart-total");
        if (totalSpan) {
            totalSpan.innerText = this.cart.total.toFixed(2);
        }
    }

    loadCart()
    {
        const url = `${config.baseUrl}/cart`;

        axios.get(url)
            .then(response => {
                this.setCart(response.data);
                this.updateCartDisplay();
            })
            .catch(() => {
                templateBuilder.append(
                    "error",
                    { error: "Load cart failed." },
                    "errors"
                );
            });
    }

    loadCartPage()
    {
        const main = document.getElementById("main");
        main.innerHTML = "";

        const filterDiv = document.createElement("div");
        filterDiv.className = "filter-box";
        main.appendChild(filterDiv);

        const contentDiv = document.createElement("div");
        contentDiv.id = "content";
        contentDiv.className = "content-form";

        const cartHeader = document.createElement("div");
        cartHeader.className = "cart-header";

        const h1 = document.createElement("h1");
        h1.innerText = "Cart";
        cartHeader.appendChild(h1);

        const clearBtn = document.createElement("button");
        clearBtn.className = "btn btn-danger";
        clearBtn.innerText = "Clear";
        clearBtn.onclick = () => this.clearCart();
        cartHeader.appendChild(clearBtn);

        contentDiv.appendChild(cartHeader);

        const itemList = document.createElement("div");
        itemList.id = "cart-item-list";
        contentDiv.appendChild(itemList);

        main.appendChild(contentDiv);

        // ✅ FIXED forEach
        this.cart.items.forEach(item => {
            this.buildItem(item, itemList);
        });

        // ✅ Cart footer (Checkout)
        const footer = document.createElement("div");
        footer.className = "cart-footer";

        const total = document.createElement("h3");
        total.innerHTML = `Total: $<span id="cart-total">${this.cart.total.toFixed(2)}</span>`;
        footer.appendChild(total);

        const checkoutBtn = document.createElement("button");
        checkoutBtn.className = "btn btn-primary";
        checkoutBtn.innerText = "Checkout";
        checkoutBtn.onclick = () => checkout();

        footer.appendChild(checkoutBtn);
        contentDiv.appendChild(footer);
    }

    buildItem(item, parent)
    {
        const wrapper = document.createElement("div");
        wrapper.classList.add("cart-item");

        const title = document.createElement("h4");
        title.innerText = item.product.name;
        wrapper.appendChild(title);

        const price = document.createElement("div");
        price.innerText = `Price: $${item.product.price}`;
        wrapper.appendChild(price);

        const qty = document.createElement("div");
        qty.innerText = `Quantity: ${item.quantity}`;
        wrapper.appendChild(qty);

        const lineTotal = document.createElement("div");
        lineTotal.innerText = `Line Total: $${item.lineTotal}`;
        wrapper.appendChild(lineTotal);

        parent.appendChild(wrapper);
    }

    clearCart()
    {
        const url = `${config.baseUrl}/cart`;

        axios.delete(url)
            .then(response => {
                this.setCart(response.data);
                this.updateCartDisplay();
                this.loadCartPage();
            })
            .catch(() => {
                templateBuilder.append(
                    "error",
                    { error: "Clear cart failed." },
                    "errors"
                );
            });
    }

    updateCartDisplay()
    {
        const cartControl = document.getElementById("cart-items");
        if (cartControl) {
            cartControl.innerText = this.cart.items.length;
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    cartService = new ShoppingCartService();

    if (userService.isLoggedIn()) {
        cartService.loadCart();
    }
});

function checkout()
{
    const url = `${config.baseUrl}/orders`;
    const headers = userService.getHeaders();

    axios.post(url, {}, { headers })
        .then(() => {
            alert("Order placed successfully!");
            cartService.loadCart();
            cartService.loadCartPage();
        })
        .catch(err => {
            console.error(err);
            templateBuilder.append(
                "error",
                { error: "Checkout failed." },
                "errors"
            );
        });
}
