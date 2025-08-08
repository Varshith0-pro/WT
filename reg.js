function x(){
    var n=document.getElementById("name").value;
    var nrex=/^[A-z]{1,15}$/g;
    if(!nrex.test(n) || n.length>15){
        document.getElementById("resn").textContent="Invalid Name";
    }else{
        document.getElementById("resn").textContent="valid Name";
    }
    var f=document.getElementById("f_name").value;
    if(!nrex.test(f) || f.length>15){
        document.getElementById("resfn").textContent="Invalid Name";
    }else{
        document.getElementById("resfn").textContent="valid Name";
    }
    var u=document.getElementById("username").value;
    var urex=/^[A-z0-9]{1,15}$/g;
    if(!urex.test(u)){
        document.getElementById("resu").textContent="Invalid Username";
    }else{
        document.getElementById("resu").textContent="valid Username";
    }
    var p=document.getElementById("password").value;
    var prex=/^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])$/g;
    if(!prex.test(p)){
        document.getElementById("resp").textContent="Invalid Password";
    }else{
        document.getElementById("resp").textContent="valid Password";
    }
    var cp=document.getElementById("c_password").value;
    if(p!=cp){
        document.getElementById("rescp").textContent="Passwords do not match";
    }else{
        document.getElementById("rescp").textContent="Passwords match";
    }
    var e=document.getElementById("email").value;
    var ereg=/^[a-zA-Z0-9._%+-]+@[a-zA-Z]$/g;
    if(!ereg.test(e)){
        document.getElementById("rese").textContent="Invalid Email";
    }else{
        document.getElementById("rese").textContent="valid Email";
    }
    var d=document.getElementById("dob").value;
    
    var g=document.getElementById("gender").value;
    var ph=document.getElementById("phn_no").value;
    var a=document.getElementById("address").value;
    var l=document.getElementById("lang").value;
    var pho=document.getElementById("photo").value;
}