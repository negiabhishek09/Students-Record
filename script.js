// Import the records data
import { record } from './script2.js';

// Get DOM elements
const studentForm = document.getElementById('studentForm');
const recordList = document.getElementById('recordList');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

// Store all records (combine existing and new ones)
let allRecords = [...record];

// Display records function
function displayRecords(records = allRecords) {
    if (records.length === 0) {
        recordList.innerHTML = '<div class="no-records">No records found</div>';
        return;
    }

    recordList.innerHTML = records.map(record => `
        <div class="record-item">
            <h3>${record.Name}</h3>
            <p><strong>Subject:</strong> ${record.subject}</p>
        </div>
    `).join('');
}

// Handle form submission
studentForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(studentForm);
    const name = formData.get('name');
    const subject = formData.get('subject');
    
    // Add new record
    const newRecord = {
        Name: name,
        subject: subject
    };
    
    allRecords.push(newRecord);
    
    // Display updated records
    displayRecords();
    
    // Reset form
    studentForm.reset();
    
    // Show success message
    alert('Record added successfully!');
});

// Handle search
function performSearch() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    
    if (searchTerm === '') {
        displayRecords();
        return;
    }
    
    const filteredRecords = allRecords.filter(record => 
        record.Name.toLowerCase().includes(searchTerm) ||
        record.subject.toLowerCase().includes(searchTerm)
    );
    
    displayRecords(filteredRecords);
}

// Search button click
searchBtn.addEventListener('click', performSearch);

// Search on Enter key
searchInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        performSearch();
    }
});

// Initialize display
displayRecords();