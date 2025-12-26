// Navbar

var allSections = document.querySelectorAll("section")
var allLinks = document.querySelectorAll("nav a")


window.addEventListener("scroll", function(){
  scrollSpy()
})

scrollSpy()

function scrollSpy(){
  var targetSection;

  for(var i=0; i<allSections.length; i++){
    if(this.scrollY>=allSections[i].offsetTop){
      targetSection = allSections[i].getAttribute("id")
    }
  }
 

for(var j=0; j<allLinks.length; j++){

  if(allLinks[j].getAttribute("href") ===`#${targetSection}`){
    allLinks[j].classList.add("active")
  }
  else{
    allLinks[j].classList.remove("active")
  }
}
}

// Dark and light mode

if(localStorage.getItem("mode")){

  if(localStorage.getItem('mode')=="dark"){
      document.querySelector("html").classList.add("dark")

  }
  else{
          document.querySelector("html").classList.remove("dark")
  }

}
else{
    localStorage.setItem("mode","dark")

}


var themeBtn= document.getElementById("theme-toggle-button")

themeBtn.addEventListener('click',function(){
  document.querySelector("html").classList.toggle("dark")

  if(localStorage.getItem('mode')=="dark"){
    localStorage.setItem("mode","light")
    
  }
  else{
    localStorage.setItem("mode","dark")
  }

})

// Navbar menu Toggle

var mobileMenuBtn = document.getElementById('mobile-menu-btn');
var navLinks = document.querySelector('.nav-links');

mobileMenuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});







// portfolio Section


var AllFilterBtns = document.querySelectorAll("#portfolio-filters button")

for (let i = 0; i < AllFilterBtns.length; i++) {
  AllFilterBtns[i].addEventListener("click",function () {
    
    var portfolioCards = document.querySelectorAll(".portfolio-item")
    var categ = AllFilterBtns[i].getAttribute("data-filter")


    for (let j = 0; j < AllFilterBtns.length; j++) {
      AllFilterBtns[j].classList.remove("active" ,"bg-linear-to-r" ,"from-primary" ,"to-secondary", "text-white");
      
    }



    AllFilterBtns[i].classList.add("active" ,"bg-linear-to-r" ,"from-primary" ,"to-secondary", "text-white");
    
     for (let i = 0; i < portfolioCards.length; i++) {
      // style="transition: opacity 0.3s,; opacity: 1; transform: scale(1); display: block;"
        portfolioCards[i].style.transition="all 0.3s ease 0s, transform 0.3s;";
        portfolioCards[i].style.opacity ="0";
        portfolioCards[i].style.transform="scale(.8)";

        setTimeout(function(){
       portfolioCards[i].style.display="none";

        }
          ,400)

          setTimeout(function(){
       
            if (portfolioCards[i].getAttribute("data-category") == categ || categ == "all") {
              portfolioCards[i].style.display="block";
   
              setTimeout(function(){
              portfolioCards[i].style.transition="all 0.3s ease 0s, transform 0.3s;";
              portfolioCards[i].style.opacity ="1";
              portfolioCards[i].style.transform="scale(1)";
             },100)
            }


          },400)


    }
  })

     
  
}




// Testimonials section


// carasoull

var cardWidth = document.querySelector(".testimonial-card").offsetWidth

var index = 0

var allIndicatorBtns = document.querySelectorAll(".carousel-indicator")

for (let i = 0; i < allIndicatorBtns.length; i++) {
    
  allIndicatorBtns[i].classList.remove("bg-accent") 
      
  allIndicatorBtns[i].classList.add("dark:bg-slate-600")

}

document.getElementById('next-testimonial').addEventListener("click", function(){
 index++
 if (index==4) {
  index=0
 }
  update()
})

document.getElementById('prev-testimonial').addEventListener("click", function(){
 
  index--
 if (index<0) {
  index=3
 }
  update()
})



for (let i = 0; i < allIndicatorBtns.length; i++) {
  allIndicatorBtns[i].addEventListener("click",function () {
    index = i
    

    update()
    
  });
  
}


