const JSON_BIN_BASE_URL = "https://api.jsonbin.io/v3";
const JSON_BIN_ID = "REPLACE_WITH_YOUR_JSON_BIN_ID";

let books = [];

function addBook(books, title, author) {
    if (title === "" || author === "") {
        alert("Please provide a title and an author");
        return;
    }

    let book = {
        "id": Math.floor(Math.random() * 10000 + 1),
        "title": title,
        "author": author
    };

    books.push(book);
}

function editBook(books, bookid, title, author) {
    for (let b of books) {
        if (b.id === bookid) {
            b.title = title;
            b.author = author;
            break;
        }
    }
}

function deleteBook(books, bookid) {
    books = books.filter(b => b.id !== bookid);
}

async function loadBooks() {
    const response = await axios.get(`${JSON_BIN_BASE_URL}/b/${JSON_BIN_ID}/latest`);
    return response.data.record;
}

async function saveBooks(books) {
    const response = await axios.put(`${JSON_BIN_BASE_URL}/b/${JSON_BIN_ID}`, books);
    console.log(response.data);
}