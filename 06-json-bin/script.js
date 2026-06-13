document.addEventListener("DOMContentLoaded", async function() {
    books = await loadBooks();
    renderList();
});

// Add Book
let addBtn = document.querySelector("#addBtn");
addBtn.addEventListener("click", function() {
    let title = document.querySelector("#title").value;
    let author = document.querySelector("#author").value;
    addBook(books, title, author);
    renderList();
});

// Save Books
let saveBtn = document.querySelector("#saveBtn");
saveBtn.addEventListener("click", function() {
    saveBooks(books);
});

// Render the Book List
function renderList() {
    let bookListDiv = document.querySelector("#bookList");
    bookListDiv.innerHTML = "";

    for (let b of books) {
        let li = document.createElement("li");
        li.innerHTML = `${b.title} (${b.author}) `;

        let editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.addEventListener("click", function() {
            let title = prompt("Enter the new title");
            let author = prompt("Enter the new author");
            editBook(books, b.id, title, author);
            renderList();
        });

        let deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", function() {
            deleteBook(books, b.id);
            renderList();
        });

        li.appendChild(editButton);
        li.appendChild(deleteButton);
        bookListDiv.appendChild(li);
    }
}