const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 8000;

app.use(cors()); // allow all origins
app.use(express.json());

let customers = [];
let idCounter = 1;

app.get("/customers", (req, res) => {
  res.json(customers);
});

app.post("/customers", (req, res) => {
  const { name, email, phone } = req.body;

  const newCustomer = {
    id: idCounter++,
    name,
    email,
    phone,
  };

  customers.push(newCustomer);
  res.status(201).json(newCustomer);
});

app.delete("/customers/:id", (req, res) => {
  const id = Number(req.params.id);
  customers = customers.filter((customer) => customer.id !== id);

  res.json({ message: "Customer deleted successfully" });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});