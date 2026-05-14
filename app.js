// Store all BookInformation under one key in local storage
const STORAGE_KEY = 'studentBookInformation';

// Get references to DOM elements
const bookForm = document.getElementById('bookForm');
const booksTableBody = document.getElementById('booksTableBody');
const message = document.getElementById('message');
const clearAllBtn = document.getElementById('clearAllBtn');

// Load books from local storage and display them
loadBooksOnPageLoad();

bookForm.addEventListener('submit', function(event) {
    event.preventDefault();
    const bookName = document.getElementById('bookName').value.trim();
    const ISBN = document.getElementById('ISBN').value.trim();
    const bookAuthor = document.getElementById('bookAuthor').value.trim();
    const yearOfPublication = document.getElementById('yearOfPublication').value.trim();

    //Input validation
    if (!bookName || !ISBN || !yearOfPublication || !bookAuthor) {
        showMessage('Please fill in all fields.', 'error');
        return;
    }

    const bookInformation = getBookInformation();

    // Create object for new book entry
    const newRecord = {
        id: Date.now(),
        name: bookName,
        ISBN: ISBN,
        bookAuthor: bookAuthor,
        yearOfPublication: yearOfPublication
    };

    //Add new record to BookInformation array and save to local storage
    bookInformation.push(newRecord);
    saveBookInformation(bookInformation);
    renderBookInformation();
    bookForm.reset();
    showMessage('1 Book has been added to the list!', 'success');
});

// Clear all BookInformation from local storage and update display
clearAllBtn.addEventListener('click', function() {
    const bookInformation = getBookInformation();

    if (bookInformation.length === 0) {
        showMessage('No books to clear quite yet :)', 'error');
        return;
    }

    localStorage.removeItem(STORAGE_KEY);
    renderBookInformation();
    showMessage('All Books cleared successfully!', 'success');
});

//retrieve BookInformation from local storage
function getBookInformation() {
    const savedBookInformation = localStorage.getItem(STORAGE_KEY);
    return savedBookInformation ? JSON.parse(savedBookInformation) : [];
}

//save BookInformation to local storage
function saveBookInformation(BookInformation) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(BookInformation));
}

//display BookInformation in the table
function renderBookInformation() {
    const BookInformation = getBookInformation();
    
    if (BookInformation.length === 0) {
        booksTableBody.innerHTML = '<tr><td colspan="5">No books available.</td></tr>';
        return;
    }   

    booksTableBody.innerHTML = BookInformation
        .map(function (record) {
            return `
            <tr>
                <td>${record.name}</td>
                <td>${record.ISBN}</td>
                <td>${record.bookAuthor}</td>
                <td>${record.yearOfPublication}</td>
                <td><button class="delete-btn" data-id="${record.id}">Delete</button></td>
            </tr>
            `;
        })
        .join('');

    //Delete a specific book entry
    const deleteButtons = document.querySelectorAll('.delete-btn');
    deleteButtons.forEach(function(button) {
        button.addEventListener('click', function() {
            deleteBookInformation(Number(button.dataset.id));
        });
    });
}

//Delete book by ID
function deleteBookInformation(recordid) {
    const BookInformation = getBookInformation();
    const updatedBookInformation = BookInformation.filter(function(record) {
        return record.id !== recordid;
    });
    saveBookInformation(updatedBookInformation);
    renderBookInformation();
    showMessage('Book deleted successfully!', 'success');
}

//Load books when page loads
function loadBooksOnPageLoad() {
    renderBookInformation();
}

//Show feedback message to user
function showMessage(text, type) {
    message.textContent = text;
    message.className = `message ${type}`;
}