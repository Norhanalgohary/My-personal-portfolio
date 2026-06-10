var button = document.getElementById("topButton");
var footer = document.getElementById("footer");
var gearButton = document.getElementById("settings-toggle");
var sideBar = document.getElementById("settings-sidebar");
var body = document.querySelector(".body");
var themeButton = document.getElementById("theme-toggle-button");
var html = document.querySelector("html");
var hero = document.getElementById("hero-section")
var nona = document.querySelector(".nona")
var allbtn = document.getElementById("allbtn")
var han = document.querySelector(".han")
var webbtn = document.getElementById("webbtn")
var port = document.getElementById("portfolio-grid")
var closebtn = document.getElementById("close-settings")
var alexbtn = document.getElementById("alexbtn")
var defultbtn = document.getElementById("defultbtn")
var cairobtn = document.getElementById("cairobtn")
var alexchk = document.getElementById("alexchk")
var defchk = document.getElementById("defchk")
var cairochk = document.getElementById("cairochk")
var resetbtn = document.getElementById("reset-settings")
var spans = document.querySelectorAll("span")
var colorPurple = document.getElementById("colorPurple")
var colorTropical = document.getElementById("colorTropical")
var colorGreen = document.getElementById("colorGreen")
var colorBlue = document.getElementById("colorBlue")
var colorRed = document.getElementById("colorRed")
var colorOrange = document.getElementById("colorOrange")
var nextbtn = document.getElementById("next-testimonial")
var prevbtn = document.getElementById("prev-testimonial")
var cards = Array.from(document.querySelectorAll(".testimonial-card"))
var carousel = document.getElementById("testimonials-carousel")
var index = 0;
var maxIndex = cards.length - 3;
var indicator = Array.from(document.querySelectorAll(".carousel-indicator"))
var indicator1 = document.querySelector(".ind1")
var indicator2 = document.querySelector(".ind2")
var indicator3 = document.querySelector(".ind3")
var indicator4 = document.querySelector(".ind4")
var mainnav = document.querySelector(".mainsec")
var herosec = document.getElementById("hero-section")
var aboutsec = document.getElementById("about")
var abtnav = document.querySelector(".abt")
var portfnav = document.querySelector(".portf")
var portsec = document.getElementById("portfolio")
var expnav = document.querySelector(".exp")
var expsec = document.getElementById("experience")
var testnav = document.querySelector(".test")
var testsec = document.getElementById("testimonials")
var contnav = document.querySelector(".cont")
var contsec = document.getElementById("contact")
var itemweb = document.querySelector(".web")
var btns = document.querySelectorAll(".portfolio-filter")
var cards = document.querySelectorAll(".portfolio-item")

// for navbar links
const options = {
    threshold: 0.5
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {

        if (entry.target === herosec) {
            mainnav.classList.toggle("text-xl", entry.isIntersecting);
            mainnav.classList.toggle("text-lg", !entry.isIntersecting);
            mainnav.classList.toggle("active", entry.isIntersecting);
        }
        if (entry.target === aboutsec) {
            abtnav.classList.toggle("text-xl", entry.isIntersecting);
            abtnav.classList.toggle("text-lg", !entry.isIntersecting);
            abtnav.classList.toggle("active", entry.isIntersecting);

        }
        if (entry.target === portsec) {
            portfnav.classList.toggle("text-xl", entry.isIntersecting);
            portfnav.classList.toggle("text-lg", !entry.isIntersecting);
            portfnav.classList.toggle("active", entry.isIntersecting);
        }
        if (entry.target === expsec) {
            expnav.classList.toggle("text-xl", entry.isIntersecting);
            expnav.classList.toggle("text-lg", !entry.isIntersecting);
            expnav.classList.toggle("active", entry.isIntersecting);
        }
        if (entry.target === testsec) {
            testnav.classList.toggle("text-xl", entry.isIntersecting);
            testnav.classList.toggle("text-lg", !entry.isIntersecting);
            testnav.classList.toggle("active", entry.isIntersecting);
        }
        if (entry.target === contsec) {
            contnav.classList.toggle("text-xl", entry.isIntersecting);
            contnav.classList.toggle("text-lg", !entry.isIntersecting);
            contnav.classList.toggle("active", entry.isIntersecting);
        }
        if (entry.target === footer) {
            button.style.display = entry.isIntersecting ? "block" : "none";
        }

    });

});
observer.observe(herosec);
observer.observe(aboutsec);
observer.observe(portsec);
observer.observe(expsec);
observer.observe(testsec);
observer.observe(contsec);
observer.observe(footer);


