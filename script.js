let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

let budget = Number(localStorage.getItem("budget")) || 0;

document.getElementById("budget").value = budget || "";

// Save monthly budget
function saveBudget() {
    budget = Number(document.getElementById("budget").value);

    if (budget <= 0) {
        alert("Please enter a valid budget!");
        return;
    }

    localStorage.setItem("budget", budget);
    updateSummary();
    alert("Budget saved successfully!");
}

// Add new expense
function addExpense() {
    let name = document.getElementById("expenseName").value.trim();
    let amount = Number(document.getElementById("expenseAmount").value);
    let category = document.getElementById("category").value;

    if (name === "" || amount <= 0 || category === "") {
        alert("Please fill all fields correctly!");
        return;
    }

    let expense = {
        id: Date.now(),
        name: name,
        amount: amount,
        category: category
    };

    expenses.push(expense);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
    document.getElementById("category").value = "";

    displayExpenses();
    updateSummary();
}

// Display expenses
function displayExpenses() {
    let list = document.getElementById("expenseList");
    let filter = document.getElementById("filter").value;

    list.innerHTML = "";

    let filteredExpenses = expenses.filter(expense =>
        filter === "All" || expense.category === filter
    );

    if (filteredExpenses.length === 0) {
        list.innerHTML = "<li>No expenses found.</li>";
    }

    filteredExpenses.forEach(expense => {
        let li = document.createElement("li");

        let details = document.createElement("span");
        details.textContent =
            expense.name + " - ₹" + expense.amount +
            " (" + expense.category + ")";

        let button = document.createElement("button");
        button.textContent = "Delete";
        button.className = "delete-btn";
        button.onclick = function() {
            deleteExpense(expense.id);
        };

        li.appendChild(details);
        li.appendChild(button);
        list.appendChild(li);
    });
}

// Delete expense
function deleteExpense(id) {
    expenses = expenses.filter(expense => expense.id !== id);

    localStorage.setItem("expenses", JSON.stringify(expenses));

    displayExpenses();
    updateSummary();
}

// Calculate total and highest expense
function updateSummary() {
    let total = expenses.reduce(
        (sum, expense) => sum + expense.amount, 0
    );

    let highest = expenses.length > 0
        ? Math.max(...expenses.map(e => e.amount))
        : 0;

    let remaining = budget - total;

    document.getElementById("total").textContent = "₹" + total;
    document.getElementById("highest").textContent = "₹" + highest;
    document.getElementById("remaining").textContent = "₹" + remaining;
}

// Load saved expenses
displayExpenses();
updateSummary();