
//========================================
// BLOOMIFY APP
//========================================

// ---------- Flower Matchmaker ----------

const matchButton = document.getElementById("matchFlowerBtn");

if (matchButton) {

    matchButton.addEventListener("click", function () {

        const place = document.getElementById("flowerPlace").value;
        const care = document.getElementById("flowerCare").value;
        const fragrance = document.getElementById("flowerFragrance").value;
        const result = document.getElementById("flowerResult");

        if (place === "" || care === "" || fragrance === "") {

            result.innerHTML = `
                <div class="alert alert-warning text-center">
                    Please answer all questions first.
                </div>
            `;
            return;
        }

        let flowerName = "";
        let flowerImage = "";
        let flowerText = "";

        if (place === "Indoor" && care === "Easy" && fragrance === "Yes") {

            flowerName = "Orchid";
            flowerImage = "https://images.unsplash.com/photo-1525310072745-f49212b5ac6d?auto=format&fit=crop&w=800&q=80";
            flowerText = "Elegant indoor flower with a beautiful fragrance.";

        }

        else if (place === "Outdoor" && care === "Easy") {

            flowerName = "Sunflower";
            flowerImage = "https://images.unsplash.com/photo-1468327768560-75b778cbb551?auto=format&fit=crop&w=800&q=80";
            flowerText = "Perfect for gardens and loves full sunlight.";

        }

        else if (care === "High") {

            flowerName = "Rose";
            flowerImage = "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=800&q=80";
            flowerText = "Classic flower that needs regular care.";

        }

        else if (fragrance === "No") {

            flowerName = "Tulip";
            flowerImage = "https://images.unsplash.com/photo-1526047932273-341f2a7631f9?auto=format&fit=crop&w=800&q=80";
            flowerText = "Simple, colorful and easy to maintain.";

        }

        else {

            flowerName = "Lavender";
            flowerImage = "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80";
            flowerText = "Beautiful purple flower with relaxing fragrance.";

        }

        result.innerHTML = `

        <div class="result-card">

            <img src="${flowerImage}" class="img-fluid">

            <div class="card-body text-center">

                <h3>${flowerName}</h3>

                <p>${flowerText}</p>

                <a href="products.html" class="btn btn-main">

                    Explore Collection

                </a>

            </div>

        </div>

        `;

    });

}


//========================================
// NEWSLETTER
//========================================

const newsletter = document.getElementById("newsletterForm");

if (newsletter) {

    newsletter.addEventListener("submit", function (e) {

        e.preventDefault();

        const email = document.getElementById("newsletterEmail").value;

        const message = document.getElementById("newsletterMessage");

        if (email === "") {

            message.style.color = "yellow";

            message.innerHTML = "Please enter your email.";

        }

        else {

            message.style.color = "white";

            message.innerHTML = "🌸 Thanks for subscribing!";

            newsletter.reset();

        }

    });

}



//========================================
// SCROLL TO TOP
//========================================

const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        scrollBtn.style.display = "block";

    } else {

        scrollBtn.style.display = "none";

    }

});

scrollBtn.onclick = function () {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

};



//========================================
// COUNTER
//========================================

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const update = () => {

        const target = +counter.getAttribute("data-target");

        const count = +counter.innerText.replace("+", "");

        const speed = 80;

        const increment = target / speed;

        if (count < target) {

            counter.innerText = Math.ceil(count + increment);

            setTimeout(update, 20);

        }

        else {

            counter.innerText = target + "+";

        }

    };

    update();

});



//========================================
// NAVBAR SHADOW
//========================================

window.addEventListener("scroll", function () {

    const nav = document.querySelector(".custom-navbar");

    if (window.scrollY > 50) {

        nav.style.boxShadow = "0 8px 20px rgba(0,0,0,.12)";

    }

    else {

        nav.style.boxShadow = "none";

    }

});



//========================================
// ACTIVE MENU
//========================================

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", function () {

        navLinks.forEach(item => item.classList.remove("active"));

        this.classList.add("active");

    });

});