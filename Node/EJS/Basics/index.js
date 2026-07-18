import express from "express";

const app = express();
const port = 3000;

// Set EJS as templating engine (Best Practice: Use 'views' directory for EJS files)
app.set('view engine', 'ejs');

// Serve static files from 'public' directory
app.use(express.static("public"));

// Home route
app.get("/", (req, res) => {
    let messageBody = "";
    const day = new Date().getDay();
    if (day === 0 || day === 6) {
        messageBody = "It's the weekend, time to rest and recharge! 😊";
    } else {
        messageBody = "It's a weekday, time to work hard! 💪";
    }
    res.render("index", { message: messageBody });
});

// Start server
app.listen(port, () => {
    console.log("Server is running on port 3000");
});