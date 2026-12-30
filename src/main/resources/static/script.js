
// ======================================
// 1. API URL
// ======================================

const API_URL = "/api";


// ======================================
// 2. Get HTML Elements
// ======================================

const transactionForm = document.getElementById("transactionForm");

const transactionTable = document.getElementById("transactionTable");

const message = document.getElementById("message");

const submitButton = document.getElementById("submitButton");


// ======================================
// 3. Format Amount in Indian Rupees
// ======================================

function formatAmount(amount) {

    return Number(amount).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR"
    });
}


// ======================================
// 4. Display Success or Error Message
// ======================================

function showMessage(text, type) {

    message.textContent = text;

    message.className = type === "success"
        ? "success-message"
        : "error-message";
}


// ======================================
// 5. Load Dashboard Summary
// ======================================

async function loadDashboard() {

    try {

        const response = await fetch(`${API_URL}/dashboard/summary`);

        if (!response.ok) {
            throw new Error("Unable to load dashboard");
        }

        const data = await response.json();

        document.getElementById("totalIncome").textContent =
            formatAmount(data.totalIncome);

        document.getElementById("totalExpenses").textContent =
            formatAmount(data.totalExpenses);

        document.getElementById("balance").textContent =
            formatAmount(data.balance);

        document.getElementById("totalTransactions").textContent =
            data.totalTransactions;

    } catch (error) {

        console.error("Dashboard Error:", error);

        showMessage("Unable to load dashboard data.", "error");
    }
}


// ======================================
// 6. Load All Transactions
// ======================================

async function loadTransactions() {

    try {

        const response = await fetch(`${API_URL}/transactions`);

        if (!response.ok) {
            throw new Error("Unable to fetch transactions");
        }

        const transactions = await response.json();

        displayTransactions(transactions);

    } catch (error) {

        console.error("Transaction Error:", error);

        transactionTable.replaceChildren();

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 7;
        cell.textContent = "Unable to load transactions.";

        row.appendChild(cell);
        transactionTable.appendChild(row);
    }
}


// ======================================
// 7. Display Transactions in Table
// ======================================

function displayTransactions(transactions) {

    transactionTable.replaceChildren();

    if (transactions.length === 0) {

        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 7;
        cell.textContent = "No transactions found.";

        row.appendChild(cell);
        transactionTable.appendChild(row);

        return;
    }

    transactions.forEach(transaction => {

        const row = document.createElement("tr");

        // ID
        addCell(row, transaction.id);

        // Type
        const typeCell = addCell(row, transaction.type);

        typeCell.className = transaction.type === "INCOME"
            ? "income-text"
            : "expense-text";

        // Category
        addCell(row, transaction.category);

        // Description
        addCell(row, transaction.description || "-");

        // Amount
        const amountCell = addCell(
            row,
            formatAmount(transaction.amount)
        );

        amountCell.className = typeCell.className;

        // Date
        addCell(row, transaction.transactionDate);

        // Delete Button
        const actionCell = document.createElement("td");

        const deleteButton = document.createElement("button");

        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function () {
            deleteTransaction(transaction.id);
        });

        actionCell.appendChild(deleteButton);
        row.appendChild(actionCell);

        transactionTable.appendChild(row);

    });
}


// Helper function to create table cells
function addCell(row, value) {

    const cell = document.createElement("td");

    cell.textContent = value ?? "-";

    row.appendChild(cell);

    return cell;
}


// ======================================
// 8. Add New Transaction
// ======================================

transactionForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    const transaction = {

        type: document.getElementById("type").value,

        amount: Number(document.getElementById("amount").value),

        category: document.getElementById("category").value.trim(),

        description: document.getElementById("description").value.trim(),

        transactionDate: document.getElementById("transactionDate").value
    };

    if (!transaction.type || !transaction.category ||
        !transaction.transactionDate || transaction.amount <= 0) {

        showMessage("Please enter valid transaction details.", "error");
        return;
    }

    try {

        submitButton.disabled = true;
        submitButton.textContent = "Saving...";

        const response = await fetch(`${API_URL}/transactions`, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(transaction)
        });

        if (!response.ok) {
            throw new Error("Failed to save transaction");
        }

        showMessage("Transaction added successfully!", "success");

        transactionForm.reset();

        setTodayDate();

        await refreshData();

    } catch (error) {

        console.error("Add Transaction Error:", error);

        showMessage("Unable to add transaction. Please try again.", "error");

    } finally {

        submitButton.disabled = false;
        submitButton.textContent = "Add Transaction";
    }

});


// ======================================
// 9. Delete Transaction
// ======================================

async function deleteTransaction(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this transaction?"
    );

    if (!confirmDelete) {
        return;
    }

    try {

        const response = await fetch(`${API_URL}/transactions/${id}`, {

            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete transaction");
        }

        showMessage("Transaction deleted successfully!", "success");

        await refreshData();

    } catch (error) {

        console.error("Delete Error:", error);

        showMessage("Unable to delete transaction.", "error");
    }
}


// ======================================
// 10. Refresh Dashboard and Transactions
// ======================================

async function refreshData() {

    await Promise.all([
        loadDashboard(),
        loadTransactions()
    ]);
}


// ======================================
// 11. Set Today's Date
// ======================================

function setTodayDate() {

    const today = new Date();

    const year = today.getFullYear();

    const month = String(today.getMonth() + 1).padStart(2, "0");

    const day = String(today.getDate()).padStart(2, "0");

    document.getElementById("transactionDate").value =
        `${year}-${month}-${day}`;
}


// ======================================
// 12. Start Application
// ======================================

document.addEventListener("DOMContentLoaded", function () {

    setTodayDate();

    refreshData();

});
