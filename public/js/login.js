function login(event) {
    event.preventDefault();
      
    const email = document.getElementById('email').value;  
    const password = document.getElementById('password').value;
    if (!email || !password) {
        alert("Please fill in all fields.");
        return;
    }
    const user = {
        email: email,
        password: password
    }
    fetch('/auth/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(user)
    }).then(res => {
        if (res.ok) {
               window.location.href = '/';
            return res.json();
        } else {
            throw new Error("Login failed. Please check your credentials.");
        }
    }).then(data => {
        if (data.token) {
        localStorage.setItem("token", data.token); // Store token in browser
        console.log("Token saved:", data.token);
    } else {
        alert(data.message);
    }
        alert("Login successful");
    }).catch(err => {
        console.error("Error during login:", err);
        alert("An error occurred. Please try again later.");
    });
}
