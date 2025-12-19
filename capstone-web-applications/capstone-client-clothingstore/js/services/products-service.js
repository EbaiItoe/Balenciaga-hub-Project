let productService;

class ProductService {

    filter = {
        cat: undefined,
        minPrice: undefined,
        maxPrice: undefined,
        subCategory: undefined,

        queryString: () => {
            const params = [];

            if (this.filter.cat) params.push(`cat=${this.filter.cat}`);
            if (this.filter.minPrice !== undefined) params.push(`minPrice=${this.filter.minPrice}`);
            if (this.filter.maxPrice !== undefined) params.push(`maxPrice=${this.filter.maxPrice}`);
            if (this.filter.subCategory) params.push(`subCategory=${this.filter.subCategory}`);

            return params.length ? `?${params.join("&")}` : "";
        }
    };

    addCategoryFilter(cat) {
        this.filter.cat = cat == 0 ? undefined : cat;
    }

    addMinPriceFilter(price) {
        this.filter.minPrice = price && price != 0 ? price : undefined;
    }

    addMaxPriceFilter(price) {
        this.filter.maxPrice = price && price != 900 ? price : undefined;
    }

    addSubcategoryFilter(sub) {
        this.filter.subCategory = sub || undefined;
    }

    search() {
        const url = `${config.baseUrl}/products${this.filter.queryString()}`;

        axios.get(url)
            .then(response => {

                // 🔥 CLEAR CONTENT (NO DUPLICATES)
                const content = document.getElementById("content");
                if (content) content.innerHTML = "";

                const data = {
                    products: response.data
                };

                // 🔥 FORCE SAFE IMAGE VALUE
                data.products.forEach(p => {
                    if (!p.imageUrl || p.imageUrl.trim() === "") {
                        p.imageUrl = "no-image.jpg";
                    }
                });

                templateBuilder.build(
                    "product",
                    data,
                    "content",
                    () => this.toggleAddButtons()
                );
            })
            .catch(() => {
                templateBuilder.append(
                    "error",
                    { error: "Searching products failed." },
                    "errors"
                );
            });
    }

    toggleAddButtons() {
        document.querySelectorAll(".add-button").forEach(btn => {
            userService.isLoggedIn()
                ? btn.classList.remove("invisible")
                : btn.classList.add("invisible");
        });
    }
}

document.addEventListener("DOMContentLoaded", () => {
    productService = new ProductService();
});
