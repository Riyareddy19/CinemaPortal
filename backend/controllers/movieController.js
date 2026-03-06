const db = require("../config/db");

// GET all movies
exports.getMovies = (req, res) => {
    db.query("SELECT * FROM movies", (err, results) => {
        if (err) {
            return res.status(500).json(err);
        }
        res.json(results);
    });
};

// ADD movie
exports.addMovie = (req, res) => {
    const { name, image, releaseDate, ottLink, bookingUrl, ottPlatforms } = req.body;

    const sql = `
        INSERT INTO movies (name, image, releaseDate, ottLink, bookingUrl, ottPlatforms)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(sql, [name, image, releaseDate, ottLink, bookingUrl, ottPlatforms],
        (err, result) => {
            if (err) return res.status(500).json(err);
            res.json({ message: "Movie added successfully" });
        }
    );
};