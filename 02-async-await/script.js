// Section 1.0

// let url = "https://raw.githubusercontent.com/kunxin-chor/data-files-and-stuff/master/fruits.txt";

// // Define an async function
// async function loadData() {
//     // Using await to wait for the axios.get() promise to resolve
//     let response = await axios.get(url);
//     console.log(response);
//     console.log(response.data);
//     return response.data;
// }

// // Call the function
// loadData();

// console.log("A");
// console.log("B");

// Section 2.0


// let url1 = "https://raw.githubusercontent.com/kunxin-chor/data-files-and-stuff/master/fruits.txt";
// let url2 = "https://raw.githubusercontent.com/kunxin-chor/data-files-and-stuff/master/fruits.txt";

// async function fetchData() {
//     let data1 = await axios.get(url1);
//     let data2 = await axios.get(url2);
//     console.log(data1, data2);
// }

// axios.get(url1)
//     .then(data1 => {
//         return axios.get(url2).then(data2 => {
//             console.log(data1, data2);
//         });
//     });

// Section 3.0
async function loadData() {
    try {
        let response = await axios.get(url);
        console.log(response.data);
    } catch (error) {
        console.error('Error fetching data:', error);
    }
}

loadData();