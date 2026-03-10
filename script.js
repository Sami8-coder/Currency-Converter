let users = JSON.parse(localStorage.getItem("users") || "[]");

function signup() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("auth-msg");
  if (!email || !password) {
    msg.innerText = "Enter email and password";
    msg.style.color = "red";
    return;
  }
  if (users.find(u => u.email === email)) {
    msg.innerText = "User already exists";
    msg.style.color = "red";
    return;
  }
  users.push({ email, password });
  localStorage.setItem("users", JSON.stringify(users));
  msg.innerText = "Signup successful! You can login now";
  msg.style.color = "green";
}

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("auth-msg");
  const user = users.find(u => u.email === email && u.password === password);
  
  if (user) {
    msg.innerText = "Login successful!";
    msg.style.color = "green";
    document.querySelector(".auth-container").style.display = "none";
    document.querySelector(".container").style.display = "block";
  } else {
    msg.innerText = "Invalid email or password";
    msg.style.color = "red";
  }
}
function swapCurrency() {
  const from = document.getElementById("from");
  const to = document.getElementById("to");
  const temp = from.value;
  from.value = to.value;
  to.value = temp;
}
function predictTrend() {
  const trends = ["Increasing 📈", "Decreasing 📉", "Stable ➖"];
  const randomIndex = Math.floor(Math.random() * trends.length);
  return trends[randomIndex];
}
let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
let history = JSON.parse(localStorage.getItem("history")) || [];

function addFavorite() {
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;
  const pair = `${from} → ${to}`;
  if (!favorites.includes(pair)) {
    favorites.push(pair);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    updateFavorites();
  }
}

function updateFavorites() {
  const list = document.getElementById("favoritesList");
  list.innerHTML = "";
  favorites.forEach(pair => {
    const li = document.createElement("li");
    li.innerText = pair;
    li.onclick = () => {
      const currencies = pair.split(" → ");
      document.getElementById("from").value = currencies[0];
      document.getElementById("to").value = currencies[1];
    };
    list.appendChild(li);
  });
}

function updateHistory() {
  const list = document.getElementById("historyList");
  list.innerHTML = "";
  history.forEach(item => {
    const li = document.createElement("li");
    li.innerText = item;
    list.appendChild(li);
  });
}
async function convert() {
  const amount = parseFloat(document.getElementById("amount").value);
  const from = document.getElementById("from").value;
  const to = document.getElementById("to").value;

  if (isNaN(amount)) {
    document.getElementById("result").innerText = "Enter valid amount";
    return;
  }

  try {
    const url = `https://v6.exchangerate-api.com/v6/d04d796c44b463c56c2813a1/latest/${from}`;
    const response = await fetch(url);
    const data = await response.json();

    const rate = data.conversion_rates[to];
    if (!rate) {
      document.getElementById("result").innerText = "Conversion rate not available";
      return;
    }

    const finalAmount = (amount * rate).toFixed(2);
    const resultText = `${amount} ${from} = ${finalAmount} ${to}`;
    document.getElementById("result").innerText = resultText;
    history.push(resultText);
    if (history.length > 5) history.shift(); // last 5
    localStorage.setItem("history", JSON.stringify(history));
    updateHistory();
    const trend = predictTrend();
    document.getElementById("prediction").innerText = `Predicted Trend: ${trend}`;
  } catch (error) {
    document.getElementById("result").innerText = "Error fetching rates";
    console.error(error);
  }
}
updateFavorites();
updateHistory();
document.getElementById("togglePanel").addEventListener("click", () => {
    const panel = document.getElementById("panel");
    if (panel.style.display === "none") {
        panel.style.display = "block";
    } else {
        panel.style.display = "none";
    }
});
const toggleBtn = document.getElementById("darkToggle");

toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});
