const axios = require('axios');
const request = require('request'); // For callback-based request in Task 10

const baseURL = 'http://localhost:3000';

// Task 10: Get all books - Using async callback function
function getAllBooksCallback() {
  request.get(baseURL, (error, response, body) => {
    if (!error && response.statusCode === 200) {
      console.log('Task 10 - All Books (Callback):', JSON.parse(body));
    } else {
      console.error('Task 10 Error:', error || `Status Code: ${response.statusCode}`);
    }
  });
}

// Task 11: Search by ISBN - Using Promises
function getBookByISBN(isbn) {
  axios.get(`${baseURL}/isbn/${isbn}`)
    .then(response => {
      console.log('Task 11 - Book by ISBN (Promises):', response.data);
    })
    .catch(error => {
      console.error('Task 11 Error:', error.message);
    });
}

// Task 12: Search by Author - Using Async/Await
async function getBooksByAuthor(author) {
  try {
    const response = await axios.get(`${baseURL}/author/${author}`);
    console.log('Task 12 - Books by Author (Async/Await):', response.data);
  } catch (error) {
    console.error('Task 12 Error:', error.message);
  }
}

// Task 13: Search by Title - Using Async/Await
async function getBooksByTitle(title) {
  try {
    const response = await axios.get(`${baseURL}/title/${title}`);
    console.log('Task 13 - Books by Title (Async/Await):', response.data);
  } catch (error) {
    console.error('Task 13 Error:', error.message);
  }
}

// Run tests (comment out as needed for individual screenshots)
getAllBooksCallback();
getBookByISBN('12345Book');
getBooksByAuthor('Elon Musk');
getBooksByTitle('Getting started with MERN');