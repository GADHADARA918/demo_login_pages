const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/login", (req, res) => {
    console.log(req.body);

    res.send("Login Request Received");
});

app.listen(5000, () => {
    console.log("Server Running on http://localhost:5000");
});

