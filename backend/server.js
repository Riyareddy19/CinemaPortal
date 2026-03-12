const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const movieRoutes = require("./routes/movieRoutes");
const userRoutes = require("./routes/userRoutes");

app.use("/api/movies", movieRoutes);
app.use("/api/users", userRoutes);

app.listen(8080, () => {
    console.log("Server running on port 8080");
});