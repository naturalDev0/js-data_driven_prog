let url = "https://raw.githubusercontent.com/kunxin-chor/data-files-and-stuff/master/fruits.txt";

// Making a GET request using Axios
axios.get(url).then(function (response) {
    document.querySelector("#output").innerHTML = response.data;
});

console.log("a");
console.log("b");
console.log("c");