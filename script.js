let cart = 0;

function addToCart(){

cart++;

document.getElementById("cart-count").innerText = cart;

alert("Product added to cart!");

}


function validateForm(){

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;

if(name=="" || email==""){

alert("Please fill all fields");
return false;

}

alert("Message sent successfully!");
return true;

}