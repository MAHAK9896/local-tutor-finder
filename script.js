// ---------- SEARCH FUNCTION ----------
const searchBtn = document.querySelector("button");

if(searchBtn){
searchBtn.addEventListener("click", function(){

    let subject = document.querySelectorAll("input")[0].value.toLowerCase();
    let city = document.querySelectorAll("input")[1].value.toLowerCase();

    if(subject === "" || city === ""){
        alert("Please enter subject and city");
    }else{
        alert("Searching tutor for " + subject + " in " + city);
        window.location.href = "tutors.html";
    }

});
}


// ---------- CONTACT FORM ----------
const sendBtn = document.querySelector(".contact-section button");

if(sendBtn){
sendBtn.addEventListener("click", function(){

    let name = document.querySelector(".contact-section input").value;

    if(name === ""){
        alert("Please enter your name");
    }
    else{
        alert("Your request has been sent successfully!");
    }

});
}


// ---------- LOGIN VALIDATION ----------
const loginBtn = document.querySelector(".login-section button");

if(loginBtn){
loginBtn.addEventListener("click", function(){

    let email = document.querySelector(".login-section input").value;

    if(email === ""){
        alert("Please enter email");
    }
    else{
        alert("Login Successful");
    }

});
}


// ---------- BOOK DEMO BUTTON ----------
const demoBtns = document.querySelectorAll(".profile-card button");

demoBtns.forEach(function(btn){

    btn.addEventListener("click", function(){

        alert("Demo class booked successfully!");

    });

});


// ---------- CARD HOVER EFFECT ----------
const cards = document.querySelectorAll("section div");

cards.forEach(function(card){

    card.addEventListener("mouseenter", function(){
        card.style.transform = "scale(1.05)";
    });

    card.addEventListener("mouseleave", function(){
        card.style.transform = "scale(1)";
    });

});