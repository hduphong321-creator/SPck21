const form = document.getElementById("formLogin");
if (form) {
    form.addEventListener("submit", function(e) {
        e.preventDefault();
        const userInput = document.getElementById("user");
        const passInput = document.getElementById("pass");
        const msg = document.getElementById("msg");
        const u = userInput.value.trim();
        const p = passInput.value;
        if (!u || !p) {
            msg.innerText = "Vui lòng nhập đầy đủ!";
            return;
        }
        const local = localStorage.getItem("account");
        const data = local ? JSON.parse(local) : [];
        const found = data.find(
            acc => acc.username.toLowerCase() === u.toLowerCase() && acc.password === p
        );
        if (found) {
            localStorage.setItem("currentUser", found.username);
            window.location.href = "home.html";
        } else {
            msg.innerText = "Sai tài khoản hoặc mật khẩu!";
        }
    });
}