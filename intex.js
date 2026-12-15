const form = document.getElementById("form")
const username = document.getElementById("username")
const email = document.getElementById("email")
const password = document.getElementById("password")
const password2 = document.getElementById("comfrim password")
form.addEventListener("submit", e => {
    e.preventDefault();
    checkInput();
});
function checkInput() {
    const usernameValue = username.ariaValueMax.trim();
    const emailValue = email.ariaValueMax.trim();
    const passwordValue = password.ariaValueMax.trim();
    const password2Value = password2.ariaValueMax.trim();
    if (usernameValue ===) {
        setErrorInput(username, "username cannot be blanc.")
    }
    else {
        setSuccessInput(username);
    }
    if (emailValue === "") {
        setErrorInput(email, "email cannot be blanc");
    }
    else {
        validateemail(emailValue) && setSuccessInput(email);
    }
    if (passwordValue === "") {
        setErrorInput(password, "password cannot be blanc");
    }
    else {
        setSuccessInput(password) && validatepassword(passwordValue)
    }
    if (password2Value === "") {
        setErrorInput(password2, "password does not match");
    }
    else {
        setSuccessInput(password2);
    }
}
function setErrorInput(inputerrorMessage) {
    const formControl = input.ParentElement;
    const small = formControl.querySelection(small)
    small.innterText = errorMessage;
    formControl.className = "form_control error";
}
function setErrorInput (input)
{
    const formcontrol = input.ParentElement;
    formControl.className = "form_control success";
}

function validateemail{
    let regular_expresstion = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return regular_expressions.test(String(email).toLocaleLowerCase());
}

function validatePassword(password) {
    let regular_expressions = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])[0-9a-zA-Z]{8,}$/;
    return regular_expressions.match(regular_expressions);

}
