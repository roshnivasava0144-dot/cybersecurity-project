const password = document.getElementById("password");
const toggle = document.getElementById("toggle");
const bar = document.getElementById("bar");
const strength = document.getElementById("strength");
const suggestion = document.getElementById("suggestion");

toggle.onclick = function () {
    if (password.type === "password") {
        password.type = "text";
        toggle.innerHTML = "🙈";
    } else {
        password.type = "password";
        toggle.innerHTML = "👁";
    }
};

password.addEventListener("input", function () {

    let pass = password.value;
    let score = 0;

    let length = pass.length >= 8;
    let upper = /[A-Z]/.test(pass);
    let lower = /[a-z]/.test(pass);
    let number = /[0-9]/.test(pass);
    let special = /[^A-Za-z0-9]/.test(pass);

    document.getElementById("length").innerHTML = length ? "✅ Minimum 8 Characters" : "❌ Minimum 8 Characters";
    document.getElementById("upper").innerHTML = upper ? "✅ Uppercase Letter" : "❌ Uppercase Letter";
    document.getElementById("lower").innerHTML = lower ? "✅ Lowercase Letter" : "❌ Lowercase Letter";
    document.getElementById("number").innerHTML = number ? "✅ Number" : "❌ Number";
    document.getElementById("special").innerHTML = special ? "✅ Special Character" : "❌ Special Character";

    if(length) score++;
    if(upper) score++;
    if(lower) score++;
    if(number) score++;
    if(special) score++;

    if(score <= 2){
        strength.innerHTML = "Strength: Weak";
        bar.style.width = "33%";
        bar.style.background = "red";
        suggestion.innerHTML = "Use uppercase, lowercase, numbers and special characters.";
    }
    else if(score <= 4){
        strength.innerHTML = "Strength: Medium";
        bar.style.width = "66%";
        bar.style.background = "orange";
        suggestion.innerHTML = "Almost there! Add more complexity.";
    }
    else{
        strength.innerHTML = "Strength: Strong";
        bar.style.width = "100%";
        bar.style.background = "limegreen";
        suggestion.innerHTML = "Excellent! Your password is strong.";
    }

});
