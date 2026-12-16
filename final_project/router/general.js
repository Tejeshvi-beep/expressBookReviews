
const express = require("express");
const axios = require("axios");

let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;

const public_users = express.Router();

// Register a new user
public_users.post("/register", (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            message: "Username and password are required"
        });
    }

    if (users.some(user => user.username === username)) {
        return res.status(400).json({
            message: "User already exists"
        });
    }

    users.push({ username, password });

    return res.status(200).json({
        message: "User successfully registered. Now you can login"
    });
});

// Get all books
public_users.get("/", function (req, res) {
    return res.status(200).json(books);
});

// Get book details based on ISBN
public_users.get("/isbn/:isbn", function (req, res) {
    const isbn = req.params.isbn;

    if (books[isbn]) {
        return res.status(200).json(books[isbn]);
    }

    return res.status(404).json({
        message: "Book not found"
    });
});

// Get books based on author
public_users.get("/author/:author", function (req, res) {
    const author = req.params.author;

    const result = Object.values(books).filter(
        book => book.author.toLowerCase() === author.toLowerCase()
    );

    return res.status(200).json(result);
});

// Get books based on title
public_users.get("/title/:title", function (req, res) {
    const title = req.params.title;

    const result = Object.values(books).filter(
        book => book.title.toLowerCase() === title.toLowerCase()
    );

    return res.status(200).json(result);
});

// Get book review
public_users.get("/review/:isbn", function (req, res) {
    const isbn = req.params.isbn;

    if (books[isbn]) {
        return res.status(200).json(books[isbn].reviews);
    }

    return res.status(404).json({
        message: "Book not found"
    });
});

// ==========================================
// Asynchronous Book Retrieval Using Axios
// ==========================================

const BASE_URL = "http://localhost:5000";

// Task 10: Get all books using async/await
async function getAllBooks() {
    try {
        const response = await axios.get(`${BASE_URL}/`);
        console.log("All Books:", response.data);
        return response.data;
    } catch (error) {
        console.error(error.message);
        throw error;
    }
}

// Task 11: Get book by ISBN using Promises
function getBookByISBN(isbn) {
    return axios.get(
        `${BASE_URL}/isbn/${encodeURIComponent(isbn)}`
    )
    .then(response => {
        console.log("Book by ISBN:", response.data);
        return response.data;
    })
    .catch(error => {
        console.error(error.message);
        throw error;
    });
}

// Task 12: Get books by author using async/await
async function getBooksByAuthor(author) {
    try {
        const response = await axios.get(
            `${BASE_URL}/author/${encodeURIComponent(author)}`
        );

        console.log("Books by Author:", response.data);
        return response.data;
    } catch (error) {
        console.error(error.message);
        throw error;
    }
}

// Task 13: Get books by title using async/await
async function getBooksByTitle(title) {
    try {
        const response = await axios.get(
            `${BASE_URL}/title/${encodeURIComponent(title)}`
        );

        console.log("Books by Title:", response.data);
        return response.data;
    } catch (error) {
        console.error(error.message);
        throw error;
    }
}

// Export router and asynchronous functions
module.exports.general = public_users;
module.exports.getAllBooks = getAllBooks;
module.exports.getBookByISBN = getBookByISBN;
module.exports.getBooksByAuthor = getBooksByAuthor;
module.exports.getBooksByTitle = getBooksByTitle;
