const axios = require('axios');

const baseURL = 'http://localhost:3000';

// Helper function to print and separate output
const logResponse = (task, response) => {
  console.log(`\n=== Task ${task} ===`);
  console.log('Status:', response.status);
  console.log('Data:', response.data);
};

// Task 1: Get all books
async function testGetAllBooks() {
  try {
    const response = await axios.get(`${baseURL}/`);
    logResponse(1, response);
  } catch (error) {
    console.error('Task 1 Error:', error.message);
  }
}

// Task 2: Get book by ISBN
async function testGetBookByISBN(isbn = '12345Book') {
  try {
    const response = await axios.get(`${baseURL}/isbn/${isbn}`);
    logResponse(2, response);
  } catch (error) {
    console.error('Task 2 Error:', error.message);
  }
}

// Task 3: Get books by author
async function testGetBooksByAuthor(author = 'Elon Musk') {
  try {
    const response = await axios.get(`${baseURL}/author/${author}`);
    logResponse(3, response);
  } catch (error) {
    console.error('Task 3 Error:', error.message);
  }
}

// Task 4: Get books by title
async function testGetBooksByTitle(title = 'Getting started with MERN') {
  try {
    const response = await axios.get(`${baseURL}/title/${title}`);
    logResponse(4, response);
  } catch (error) {
    console.error('Task 4 Error:', error.message);
  }
}

// Task 5: Get reviews for a book
async function testGetBookReviews(isbn = '12345Book') {
  try {
    const response = await axios.get(`${baseURL}/review/${isbn}`);
    logResponse(5, response);
  } catch (error) {
    console.error('Task 5 Error:', error.message);
  }
}

// Task 6: Register new user
async function testRegisterUser() {
  try {
    const response = await axios.post(`${baseURL}/register`, {
      username: 'testuser',
      password: 'testpass'
    });
    logResponse(6, response);
  } catch (error) {
    console.error('Task 6 Error:', error.message);
  }
}

// Task 7: Login and get token
async function testLogin() {
  try {
    const response = await axios.post(`${baseURL}/login`, {
      username: 'testuser',
      password: 'testpass'
    });
    logResponse(7, response);
    return response.data.accessToken; // Return token for tasks 8 and 9
  } catch (error) {
    console.error('Task 7 Error:', error.message);
  }
}

// Task 8: Add/modify review (authenticated)
async function testAddReview(token, isbn = '12345Book') {
  try {
    const response = await axios.put(
      `${baseURL}/auth/review/${isbn}`,
      { review: 'Great book!' },
      { headers: { Authorization: `Bearer ${token}` } }
    );
    logResponse(8, response);
  } catch (error) {
    console.error('Task 8 Error:', error.message);
  }
}

// Task 9: Delete review (authenticated)
async function testDeleteReview(token, isbn = '12345Book') {
  try {
    const response = await axios.delete(
      `${baseURL}/auth/review/${isbn}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    logResponse(9, response);
  } catch (error) {
    console.error('Task 9 Error:', error.message);
  }
}

// Run all tests sequentially
async function runTests() {
  await testGetAllBooks();
  await testGetBookByISBN();
  await testGetBooksByAuthor();
  await testGetBooksByTitle();
  await testGetBookReviews();
  await testRegisterUser();
  const token = await testLogin();
  if (token) {
    await testAddReview(token);
    await testDeleteReview(token);
  }
}

runTests();