// for the theme color
colorPurple.addEventListener("click", function () {
    document.documentElement.style.setProperty(
        "--color-primary",
        "#6366f1"
    );
    document.documentElement.style.setProperty(
        "--color-secondary",
        "#8b5cf6"
    );
    document.documentElement.style.setProperty(
        "--color-accent",
        "#a855f7"
    );
})

colorTropical.addEventListener("click", function () {
    document.documentElement.style.setProperty(
        "--color-primary",
        "#ec4899"
    );
    document.documentElement.style.setProperty(
        "--color-secondary",
        "#f97316"
    );
    document.documentElement.style.setProperty(
        "--color-accent",
        "#fb923c"
    );
})

colorGreen.addEventListener("click", function () {
    document.documentElement.style.setProperty(
        "--color-primary",
        "#10b981"
    );
    document.documentElement.style.setProperty(
        "--color-secondary",
        "#059669"
    );
    document.documentElement.style.setProperty(
        "--color-accent",
        "#34d399"
    );
})

colorBlue.addEventListener("click", function () {
    document.documentElement.style.setProperty(
        "--color-primary",
        "#3b82f6"
    );
    document.documentElement.style.setProperty(
        "--color-secondary",
        "#06b6d4"
    );
    document.documentElement.style.setProperty(
        "--color-accent",
        "#22d3ee"
    );
})

colorRed.addEventListener("click", function () {
    document.documentElement.style.setProperty(
        "--color-primary",
        "#ef4444"
    );
    document.documentElement.style.setProperty(
        "--color-secondary",
        "#f43f5e"
    );
    document.documentElement.style.setProperty(
        "--color-accent",
        "#fb7185"
    );
})

colorOrange.addEventListener("click", function () {
    document.documentElement.style.setProperty(
        "--color-primary",
        "#f59e0b"
    );
    document.documentElement.style.setProperty(
        "--color-secondary",
        "#ea580c"
    );
    document.documentElement.style.setProperty(
        "--color-accent",
        "#fbbf24"
    );
})


// for sidebar and theme
gearButton.addEventListener('click', function (e) {
    e.stopPropagation();
    if (sideBar.classList.contains("translate-x-full")) {
        sideBar.classList.remove("translate-x-full")
        gearButton.style.transform = "translateX(-320px)"
    }
    else {
        sideBar.classList.add("translate-x-full")
        gearButton.style.transform = "translateX(0px)"
    }
    console.log("hiiiiiiiiiiiiiiii");

})

closebtn.addEventListener("click", function () {
    sideBar.classList.add("translate-x-full")
    gearButton.style.transform = "translateX(0px)"

})

sideBar.addEventListener("click", function (e) {
    e.stopPropagation();
});

body.addEventListener("click", function () {
    sideBar.classList.add("translate-x-full")
    gearButton.style.transform = "translateX(0px)"

});

alexbtn.addEventListener("click", function () {
    alexchk.classList.replace("opacity-0", "opacity-100")
    alexchk.ariaHidden = "false"

    if (body.classList.contains("font-tajawal")) {
        body.classList.replace("font-tajawal", "font-alexandria")
        defchk.classList.replace("opacity-100", "opacity-0")
        defchk.ariaHidden = "true"

    }
    else if (body.classList.contains("font-cairo")) {
        body.classList.replace("font-cairo", "font-alexandria")
        cairochk.classList.replace("opacity-100", "opacity-0")
        cairochk.ariaHidden = "true"
    }

})

defultbtn.addEventListener("click", function () {


    defchk.classList.replace("opacity-0", "opacity-100")
    defchk.ariaHidden = "false"


    if (body.classList.contains("font-alexandria")) {
        body.classList.replace("font-alexandria", "font-tajawal")
        alexchk.classList.replace("opacity-100", "opacity-0")
        alexchk.ariaHidden = "true"
    }
    else if (body.classList.contains("font-cairo")) {
        body.classList.replace("font-cairo", "font-tajawal")
        cairochk.classList.replace("opacity-100", "opacity-0")
        cairochk.ariaHidden = "true"
    }
})

