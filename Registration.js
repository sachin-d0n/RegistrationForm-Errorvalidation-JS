
let form=document.querySelector("#form")
let username=document.querySelector('#username')
let email=document.querySelector("#email")
let password=document.querySelector("#password")
let cpassword=document.querySelector("#cpassword")
form.addEventListener('submit',(e)=>{
    e.preventDefault()
    totalcal()
})
function totalcal(){
    let userval=username.value.trim();
    let emailval=email.value.trim();
    let passwordval=password.value.trim();
    let cpasswordval=cpassword.value.trim();
    
    if(userval===''){
        setError(username,"username is required")
    }
    else{
        setSuccess(username)
    }

      if(emailval===''){
        setError(email,"email is required")
    }
    else{
        setSuccess(email)
    }

      if(passwordval===''){
        setError(password,"password is required")
    }
    else{
        setSuccess(password)
    }

      if(cpasswordval===''){
        setError(cpassword,"cpassword is required")
    }
    else{
        setSuccess(cpassword)
    }
}
function setError(element,message){
    let inputgroup=element.parentElement;
    const errorElement=inputgroup.querySelector('.error')
    errorElement.innerText=message;
    inputgroup.classList.add('error')
    inputgroup.classList.remove('success')
}
function setSuccess(element){
    let inputgroup=element.parentElement;
    const errorElement=inputgroup.querySelector('.error')
    errorElement.innerText='';
    inputgroup.classList.add('success')
    inputgroup.classList.remove('error')
}




