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

const contactWindow = document.getElementById("find-me-here")
const contactClose = document.getElementById("close-find-me-here")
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