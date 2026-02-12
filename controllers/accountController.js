const Account = require("../models/Account");

// Create Account
exports.createAccount = async (req, res) => {
  try {
    const account = new Account(req.body);
    await account.save();
    res.status(201).json({ message: "Account Created Successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Check Balance
exports.checkBalance = async (req, res) => {
  const { accountNumber, cardPin } = req.body;

  const account = await Account.findOne({ accountNumber, cardPin });

  if (!account) {
    return res.status(400).json({ message: "Invalid Account Details" });
  }

  res.json({ balance: account.balance });
};

// Deposit
exports.deposit = async (req, res) => {
  const { accountNumber, amount } = req.body;

  const account = await Account.findOne({ accountNumber });

  if (!account) {
    return res.status(400).json({ message: "Account Not Found" });
  }

  account.balance += amount;
  await account.save();

  res.json({ message: "Deposit Successful", balance: account.balance });
};

// Withdraw
exports.withdraw = async (req, res) => {
  const { accountNumber, amount } = req.body;

  const account = await Account.findOne({ accountNumber });

  if (!account) {
    return res.status(400).json({ message: "Account Not Found" });
  }

  if (account.balance < amount) {
    return res.status(400).json({ message: "Insufficient Balance" });
  }

  account.balance -= amount;
  await account.save();

  res.json({ message: "Withdraw Successful", balance: account.balance });
};