function update(){

    document.getElementById("testimonials-carousel").style.transform=`translateX(${cardWidth*index}px)`

    for (let i = 0; i < allIndicatorBtns.length; i++) {
    
  allIndicatorBtns[i].classList.remove("bg-accent","active", "scale-125") 
  allIndicatorBtns[i].classList.add("bg-slate-400","dark:bg-slate-600")
}
    allIndicatorBtns[index].classList.add("bg-accent","active", "scale-125")
    allIndicatorBtns[index].classList.remove("bg-slate-400","dark:bg-slate-600")

}

update()

// Scroll to Top Button 

var topButton = document.getElementById("scroll-to-top")

window.addEventListener("scroll", function(){
 showToTopIcon()
})



function showToTopIcon(){
  var topSection;

    if(window.scrollY>=300){
      topSection = topButton.classList.remove("invisible")
    }
    else{
            topSection = topButton.classList.add("invisible")
    }
  
}

topButton.addEventListener("click", function(){
  window.scrollTo({
    top:0,
    behavior:"smooth"
  });
});

// Setting Toggle Button

document.getElementById("settings-toggle").addEventListener("click",
  function(){
    document.getElementById("settings-sidebar").classList.toggle("translate-x-full")
    document.getElementById("settings-toggle").classList.toggle("show")
  }
)

var allFontsBtns = document.querySelectorAll(".myFonts button")


if (localStorage.getItem('font')) {

var localFont = localStorage.getItem("font")

      document.body.classList.remove("font-cairo")
    document.body.classList.remove("font-tajawal")
      document.body.classList.remove("font-alexandria")
  for (let i = 0; i < allFontsBtns.length; i++){



if (allFontsBtns[i].getAttribute('data-font')== localFont) {
  
  allFontsBtns[i].classList.add("active")
}
else{
  allFontsBtns[i].classList.remove("active")
}

    if ("alexandria"==localFont) {
    document.body.classList.add("font-alexandria")
     

  }
  else if("tajawal"==localFont){
    document.body.classList.add("font-tajawal")

  

  }
  else if ("cairo"==localFont) {
  
    document.body.classList.add("font-cairo")



  }
    
  }
  
}

for (let i = 0; i < allFontsBtns.length; i++) {
  allFontsBtns[i].addEventListener("click",function(){

    for (let j = 0; j < allFontsBtns.length; j++) {
    allFontsBtns[j].classList.remove("active");
    
  }
  allFontsBtns[i].classList.add("active")

      localStorage.setItem("font",allFontsBtns[i].getAttribute('data-font'))


      document.body.classList.remove("font-cairo")
    document.body.classList.remove("font-tajawal")
      document.body.classList.remove("font-alexandria")

  if (allFontsBtns[i].getAttribute('data-font')=="alexandria") {
    document.body.classList.add("font-alexandria")


  }
  else if(allFontsBtns[i].getAttribute('data-font')=="tajawal"){
    document.body.classList.add("font-tajawal")

  

  }
  else if (allFontsBtns[i].getAttribute('data-font')=="cairo") {
  
    document.body.classList.add("font-cairo")


  }
  });

  
  
}

// theme color changing

var allThemeBtns = document.querySelectorAll('#theme-colors-grid .themeBtn')

