// Sticky Header

window.addEventListener("scroll", function () {

    const header = document.getElementById("header");

    header.classList.toggle("sticky", window.scrollY > 50);
});


// Mobile Menu

const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

toggle.addEventListener("click", () => {

    nav.classList.toggle("active");

});
let slides = document.querySelectorAll(".hero-slide");
let index = 0;

function changeSlide() {

    slides[index].classList.remove("active");

    index++;

    if (index >= slides.length) {
        index = 0;
    }

    slides[index].classList.add("active");
}
// ----------------------------------------product page---------------------------------
const thumbs = document.querySelectorAll(".thumb");
const mainImage = document.getElementById("mainProductImage");

/* default set */
mainImage.src = document.querySelector(".thumb.active").src;

thumbs.forEach(img => {

    img.addEventListener("click", () => {

        document.querySelectorAll(".thumb")
            .forEach(t => t.classList.remove("active"));

        img.classList.add("active");

        mainImage.src = img.src;

    });

});
//---------------------------ADD TO card-----------------------
const plusBtns = document.querySelectorAll(".plus");
const minusBtns = document.querySelectorAll(".minus");

plusBtns.forEach(btn=>{
    btn.addEventListener("click", ()=>{

        let qtyEl = btn.parentElement.querySelector(".qty");
        let qty = parseInt(qtyEl.innerText);

        qtyEl.innerText = qty + 1;
    });
});

minusBtns.forEach(btn=>{
    btn.addEventListener("click", ()=>{

        let qtyEl = btn.parentElement.querySelector(".qty");
        let qty = parseInt(qtyEl.innerText);

        if(qty > 1){
            qtyEl.innerText = qty - 1;
        }
    });
});
//---------------------------------checkout------------------------------------
const payments = document.querySelectorAll(".payment-box");

payments.forEach(box=>{

    box.addEventListener("click", ()=>{

        payments.forEach(b=>b.classList.remove("active"));
        box.classList.add("active");

        box.querySelector("input").checked = true;

    });

});
const form = document.querySelector(".checkout-form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const inputs = form.querySelectorAll("input[required]");
    let valid = true;

    inputs.forEach(input=>{

        if(input.value.trim() === ""){
            valid = false;
            input.style.borderColor = "red";
        }else{
            input.style.borderColor = "#e5e7eb";
        }

    });

    if(valid){

        // SUCCESS REDIRECT
        window.location.href = "success.html";

    }

});
//------------------------------success page----------------------------------------
document.querySelector(".continue-btn")
.addEventListener("click", ()=>{

    window.location.href = "index.html";

});

