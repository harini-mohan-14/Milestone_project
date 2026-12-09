
const transactionForm = document.getElementById("transactionForm");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");
const categoryInput = document.getElementById("category");
const dateInput = document.getElementById("date");

const totalIncome = document.getElementById("totalIncome");
const totalExpenses = document.getElementById("totalExpenses");
const balance = document.getElementById("balance");

const transactionList = document.getElementById("transactionList");
const transactionFilter = document.getElementById("transactionFilter");
const submitButton = document.getElementById("submitButton");

let transactions = [];
let editingId = null;

// Load LocalStorage
try {
    transactions = JSON.parse(localStorage.getItem("transactions")) || [];
} catch (error) {
    transactions = [];
}

// Format Amount
function formatAmount(amount) {
    return "₹" + Number(amount).toFixed(2);
}

// Save Transactions
function saveTransactions() {
    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );
}

// Update Summary
function updateSummary() {
    let income = 0;
    let expenses = 0;

    transactions.forEach(function(transaction) {
        if (transaction.type === "income") {
            income += Number(transaction.amount);
        } else {
            expenses += Number(transaction.amount);
        }
    });

    totalIncome.textContent = formatAmount(income);
    totalExpenses.textContent = formatAmount(expenses);
    balance.textContent = formatAmount(income - expenses);
}

// Display Transactions
function displayTransactions() {
    transactionList.innerHTML = "";

    const selectedFilter = transactionFilter.value;

    const filteredTransactions = transactions.filter(function(transaction) {
        return (
            selectedFilter === "all" ||
            transaction.type === selectedFilter
        );
    });

    if (filteredTransactions.length === 0) {
        const message = document.createElement("p");

        message.textContent = transactions.length === 0
            ? "No transactions yet. Add your first transaction!"
            : "No transactions found for this filter.";

        transactionList.appendChild(message);
        return;
    }

    filteredTransactions.forEach(function(transaction) {
        const item = document.createElement("div");
        item.className = "transaction-item";

        // Details
        const details = document.createElement("div");

        const name = document.createElement("strong");
        name.textContent = transaction.description;

        const info = document.createElement("p");
        info.textContent =
            transaction.category + " | " + transaction.date;

        details.appendChild(name);
        details.appendChild(info);

        // Amount
        const amount = document.createElement("span");

        amount.textContent =
            (transaction.type === "income" ? "+" : "-") +
            formatAmount(transaction.amount);

        amount.className = transaction.type;

        // Edit Button
        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", function() {
            editTransaction(transaction.id);
        });

        // Delete Button
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteTransaction(transaction.id);
        });

        item.appendChild(details);
        item.appendChild(amount);
        item.appendChild(editButton);
        item.appendChild(deleteButton);

        transactionList.appendChild(item);
    });
}

// Add or Update Transaction
transactionForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;
    const category = categoryInput.value;
    const date = dateInput.value;

    if (
        description === "" ||
        !Number.isFinite(amount) ||
        amount <= 0 ||
        !type ||
        !category ||
        !date
    ) {
        alert("Please enter valid transaction details!");
        return;
    }

    if (editingId !== null) {
        transactions = transactions.map(function(transaction) {
            if (transaction.id === editingId) {
                return {
                    ...transaction,
                    description: description,
                    amount: amount,
                    type: type,
                    category: category,
                    date: date
                };
            }

            return transaction;
        });

        editingId = null;

    } else {
        const transaction = {
            id: Date.now(),
            description: description,
            amount: amount,
            type: type,
            category: category,
            date: date
        };

        transactions.push(transaction);
    }

    saveTransactions();

    transactionForm.reset();
    submitButton.textContent = "Add Transaction";

    displayTransactions();
    updateSummary();
});

// Edit Transaction
function editTransaction(id) {
    const transaction = transactions.find(function(item) {
        return item.id === id;
    });

    if (!transaction) return;

    descriptionInput.value = transaction.description;
    amountInput.value = transaction.amount;
    typeInput.value = transaction.type;
    categoryInput.value = transaction.category;
    dateInput.value = transaction.date;

    editingId = id;
    submitButton.textContent = "Update Transaction";

    transactionForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// Delete Transaction
function deleteTransaction(id) {
    transactions = transactions.filter(function(transaction) {
        return transaction.id !== id;
    });

    if (editingId === id) {
        editingId = null;
        transactionForm.reset();
        submitButton.textContent = "Add Transaction";
    }

    saveTransactions();
    displayTransactions();
    updateSummary();
}

// Filter Transactions
transactionFilter.addEventListener("change", function() {
    displayTransactions();
});

// Initial Display
displayTransactions();
updateSummary();
