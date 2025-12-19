let checkoutService;

class CheckoutService
{
    checkout()
    {
        const url = `${config.baseUrl}/orders`;
        const headers = userService.getHeaders();

        axios.post(url, {}, { headers })
            .then(() => {
                cartService.clearCart();
                templateBuilder.append(
                    "message",
                    { message: "Order placed successfully!" },
                    "errors"
                );

                setTimeout(() => {
                    loadHome();
                }, 1500);
            })
            .catch(() => {
                templateBuilder.append(
                    "error",
                    { error: "Checkout failed." },
                    "errors"
                );
            });
    }

    loadCheckout()
    {
        this.checkout();
    }
}

document.addEventListener("DOMContentLoaded", () => {
    checkoutService = new CheckoutService();
});
