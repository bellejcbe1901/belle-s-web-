console.log("belle.os loading...")
const clock = document.getElementById("clock")
function updateClock() {clock.textContent = new Date().toLocaleTimeString()}
updateClock();
setInterval(updateClock,1000)

const aboutWindow = document.getElementById("about-me")
const aboutClose = document.getElementById("close-aboutme")
aboutClose.addEventListener("click",function() {
    aboutWindow.classList.add("hidden");
});

const contactWindow = document.getElementById("contact")
const contactClose = document.getElementById("close-contact")
contactClose.addEventListener("click",function(){
    contactWindow.classList.add("hidden")
});

const aboutIcon = document.getElementById("icon-aboutme")
aboutIcon.addEventListener("click", function (){
    aboutWindow.classList.remove("hidden")
});

const contactsIcon = document.getElementById("icon-contacts")
contactsIcon.addEventListener("click",function(){
    contactWindow.classList.remove("hidden")
});

let topZ = 1;
aboutWindow.addEventListener("pointerdown", function(){
    topZ++
    aboutWindow.style.zIndex = topZ;
});
contactWindow.addEventListener("pointerdown", function(){
    topZ++
    contactWindow.style.zIndex = topZ
});

const aboutBar = document.getElementById("aboutbar");
let aboutDragging = false;
let aboutOffsetX = 0;
let aboutOffsetY = 0;

aboutBar.addEventListener("pointerdown", function (e){
    aboutDragging = true;
    aboutOffsetX = e.clientX - aboutWindow.offsetLeft;
    aboutOffsetY = e.clientY - aboutWindow.offsetTop;
})

document.addEventListener("pointermove", function (e){
    if(aboutDragging){
        aboutWindow.style.left = (e.clientX - aboutOffsetX) + "px";
        aboutWindow.style.top = (e.clientY - aboutOffsetY) + "px";
    }
});

document.addEventListener("pointerup", function(){
    aboutDragging = false;
});

const contactsBar = document.getElementById("contactsbar");
let contactDragging = false;
let contactOffsetX = 0;
let contactOffsetY = 0;

contactsBar.addEventListener("pointerdown", function(e){
    contactDragging = true;
    contactOffsetX = e.clientX - contactWindow.offsetLeft;
    contactOffsetY = e.clientY - contactWindow.offsetTop;
})

document.addEventListener("pointermove", function (e){
    if(contactDragging){
        contactWindow.style.left = (e.clientX - contactOffsetX) + "px";
        contactWindow.style.top = (e.clientY - contactOffsetY) + "px";
    }
});

document.addEventListener("pointerup", function(){
    contactDragging = false;
});