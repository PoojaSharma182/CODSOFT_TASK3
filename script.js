
const form = document.getElementById("form");
const title = document.getElementById("title");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const category = document.getElementById("category");
const date = document.getElementById("date");

const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const balanceEl = document.getElementById("balance");

const list = document.getElementById("list");
const filter = document.getElementById("filter");
const search=document.getElementById("search");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
let editIndex = -1;

displayTransactions();

form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (
        title.value.trim() === "" ||
        amount.value === "" ||
        date.value === ""
    ) {
        alert("Please fill all fields");
        return;
    }

    const transaction = {
        title: title.value,
        amount: Number(amount.value),
        type: type.value,
        category: category.value,
        date: date.value
    };

    if (editIndex === -1) {
        transactions.push(transaction);
    } else {
        transactions[editIndex] = transaction;
        editIndex = -1;
    }

    localStorage.setItem("transactions", JSON.stringify(transactions));

    form.reset();

    displayTransactions();
});

function displayTransactions() {

    list.innerHTML = "";

    let income = 0;
    let expense = 0;

    let selected = filter.value;

    transactions.forEach((t, index) => {

       const matchesCategory =
    selected === "All" || t.category === selected;

const matchesSearch =
    t.title.toLowerCase().includes(search.value.toLowerCase());

if (!(matchesCategory && matchesSearch))
    return;

        const li = document.createElement("li");

        li.innerHTML = `
        <div>
            <strong>${t.title}</strong><br>
            ₹${t.amount} |
            ${t.type} |
            ${t.category} |
            ${t.date}
        </div>

        <div class="actions">
            <button class="edit" onclick="editTransaction(${index})">
            Edit
            </button>

            <button class="delete" onclick="deleteTransaction(${index})">
            Delete
            </button>
        </div>
        `;

        list.appendChild(li);

        if (t.type === "Income")
            income += t.amount;
        else
            expense += t.amount;
    });

    incomeEl.innerText = "₹" + income;
    expenseEl.innerText = "₹" + expense;
    balanceEl.innerText = "₹" + (income - expense);
}

function deleteTransaction(index) {

    transactions.splice(index, 1);

    localStorage.setItem(
        "transactions",
        JSON.stringify(transactions)
    );

    displayTransactions();
}

function editTransaction(index) {

    const t = transactions[index];

    title.value = t.title;
    amount.value = t.amount;
    type.value = t.type;
    category.value = t.category;
    date.value = t.date;

    editIndex = index;
}

filter.addEventListener("change", displayTransactions);
search.addEventListener("input", displayTransactions);