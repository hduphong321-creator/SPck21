const dangky = () => {
    const wrap = document.querySelector("#formSignin");
    if (!wrap) return;
    wrap.addEventListener("submit", (e) => {
        e.preventDefault();
        const userInput = wrap.querySelector("#user");
        const passInput = wrap.querySelector("#pass");
        const userName = userInput.value.trim();
        const password = passInput.value;
        if (!userName || !password) {
            alert("Nhập đầy đủ tài khoản và mật khẩu!");
            return;
        }
        const local = localStorage.getItem("account");
        const data = local ? JSON.parse(local) : [];
        const isExisted = data.some(
            item => item.username.toLowerCase() === userName.toLowerCase()
        );
        if (isExisted) {
            alert("Tài khoản này đã tồn tại!");
            return;
        }
        data.push({
            username: userName,
            password: password
        });
        localStorage.setItem("account", JSON.stringify(data));
        alert("Đăng ký thành công!");
        wrap.reset();
        window.location.href = "Login.html";
    });
};
dangky();