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
var indicator =Array.from( document.querySelectorAll(".carousel-indicator"))
var indicator2 = document.querySelector(".ind2")
var indicator3 = document.querySelector(".ind3")
var indicator4 = document.querySelector(".ind4")






// for the carousel
nextbtn.addEventListener("click", function () {
    console.log(indicator)
     if (index < maxIndex) {
        index++;
    } else {
        index = 0;
    }
    carousel.style.transform = `translateX(${index * 33.33}%)`;
    for(var i=0 ;i<indicator.length;i++){
        
     indicator[i].style.backgroundColor=""
    }
      indicator[index].style.backgroundColor="red"
   

});
// indicator.addEventListener("click", function () {
//     if (index < maxIndex) {
//         index++;
//     } else {
//         index = 0;
//     }
//     carousel.style.transform = `translateX(${index * 33.33}%)`;

// });
// indicator2.addEventListener("click", function () {
//     if (index < maxIndex) {
//         index++;
//         carousel.style.transform = `translateX(33.33%)`;
//     } else {
//         index = 0;
//     }
    

// });
// indicator3.addEventListener("click", function () {
//     if (index < maxIndex) {
//         index++;
//         carousel.style.transform = `translateX(${index * 33.33}%)`;
//     } else {
//         index = 0;
//     }
//      carousel.style.transform = `translateX(33.33%)`;

// });
// indicator4.addEventListener("click", function () {
//     if (index < maxIndex) {
//         index++;
//         carousel.style.transform = `translateX(${index * 33.33}%)`;
//     } else {
//         index = 0;
//     }
    
//  carousel.style.transform = `translateX(33.33%)`;
// });

prevbtn.addEventListener("click", function () {
    if (index > 0) {
        index--;
    } else {
        index = 3;
    }
    carousel.style.transform = `translateX(${index * 33.33}%)`;
     for(var i=0 ;i<indicator.length;i++){
        
     indicator[i].style.backgroundColor=""
    }
      indicator[index].style.backgroundColor="red"
});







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


// for to the top button
new IntersectionObserver(([entry]) => {
    button.style.display = entry.isIntersecting ? "block" : "none";
}).observe(footer);

const options = { root: null, threshold: 0 }

const observer = new IntersectionObserver((entries) => { entries.forEach(entry => { if (entry.isIntersecting) { button.style.display = 'block'; } else { button.style.display = 'none'; } }); }, options);
observer.observe(footer);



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











// han.addEventListener('click', function () {
//     console.log("hiiiiiiiiiiiiii")
//     allbtn.classList.remove("active")
//     allbtn.ariaPressed = "false"
//     webbtn.classList.add("active")
//     han.classList.add("active")
//     han.ariaPressed = "true"
//     // port.classList.add("hidden")
//     const tabId = han.dataset.tab;
//     document.getElementById(tabId).classList.add("active");

// })

