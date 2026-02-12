const express = require("express");
const router = express.Router();
const accountController = require("../controllers/accountController");

router.get("/", (req, res) => {
  res.json({ message: "Accounts API is Working ✅" });
});

router.post("/create", accountController.createAccount);
router.post("/balance", accountController.checkBalance);
router.post("/deposit", accountController.deposit);
router.post("/withdraw", accountController.withdraw);

module.exports = router;
