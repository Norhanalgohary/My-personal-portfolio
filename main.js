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





new IntersectionObserver(([entry]) => {
  button.style.display = entry.isIntersecting ? "block" : "none";
}).observe(footer);


const options = { root: null, threshold: 0}


const observer = new IntersectionObserver((entries) => { entries.forEach(entry => { if (entry.isIntersecting) { button.style.display = 'block';  } else { button.style.display = 'none';  } }); }, options);
observer.observe(footer);








gearButton.addEventListener('click' , function(){
  
     if( sideBar.classList.contains("translate-x-full")){
     sideBar.classList.remove("translate-x-full")
    gearButton.style.transform = "translateX(-320px)"}
     else{ sideBar.classList.add("translate-x-full")
        gearButton.style.transform = "translateX(0px)"
     }
    //   gearButton.style.transform = "translateX(-320px)";
    console.log("hiiiiiiiiiiiiiiii");
    
})


themeButton.addEventListener('click' , function(){
    if( html.classList.contains("dark")){
     html.classList.replace("dark" , "light")}
     else{ html.classList.replace("light" , "dark")}
    console.log("hiiiiiiiiiiiiiiii");
    
})

han.addEventListener('click' , function(){
    console.log("hiiiiiiiiiiiiii")
    allbtn.classList.remove("active")
    allbtn.ariaPressed="false"
    webbtn.classList.add("active")
    han.classList.add("active")
    han.ariaPressed="true"
    // port.classList.add("hidden")
    const tabId = han.dataset.tab;
        document.getElementById(tabId).classList.add("active");
    
})

