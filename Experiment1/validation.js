function validateForm(){
     let name=document.getElementById("name").value;
    let pass=document.getElementById("pass").value;
    let email=document.getElementById("email").value;
    let phone=document.getElementById("phone").value;
   if(!/^[a-zA-Z]+$/.test(name)){
    alert("Name should contain alphabets only");
    return false;
}
    if(name.length<6){
        alert("Name must be at least 6 characters");
        return false;
    }
    if(pass.length<6){
        alert("Password must be at least 6 characters");
        return false;
    }
    if(!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)){
    alert("Enter a valid email address");
    return false;
    }
    if(!/^\d+$/.test(phone)||phone.length!=10){
        alert("Phone number should contain exactly 10 digits");
        return false;
    }
    
   alert("Registration Successful");
   return true;
}