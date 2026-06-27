// This function filters the student table based on what you type in the search bar
document.getElementById('searchBar').addEventListener('keyup', function() {
    let filter = this.value.toLowerCase();
    let rows = document.querySelectorAll('#marksTable tbody tr');

    rows.forEach(function(row) {
        // Look at the second column (index 1) which holds the Student's Name
        let studentName = row.getElementsByTagName('td')[1].textContent.toLowerCase();
        
        // If the name matches the search, show the row; otherwise, hide it
        if (studentName.includes(filter)) {
            row.style.display = '';
        } else {
            row.style.display = 'none';
        }
    });
});