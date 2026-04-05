function checkStrength(){

let password = document.getElementById("password").value;
let result = document.getElementById("result");

let strength = 0;

if(password.length >= 6){
strength++;
}

if(password.match(/[A-Z]/)){
strength++;
}

if(password.match(/[0-9]/)){
strength++;
}

if(password.match(/[$@#&!]/)){
strength++;
}

if(password.length == 0){
result.innerHTML = "";
}

else if(strength <= 1){
result.innerHTML = "Weak Password";
result.style.color = "red";
}

else if(strength == 2 || strength == 3){
result.innerHTML = "Medium Password";
result.style.color = "orange";
}

else{
result.innerHTML = "Strong Password";
result.style.color = "green";
}

}