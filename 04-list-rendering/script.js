async function loadData() {
    let response = await axios.get("books.json");
    let books = response.data;

    let outputDiv = document.querySelector("#output");

    // Create a list element
    let ul = document.createElement("ul");
    outputDiv.appendChild(ul);

    // Loop through the books using for...of
    for (let book of books) {
        let li = document.createElement("li");
        li.innerHTML = `<strong>${book.title}</strong> by ${book.author} - ${book.pages} pages`;
        ul.appendChild(li);
    }
}

// Call the function
loadData();