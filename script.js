// =========================
// MOBILE MENU
// =========================

const menuBtn =
    document.getElementById("menuBtn");

const navLinks =
    document.getElementById("navLinks");


menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("show");

});


// Close menu after clicking a link

const navigationLinks =
    document.querySelectorAll(
        ".nav-links a"
    );


navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

    });

});


// =========================
// PRODUCT FILTER
// =========================

const filterButtons =
    document.querySelectorAll(
        ".filter-btn"
    );

const productCards =
    document.querySelectorAll(
        ".product-card"
    );


filterButtons.forEach(function (button) {

    button.addEventListener(
        "click",
        function () {

            filterButtons.forEach(
                function (btn) {

                    btn.classList.remove(
                        "active"
                    );

                }
            );


            button.classList.add(
                "active"
            );


            const selectedCategory =
                button.getAttribute(
                    "data-category"
                );


            productCards.forEach(
                function (card) {

                    const cardCategory =
                        card.getAttribute(
                            "data-category"
                        );


                    if (
                        selectedCategory === "all" ||
                        selectedCategory === cardCategory
                    ) {

                        card.style.display =
                            "block";

                    } else {

                        card.style.display =
                            "none";

                    }

                }
            );

        }
    );

});


// =========================
// PRODUCT POPUP
// =========================

const viewButtons =
    document.querySelectorAll(
        ".view-btn"
    );

const modal =
    document.getElementById(
        "productModal"
    );

const modalTitle =
    document.getElementById(
        "modalTitle"
    );

const closeModal =
    document.getElementById(
        "closeModal"
    );


viewButtons.forEach(function (button) {

    button.addEventListener(
        "click",
        function () {

            const productName =
                button.getAttribute(
                    "data-product"
                );


            modalTitle.textContent =
                productName;


            modal.classList.add(
                "show"
            );

        }
    );

});


// Close popup

closeModal.addEventListener(
    "click",
    function () {

        modal.classList.remove(
            "show"
        );

    }
);


// Close popup outside

modal.addEventListener(
    "click",
    function (event) {

        if (event.target === modal) {

            modal.classList.remove(
                "show"
            );

        }

    }
);


// Close with Escape

document.addEventListener(
    "keydown",
    function (event) {

        if (event.key === "Escape") {

            modal.classList.remove(
                "show"
            );

        }

    }
);

function sendEnquiry() {
    const name = document.getElementById("customerName").value;
    const phone = document.getElementById("customerPhone").value;
    const product = document.getElementById("productEnquiry").value;
    const message = document.getElementById("enquiryMessage").value;
    const text = "Hello Thakre Vastralay & Krishi Seva Kendra\n\n" +
        "Name :" + name + "\n" +
        "Mobile : " + phone + "\n" +
        "Product :" + product + "\n" +
        "Enquiry :" + message;
    
    window.open("https://wa.me/917987614505?text=" + encodeURIComponent(text),"_blank");
    
}

