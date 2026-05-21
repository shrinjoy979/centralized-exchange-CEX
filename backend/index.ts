const express = require("express");

const app = express();
const PORT = 5000;

const BALANCES = {

}

const ORDERBOOKS = {
    SOL: {},
    BTC: {}
}

app.post("/signup", (req, res) => {
    
});

app.post("/signin", (req, res) => {

});

app.post("/orders" , (req, res) => {
    // matching
});

app.get("/order/:orderId")
app.delete("/order/:orderId")
app.get("/depth/:symbol")
app.get("/orders")
app.get("/fills")

app.get("/balance/usd")

app.listen(PORT, () => {
    console.log(`Server is running on: ${PORT}`)
});