cairobtn.addEventListener("click", function () {

    cairochk.classList.replace("opacity-0", "opacity-100")
    cairochk.ariaHidden = "false"


    if (body.classList.contains("font-alexandria")) {
        body.classList.replace("font-alexandria", "font-cairo")
        alexchk.classList.replace("opacity-100", "opacity-0")
        alexchk.ariaHidden = "true"
    }
    else if (body.classList.contains("font-tajawal")) {
        body.classList.replace("font-tajawal", "font-cairo")
        defchk.classList.replace("opacity-100", "opacity-0")
        defchk.ariaHidden = "true"
    }

})

resetbtn.addEventListener("click", function () {
    defchk.classList.replace("opacity-0", "opacity-100")
    defchk.ariaHidden = "false"


    if (body.classList.contains("font-alexandria")) {
        body.classList.replace("font-alexandria", "font-tajawal")
        alexchk.classList.replace("opacity-100", "opacity-0")
        alexchk.ariaHidden = "true"
    }
    else if (body.classList.contains("font-cairo")) {
        body.classList.replace("font-cairo", "font-tajawal")
        cairochk.classList.replace("opacity-100", "opacity-0")
        cairochk.ariaHidden = "true"
    }
    document.documentElement.style.setProperty(
        "--color-primary",
        "#6366f1"
    );
    document.documentElement.style.setProperty(
        "--color-secondary",
        "#8b5cf6"
    );
    document.documentElement.style.setProperty(
        "--color-accent",
        "#a855f7"
    );
})



// for dark and light mode
themeButton.addEventListener('click', function () {
    if (html.classList.contains("dark")) {
        html.classList.replace("dark", "light")
    }
    else { html.classList.replace("light", "dark") }
    console.log("hiiiiiiiiiiiiiiii");
})




// for the carousel
nextbtn.addEventListener("click", function () {
    console.log(indicator)
    if (index < maxIndex) {
        index++;
    } else {
        index = 0;
    }
    carousel.style.transform = `translateX(${index * 33.33}%)`;
    for (var i = 0; i < indicator.length; i++) {

        indicator[i].style.backgroundImage = ""
    }
    indicator[index].style.backgroundImage = "linear-gradient(var(--color-primary), var(--color-secondary), var(--color-accent))";


});

indicator1.addEventListener("click", function () {
    carousel.style.transform = `translateX(${(0) * 33.33}%`;
    for (var i = 0; i < indicator.length; i++) {

        indicator[i].style.backgroundImage = ""
    }
    //   indicator[0].style.backgroundImage="red"
    indicator[0].style.backgroundImage = "linear-gradient(var(--color-primary), var(--color-secondary), var(--color-accent))"


});

indicator2.addEventListener("click", function () {
    carousel.style.transform = `translateX(${(1) * 33.33}%`;
    for (var i = 0; i < indicator.length; i++) {

        indicator[i].style.backgroundImage = ""
    }

    indicator[1].style.backgroundImage = "linear-gradient(var(--color-primary), var(--color-secondary), var(--color-accent))"
});

indicator3.addEventListener("click", function () {
    carousel.style.transform = `translateX(${(2) * 33.33}%`;
    for (var i = 0; i < indicator.length; i++) {

        indicator[i].style.backgroundImage = ""
    }
    indicator[2].style.backgroundImage = "linear-gradient(var(--color-primary), var(--color-secondary), var(--color-accent))"
});

indicator4.addEventListener("click", function () {
    carousel.style.transform = `translateX(${(3) * 33.33}%`;
    for (var i = 0; i < indicator.length; i++) {

        indicator[i].style.backgroundImage = ""
    }
    indicator[3].style.backgroundImage = "linear-gradient(var(--color-primary), var(--color-secondary), var(--color-accent))"
});

prevbtn.addEventListener("click", function () {
    if (index > 0) {
        index--;
    } else {
        index = 3;
    }
    carousel.style.transform = `translateX(${index * 33.33}%)`;
    for (var i = 0; i < indicator.length; i++) {

        indicator[i].style.backgroundImage = ""
    }
    indicator[index].style.backgroundImage = "linear-gradient(var(--color-primary), var(--color-secondary), var(--color-accent))";
});


// for nav and tabs
for (var i = 0; i < btns.length; i++) {
     btns[i].classList.remove("active")
    btns[i].addEventListener("click", function () {
        var btncat = this.dataset.filter;
        this.classList.add("active");
        for (var j = 0; j < cards.length; j++) {

            var cardCat = cards[j].dataset.category;

            if (btncat === "all" || btncat === cardCat) {
                cards[j].style.display = "block";
            } else {
                cards[j].style.display = "none";
            }

        }
    })
}




