const container = document.querySelector('.container');
const registerBtn = document.querySelector('.register-btn');
const loginBtn = document.querySelector('.login-btn');

registerBtn.onclick = () => container.classList.add('active');
loginBtn.onclick = () => container.classList.remove('active');

const loginForm = document.querySelector('.form-box.login form');
const registerForm = document.querySelector('.form-box.register form');

let users = JSON.parse(localStorage.getItem("users")) || [];

registerForm.addEventListener("submit", (e)=>{
    e.preventDefault();

    const inputs = registerForm.querySelectorAll("input");
    const username = inputs[0].value;
    const email = inputs[1].value;
    const password = inputs[2].value;

    if(users.find(u=>u.username===username)){
        alert("Username sudah terdaftar!");
        return;
    }

    users.push({username,email,password});
    localStorage.setItem("users", JSON.stringify(users));

    alert("Register berhasil!");
    registerForm.reset();
    container.classList.remove('active');
});

loginForm.addEventListener("submit",(e)=>{
    e.preventDefault();

    const inputs = loginForm.querySelectorAll("input");
    const username = inputs[0].value;
    const password = inputs[1].value;

    const user = users.find(
        u=>u.username===username && u.password===password
    );

    if(user){
        alert("Login berhasil! Selamat datang " + user.username);

        localStorage.setItem("loginUser", JSON.stringify(user));

        // pindah halaman setelah login
        window.location.href = "https://dedicapag.com/p/6a36d3bb23d88";

    }else{
        alert("Username atau password salah!");
    }
});