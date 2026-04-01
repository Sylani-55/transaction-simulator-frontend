// ==============================
// In-Memory Storage
// ==============================
const cards = {};
const transactions = [];

// ==============================
// SHA-256 PIN Hashing
// ==============================
async function hashPin(pin) {
  const encoder = new TextEncoder();
  const data = encoder.encode(pin);
  const hashBuffer = await crypto.subtle.digest("SHA-256", data);

  return Array.from(new Uint8Array(hashBuffer))
    .map(b => b.toString(16).padStart(2, "0"))
    .join("");
}

// ==============================
// Initialize Default Card
// ==============================
async function init() {
  const hashed = await hashPin("1234");

  cards["4123456789012345"] = {
    cardHolder: "John Doe",
    pinHash: hashed,
    balance: 1000,
    status: "ACTIVE"
  };

  console.log("✅ Default card loaded");
}

init();

// ==============================
// Transaction Processing Logic
// ==============================
async function processTransaction(cardNumber, pin, type, amount) {
  const card = cards[cardNumber];

  if (!card) {
    return { status: "FAILED", respCode: "05", message: "Invalid card" };
  }

  if (card.status !== "ACTIVE") {
    return { status: "FAILED", respCode: "05", message: "Card blocked" };
  }

  const hashedPin = await hashPin(pin);

  if (hashedPin !== card.pinHash) {
    return { status: "FAILED", respCode: "06", message: "Invalid PIN" };
  }

  if (amount <= 0 || isNaN(amount)) {
    return { status: "FAILED", message: "Invalid amount" };
  }

  if (!["withdraw", "topup"].includes(type)) {
    return { status: "FAILED", message: "Invalid transaction type" };
  }

  if (type === "withdraw") {
    if (card.balance < amount) {
      return { status: "FAILED", respCode: "99", message: "Insufficient balance" };
    }
    card.balance -= amount;
  } else {
    card.balance += amount;
  }

  return {
    status: "SUCCESS",
    respCode: "00",
    balance: card.balance
  };
}

// ==============================
// UI Helpers
// ==============================
function showResponse(result) {
  const responseDiv = document.getElementById("response");

  if (result.status === "SUCCESS") {
    responseDiv.className = "success";
    responseDiv.innerHTML = `✅ Transaction Successful <br> Balance: ₹${result.balance}`;
  } else {
    responseDiv.className = "error";
    responseDiv.innerHTML = `❌ ${result.message}`;
  }
}

// ==============================
// Handle Transaction Form
// ==============================
document.getElementById("transactionForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const cardNumber = document.getElementById("cardNumber").value.trim();
  const pin = document.getElementById("pin").value.trim();
  const type = document.getElementById("type").value;
  const amount = parseFloat(document.getElementById("amount").value);

  // Process Transaction
  const result = await processTransaction(cardNumber, pin, type, amount);

  // Log Transaction
  transactions.push({
    transactionId: Date.now(),
    cardNumber,
    type,
    amount,
    status: result.status,
    timestamp: new Date()
  });

  // Show UI Response
  showResponse(result);

  // Reset form (better UX)
  document.getElementById("transactionForm").reset();
});

// ==============================
// Get Balance
// ==============================
function getBalance() {
  const cardNumber = document.getElementById("balanceCard").value.trim();
  const resultDiv = document.getElementById("balanceResult");

  const card = cards[cardNumber];

  if (!card) {
    resultDiv.innerHTML = "❌ Card not found";
    return;
  }

  resultDiv.innerHTML = `💰 Current Balance: ₹${card.balance}`;
}

// ==============================
// Get Transaction History
// ==============================
function getTransactions() {
  const cardNumber = document.getElementById("historyCard").value.trim();
  const table = document.getElementById("historyTable");

  table.innerHTML = "";

  const filtered = transactions.filter(t => t.cardNumber === cardNumber);

  if (filtered.length === 0) {
    table.innerHTML = `<tr><td colspan="5">No transactions found</td></tr>`;
    return;
  }

  filtered.forEach(t => {
    const row = `
      <tr>
        <td>${t.transactionId}</td>
        <td>${t.type.toUpperCase()}</td>
        <td>₹${t.amount}</td>
        <td>${t.status}</td>
        <td>${new Date(t.timestamp).toLocaleString()}</td>
      </tr>
    `;
    table.innerHTML += row;
  });
}