function togglePassword() {
  const pass = document.getElementById("password");
  pass.type = pass.type === "password" ? "text" : "password";
}

function checkCaps(e) {
  const caps = document.getElementById("caps-warning");
  if (e.getModifierState("CapsLock")) {
    caps.textContent = "⚠️ Caps Lock is ON";
  } else {
    caps.textContent = "";
  }
}

function checkStrength() {
  const pass = document.getElementById("password").value;
  const strength = document.getElementById("strength");

  if (pass.length < 4) {
    strength.textContent = "❌ Weak password";
    strength.style.color = "red";
  } else if (pass.length < 8) {
    strength.textContent = "⚠️ Medium password";
    strength.style.color = "orange";
  } else {
    strength.textContent = "✅ Strong password";
    strength.style.color = "green";
  }
}

function login() {
  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;
  const message = document.getElementById("message");
  const btn = document.getElementById("loginBtn");

  if (!email || !pass) {
    message.textContent = "❌ Please fill all fields";
    message.style.color = "red";
    return;
  }

  btn.textContent = "Logging in...";
  btn.disabled = true;

  setTimeout(() => {
    message.textContent = "✅ Login successful";
    message.style.color = "green";
    btn.textContent = "Login";
    btn.disabled = false;
  }, 2000);
}
// Get display elements
let input = document.getElementById("input");
let result = document.getElementById("result");

// Get all buttons
let buttons = document.querySelectorAll(".buttons button");

// Add click event to all buttons
buttons.forEach(button => {
    button.addEventListener("click", () => {
        let value = button.innerText;

        if (value === "C") {
            clearAll();
        } else if (value === "⌫") {
            backspace();
        } else if (value === "=") {
            calculate();
        } else {
            append(value);
        }
    });
});

// Add value to display
function append(value) {
    if (input.innerText === "0") {
        input.innerText = value;
    } else {
        input.innerText += value;
    }
    preview();
}

// Clear display
function clearAll() {
    input.innerText = "0";
    result.innerText = "";
}

// Remove last character
function backspace() {
    if (input.innerText.length === 1) {
        input.innerText = "0";
    } else {
        input.innerText = input.innerText.slice(0, -1);
    }
    preview();
}

// Calculate result (FIXED %)
function calculate() {
    try {
        let expression = input.innerText;

        expression = expression
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-")
            .replace(/%/g, "/100");

        input.innerText = eval(expression);
        result.innerText = "";
    } catch {
        input.innerText = "Error";
    }
}

// Live result preview (FIXED %)
function preview() {
    try {
        let expression = input.innerText;

        expression = expression
            .replace(/×/g, "*")
            .replace(/÷/g, "/")
            .replace(/−/g, "-")
            .replace(/%/g, "/100");

        result.innerText = eval(expression);
    } catch {
        result.innerText = "";
    }
}
function calculateCart() {

  var price1 = 200000;
  var price2 = 400000;

  var qty1 = Number(document.getElementById("qty1").value);
  var qty2 = Number(document.getElementById("qty2").value);

  var total1 = price1 * qty1;
  var total2 = price2 * qty1;

  var subtotal = total1 + total2;

  document.getElementById("result").innerHTML = subtotal;
}
function getWhile() {
  let k = 1;
  let output = "";

  while (k <= 50) {
    output += "<h3>2 × " + k + " = " + (2 * k) + "</h3>";
    k++;
  }

  
  document.getElementById("table").innerHTML = output;
}
getWhile();

function getFor() {
  for (k = 5; k<=25; k +=5) {
    document.write("<h3>" + k + "</h3>");
  }
   document.getElementById("number").innerHTML = output;
}

