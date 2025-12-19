function showLoginForm()
{
    templateBuilder.build('login-form', {}, 'login');
}

function hideModalForm()
{
    templateBuilder.clear('login');
}

function login()
{
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    userService.login(username, password);
    hideModalForm();
}

function showImageDetailForm(product, imageUrl)
{
    const imageDetail = {
        name: product,
        imageUrl: imageUrl
    };

    templateBuilder.build('image-detail', imageDetail, 'login');
}

function loadHome()
{
    templateBuilder.build('home', {}, 'main');
    productService.search();
    categoryService.getAllCategories(loadCategories);
}

function editProfile()
{
    profileService.loadProfile();
}

function saveProfile()
{
    const profile = {
        firstName: document.getElementById("firstName").value,
        lastName: document.getElementById("lastName").value,
        phone: document.getElementById("phone").value,
        email: document.getElementById("email").value,
        address: document.getElementById("address").value,
        city: document.getElementById("city").value,
        state: document.getElementById("state").value,
        zip: document.getElementById("zip").value
    };

    profileService.updateProfile(profile);
}

function showCart()
{
    cartService.loadCartPage();
}

function clearCart()
{
    cartService.clearCart();
    cartService.loadCartPage();
}

function setCategory(control)
{
    productService.addCategoryFilter(control.value);
    productService.search();
}

function setSubcategory(control)
{
    productService.addSubcategoryFilter(control.value);
    productService.search();
}

function setMinPrice(control)
{
    document.getElementById("min-price-display").innerText = control.value;
    productService.addMinPriceFilter(control.value !== "0" ? control.value : "");
    productService.search();
}

function setMaxPrice(control)
{
    const label = document.getElementById("max-price-display");
    label.innerText = control.value;

    const value = control.value != 900 ? control.value : "";
    productService.addMaxPriceFilter(value);
    productService.search();
}


function closeError(control)
{
    setTimeout(() => control.click(), 3000);
}


function checkout()
{
    checkoutService.loadCheckout();
}


document.addEventListener('DOMContentLoaded', () => {
    loadHome();
});
