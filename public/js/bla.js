document.addEventListener("DOMContentLoaded",async()=>{
const loginclick=document.querySelector('.navbar a[href="/login"]');
const signupclick=document.querySelector('.navbar a[href="/signup"]');
loginclick.addEventListener('click', (event) => {
    event.preventDefault();
 window.location.href = '/login'; // Redirect to login page 
});
signupclick.addEventListener('click', (event) => {
    event.preventDefault();
 window.location.href = '/signup'; // Redirect to signup page 
});
})