if (localStorage.getItem('theme')) {

var localTheme = localStorage.getItem("theme")

  for (let i = 0; i < allThemeBtns.length; i++){



if (allThemeBtns[i].getAttribute('title')== localTheme) {
  
allThemeBtns[i].classList.add("ring-2","ring-primary","ring-offset-2","dark:ring-offset-slate-900")
}
else{
    allThemeBtns[i].classList.remove("ring-2");
    allThemeBtns[i].classList.remove("ring-primary");
    allThemeBtns[i].classList.remove("ring-offset-2");
    allThemeBtns[i].classList.remove("ring-offset-white");
    allThemeBtns[i].classList.remove("dark:ring-offset-slate-900"); 
}

if (localTheme == "Pink Orange") {
    document.documentElement.style.setProperty("--color-primary", "#ec4899");
    document.documentElement.style.setProperty("--color-secondary", "#f97316");
    document.documentElement.style.setProperty("--color-accent", "#fb923c");
}
  else if(localTheme =="Purple Blue"){
 
document.documentElement.style.setProperty("--color-primary", "#6366f1");
    document.documentElement.style.setProperty("--color-secondary", "#8b5cf6");
    document.documentElement.style.setProperty("--color-accent", "#a855f7");

  }
    else if(localTheme =="Green Emerald"){
 
    document.documentElement.style.setProperty("--color-primary", "#10b981");
    document.documentElement.style.setProperty("--color-secondary", "#059669");
    document.documentElement.style.setProperty("--color-accent", "#34d399");

  }
  else if(localTheme =="Blue Cyan"){
 
    document.documentElement.style.setProperty("--color-primary", "#3b82f6");
    document.documentElement.style.setProperty("--color-secondary", "#06b6d4");
    document.documentElement.style.setProperty("--color-accent", "#22d3ee");

  }

    else if(localTheme =="Red Rose"){
 
    document.documentElement.style.setProperty("--color-primary", "#ef4444");
    document.documentElement.style.setProperty("--color-secondary", "#f43f5e");
    document.documentElement.style.setProperty("--color-accent", "#fb7185");

  }
    else if(localTheme =="Amber Orange"){
 
    document.documentElement.style.setProperty("--color-primary", "#f59e0b");
    document.documentElement.style.setProperty("--color-secondary", "#ea580c");
    document.documentElement.style.setProperty("--color-accent", "#fbbf24");

  }
    
  }
  
}

for (let i = 0; i < allThemeBtns.length; i++) {
  allThemeBtns[i].addEventListener("click",function(){

    for (let j = 0; j < allThemeBtns.length; j++) {
    allThemeBtns[j].classList.remove("ring-2");
    allThemeBtns[j].classList.remove("ring-primary");
    allThemeBtns[j].classList.remove("ring-offset-2");
    allThemeBtns[j].classList.remove("ring-offset-white");
    allThemeBtns[j].classList.remove("dark:ring-offset-slate-900");   
  }
  allThemeBtns[i].classList.add("ring-2","ring-primary","ring-offset-2","dark:ring-offset-slate-900")

  localStorage.setItem("theme",allThemeBtns[i].getAttribute('title'))



if (allThemeBtns[i].getAttribute('title') == "Pink Orange") {
    document.documentElement.style.setProperty("--color-primary", "#ec4899");
    document.documentElement.style.setProperty("--color-secondary", "#f97316");
    document.documentElement.style.setProperty("--color-accent", "#fb923c");
}
  else if(allThemeBtns[i].getAttribute('title')=="Purple Blue"){
 
document.documentElement.style.setProperty("--color-primary", "#6366f1");
    document.documentElement.style.setProperty("--color-secondary", "#8b5cf6");
    document.documentElement.style.setProperty("--color-accent", "#a855f7");

  }
    else if(allThemeBtns[i].getAttribute('title')=="Green Emerald"){
 
    document.documentElement.style.setProperty("--color-primary", "#10b981");
    document.documentElement.style.setProperty("--color-secondary", "#059669");
    document.documentElement.style.setProperty("--color-accent", "#34d399");

  }
      else if(allThemeBtns[i].getAttribute('title')=="Blue Cyan"){
 
    document.documentElement.style.setProperty("--color-primary", "#3b82f6");
    document.documentElement.style.setProperty("--color-secondary", "#06b6d4");
    document.documentElement.style.setProperty("--color-accent", "#22d3ee");

  }

    else if(allThemeBtns[i].getAttribute('title')=="Red Rose"){
 
    document.documentElement.style.setProperty("--color-primary", "#ef4444");
    document.documentElement.style.setProperty("--color-secondary", "#f43f5e");
    document.documentElement.style.setProperty("--color-accent", "#fb7185");

  }
      else if(allThemeBtns[i].getAttribute('title')=="Amber Orange"){
 
    document.documentElement.style.setProperty("--color-primary", "#f59e0b");
    document.documentElement.style.setProperty("--color-secondary", "#ea580c");
    document.documentElement.style.setProperty("--color-accent", "#fbbf24");

  }

  });

  
  
}


// const themeBtn = document.getElementById("theme-toggle-button");

// themeBtn.addEventListener("click", () => {
//   document.documentElement.classList.toggle("dark");
// });



