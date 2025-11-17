let email = document.getElementById('email');
let password = document.getElementById('password');
let btn = document.getElementById('btn');
btn.addEventListener('click', function (e) {
    const emailVal = email.value.trim();
    const passwordVal = password.value.trim();
    if (!emailVal || !passwordVal) {
        e.preventDefault();
        alert('Both email and password are required.');
        if (!emailVal) email.focus();
        else password.focus();
        return;
    }
    // proceed with form submission or further validation
});