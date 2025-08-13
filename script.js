// fullnameElemt = document.getElementById("fullname")
// emailElemt    = document.getElementById("email")

document.getElementById("registion").addEventListener("submit",function(e){
 e.preventDefault();

 const name = document.getElementById("fullname").value.trim();
 const email = document.getElementById("email").value.trim();
 const mobile = document.getElementById("mobile").value.trim();
 const password =document.getElementById("password").value;
 const confirmPassword = document.getElementById("confirmPassword").value
 let isValid= true;

 // validation for name 
 if(name.length<2){
    document.getElementById("nameerror").textContent="Enter atleat 2 characters"
    isValid = false;
 } else if(!/^[A-Za-z]+$/.test(name)){
   document.getElementById("nameerror").textContent="Must only character"
   isValid=false;
 }else {
    document.getElementById("nameerror").textContent = ""; // Clear error
  }


  // validation for Email
 if( ! /^[^ ]+@[^ ]+\.[a-z]{2,3}$/.test(email)){
   document.getElementById("emailerror").textContent="Not match email"
   isValid=false;
 }else {
    document.getElementById("emailerror").textContent = ""; // Clear error
  }

  // validation for mobile number
if(mobile.length !==10){
   document.getElementById("mobilerror").textContent="Enter 10 digit number";
   isValid=false
}else if(! /^[0-9]+$/.test(mobile)){
   document.getElementById("mobilerror").textContent="Enter only number"
   isValid=false;
}else if(mobile.startsWith("0")){
   document.getElementById("mobilerror").textContent="not start with 0"
   isValid=false
}else{
   document.getElementById("mobilerror").textContent="";
}

//validation for password 
if(password.length <=6){
   document.getElementById("paserror").textContent ="Aleat 6 character"
   isValid=false
}else if(! /[A-Z]/.test(password)){
   document.getElementById("paserror").textContent ="Must contain aleat one uppercase"
   isValid=false
}else if(/\d/.test(password)){
   document.getElementById("paserror").textContent ="Number not allowed"
isValid=false
}

else{
   document.getElementById("paserror").textContent ="";
   
}

//comform password
if(password !==confirmPassword){
   document.getElementById("compaserror").textContent ="Password Not Match";
  isValid=false
}


 if(isValid){
   console.log("vali")
   document.getElementById("successMsg").classList.remove("d-none")
   document.getElementById("registion").reset()
 }




})