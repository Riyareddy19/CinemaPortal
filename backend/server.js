const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

const movieRoutes = require("./routes/movieRoutes");
app.use("/api/movies", movieRoutes);

app.listen(8080, () => {
    console.log("Server running on port 8080");
});