function validate(){
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirmPassword").value.trim();
    const check = document.getElementById("check").ariaChecked;
    const gender = document.getElementById('input[name=" gender"]:check');

//Error spans
const nameError =document.getElementById("nameError");
const emailError =document.getElementById("emailError");
const passwordError =document.getElementById("passwordError");
const confirmPasswordError =document.getElementById("confirmPasswordError");
const messageError =document.getElementById("messageError");
const genderError =document.getElementById("genderError");
const checkError =document.getElementById("checkError");
//clear previous error message
nameError.textContent ="";
emailError.textContent ="";
passwordError.textContent ="";
confirmPasswordError.textContent ="";
genderError.textContent ="";
checkError.textContent = "";
let isvsalid = true;
//validation field

//name
if(name===""){
    nameError.textContent = " Please Enter your name.";
    isvsalid = false;
}else if(name.length<3){
    nameError.textContent =" Please Enter at least 3 Character."
    isvsalid = false;
}
if(email===""){
    emailError.textContent = " Please Enter email."
    isvsalid = false;
}else if(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/){
    nameError.textContent =" Please Enter valide email."
    isvsalid = false;
}


}
