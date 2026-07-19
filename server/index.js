const express = require('express');
const cors = require("cors");
const app = express(); 
const ConnectToMongoDb = require('./DB');
ConnectToMongoDb();
const PORT =7300;
app.use(express.json());
app.use(cors());

app.use("/user", require("./Router/user"));
app.use("/pet", require("./Router/pet"));
app.use("/schedule", require("./Router/schedule"));
app.use("/blog", require("./Router/blog"));
app.use("/adoption", require("./Router/adoption"));
app.use("/category", require("./Router/category"));
app.use("/appointment", require("./Router/appointment"));
app.use("/feedback", require("./Router/feedback"));
app.use("/report", require("./Router/Report"));
app.use("/enquiry", require("./Router/enquiry"));





app.use("/upload", express.static('./uploads'))


app.listen(PORT, ()=> {
    console.log(`Server is running on port ${PORT}`);
})