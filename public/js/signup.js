function signup(event) {
    event.preventDefault();
    // document.getElementById('signup').style.display = 'block';
    // // document.getElementsByClassName('hero')[0].style.display = 'none';//because classname return html collection (array of elements)
    // document.querySelector('.hero').style.display = 'none';  
    // document.getElementById('login').style.display = 'none'; 
    const username = document.getElementById('username').value;
    const email = document.getElementById('emailSign').value;
    const password = document.getElementById('passwordSign').value;
    const role=document.getElementById('role').value;
    if (!email || ! password||!role || !username) {
    alert("Please fill in all fields.");
      return;
   }
   const user = {
       email: email,
       password: password,
       username: username
         ,role:role
}
fetch('/auth/signup',{
    method: 'POST',
    headers: { 
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(user)
}).then(res=>{
    if(res.ok){
         window.location.href = '/login'; // Redirect to login page after successful signup
        alert("signup successfully ");
        return res.json();
    }
    else {
        alert("User already Exists");
    }
})
.catch(err=>{
    console.error("Error during signup:", err);
    alert("An error occurred. Please try again later.");
})
}