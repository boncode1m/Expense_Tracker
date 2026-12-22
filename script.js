// get the elements from the page
const form = document.getElementById("transaction-form");
const titleInput = document.getElementById("title");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const list = document.getElementById("transaction-list");
const balanceText = document.getElementById("balance");
const incomeText = document.getElementById("income");
const expenseText = document.getElementById("expense");
const emptyMessage = document.getElementById("empty-message");
const clearButton = document.getElementById("clear-button");

// load saved transactions, or start with an empty array
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// save the array in the browser
function saveData() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

// add commas and RWF, e.g. 3000 -> 3,000 RWF
function formatMoney(number) {
  return number.toLocaleString("en-US") + " RWF";
}

// calculate and show the totals
function updateTotals() {
  let income = 0;
  let expense = 0;

  for (let i = 0; i < transactions.length; i++) {
    if (transactions[i].amount > 0) {
      income = income + transactions[i].amount;
    } else {
      expense = expense - transactions[i].amount;
    }
  }

  balanceText.textContent = formatMoney(income - expense);
  incomeText.textContent = formatMoney(income);
  expenseText.textContent = formatMoney(expense);
}

// show all transactions in the history
function showTransactions() {
  list.innerHTML = "";

  for (let i = 0; i < transactions.length; i++) {
    const item = transactions[i];

    const li = document.createElement("li");
    if (item.amount > 0) {
      li.className = "income";
    } else {
      li.className = "expense";
    }

    const name = document.createElement("span");
    name.className = "name";
    name.textContent = item.title;

    const money = document.createElement("strong");
    money.textContent = formatMoney(item.amount);

    const button = document.createElement("button");
    button.className = "delete-button";
    button.textContent = "x";
    button.addEventListener("click", function () {
      deleteTransaction(i);
    });

    li.appendChild(name);
    li.appendChild(money);
    li.appendChild(button);
    list.appendChild(li);
  }

  if (transactions.length === 0) {
    emptyMessage.style.display = "block";
    clearButton.style.display = "none";
  } else {
    emptyMessage.style.display = "none";
    clearButton.style.display = "block";
  }

  updateTotals();
}

function deleteTransaction(index) {
  transactions.splice(index, 1);
  saveData();
  showTransactions();
}

// when the form is submitted
form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  const title = titleInput.value.trim();
  let amount = Number(amountInput.value);

  if (title === "" || amount <= 0) {
    alert("Please enter a description and an amount above 0.");
    return;
  }

  // expenses are saved as negative numbers
  if (typeInput.value === "expense") {
    amount = -amount;
  }

  transactions.push({ title: title, amount: amount });
  saveData();
  form.reset();
  showTransactions();
});

clearButton.addEventListener("click", function () {
  if (confirm("Delete all transactions?")) {
    transactions = [];
    saveData();
    showTransactions();
  }
});

// run once when the page opens
showTransactions();