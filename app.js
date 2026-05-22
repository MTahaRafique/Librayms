    function toggleTheme() {
        document.body.classList.toggle("light");
    }

    function addBook() {

        let name = document.getElementById("bookName").value;
        let author = document.getElementById("authorName").value;
        let category = document.getElementById("category").value;
        let id = document.getElementById("bookId").value;
        let quantity = document.getElementById("quantity").value;

        // CHECK EMPTY
        if(name === "" || author === "" || category === "" || id === "" || quantity === "") {
            alert("Please fill all fields");
            return;
        }

        let books = JSON.parse(localStorage.getItem("books")) || [];

        let newBook = {
            name: name,
            author: author,
            category: category,
            id: id,
            quantity: quantity
        };

        books.push(newBook);

        localStorage.setItem("books", JSON.stringify(books));

        alert("Book Added Successfully!");

        document.getElementById("bookName").value = "";
        document.getElementById("authorName").value = "";
        document.getElementById("category").value = "";
        document.getElementById("bookId").value = "";
        document.getElementById("quantity").value = "";
    }










   
    function toggleTheme() {
        document.body.classList.toggle("light");
    }

    function loadDashboard() {

        let books = JSON.parse(localStorage.getItem("books")) || [];
        let issued = JSON.parse(localStorage.getItem("issued")) || [];

        document.getElementById("totalBooks").innerText = books.length;

        document.getElementById("issuedBooks").innerText = issued.length;

        document.getElementById("availableBooks").innerText = books.length - issued.length;
    }

    loadDashboard();















 
    function toggleTheme() {
        document.body.classList.toggle("light");
    }


    function issueBook() {

        let student = document.getElementById("studentName").value;
        let book = document.getElementById("bookName").value;
        let issueDate = document.getElementById("issueDate").value;
        let returnDate = document.getElementById("returnDate").value;

        if(student === "" || book === "" || issueDate === "" || returnDate === "") {
            alert("Please Fill All Fields");
            return;
        }

        let issues = JSON.parse(localStorage.getItem("issues")) || [];

        let newIssue = {
            student,
            book,
            issueDate,
            returnDate
        };

        issues.push(newIssue);

        localStorage.setItem("issues", JSON.stringify(issues));

        alert("Book Issued Successfully!");

        document.getElementById("issueForm").reset();

        loadIssues();
    }

   
    function loadIssues() {

        let issues = JSON.parse(localStorage.getItem("issues")) || [];

        let table = document.getElementById("issueTable");

        table.innerHTML = "";

        issues.forEach((data, index) => {

            table.innerHTML += `
                <tr>

                    <td>${data.student}</td>

                    <td>${data.book}</td>

                    <td>${data.issueDate}</td>

                    <td>${data.returnDate}</td>

                    <td>
                        <button onclick="deleteIssue(${index})"
                        style="
                            background:red;
                            color:white;
                            border:none;
                            padding:8px 10px;
                            border-radius:6px;
                            cursor:pointer;
                        ">
                            Delete
                        </button>
                    </td>

                </tr>
            `;
        });
    }

  
    function deleteIssue(index) {

        let issues = JSON.parse(localStorage.getItem("issues")) || [];

        issues.splice(index, 1);

        localStorage.setItem("issues", JSON.stringify(issues));

        loadIssues();

        alert("Record Deleted");
    }

    loadIssues();














 // THEME TOGGLE
    function toggleTheme(){
        document.body.classList.toggle("light");
    }

    // SHOW REGISTER
    function showRegister(){
        document.getElementById("loginBox").style.display="none";
        document.getElementById("registerBox").style.display="block";
    }

    // SHOW LOGIN
    function showLogin(){
        document.getElementById("registerBox").style.display="none";
        document.getElementById("loginBox").style.display="block";
    }

    // REGISTER FUNCTION
    function register(){

        let name=document.getElementById("regName").value;
        let email=document.getElementById("regEmail").value;
        let pass=document.getElementById("regPass").value;

        if(name=="" || email=="" || pass==""){
            alert("Please fill all fields");
        }
        else{

            localStorage.setItem("username",email);
            localStorage.setItem("password",pass);

            alert("Registration Successful");

            showLogin();
        }
    }

    // LOGIN FUNCTION
    function login(){

        let username=document.getElementById("loginUser").value;
        let password=document.getElementById("loginPass").value;

        let storedUser=localStorage.getItem("username");
        let storedPass=localStorage.getItem("password");

        if(username==storedUser && password==storedPass){

            alert("Login Successful");

            window.location.href="dashboard.html";
        }
        else{
            alert("Invalid Username or Password");
        }
    }


















  function toggleTheme() {
        document.body.classList.toggle("light");
    }

    function loadBooks() {

        let books = JSON.parse(localStorage.getItem("books")) || [];

        let table = document.getElementById("bookTable");

        table.innerHTML = "";

        if(books.length === 0) {

            table.innerHTML = `
                <tr>
                    <td colspan="7" style="text-align:center;">
                        No Books Found
                    </td>
                </tr>
            `;

            return;
        }

        books.forEach((book, index) => {

            table.innerHTML += `
                <tr>

                    <td>${book.id}</td>

                    <td>${book.name}</td>

                    <td>${book.author}</td>

                    <td>${book.category}</td>

                    <td>${book.quantity}</td>

                    <td class="available">Available</td>

                    <td>
                        <button class="btn edit"
                        onclick="editBook(${index})">
                        Edit
                        </button>

                        <button class="btn delete"
                        onclick="deleteBook(${index})">
                        Delete
                        </button>
                    </td>

                </tr>
            `;
        });
    }

    function deleteBook(index) {

        let books = JSON.parse(localStorage.getItem("books")) || [];

        books.splice(index, 1);

        localStorage.setItem("books", JSON.stringify(books));

        loadBooks();

        alert("Book Deleted Successfully!");
    }

   
    function editBook(index) {

        let books = JSON.parse(localStorage.getItem("books")) || [];

        let book = books[index];

        let newName = prompt("Edit Book Name", book.name);

        if(newName != null) {

            book.name = newName;

            localStorage.setItem("books", JSON.stringify(books));

            loadBooks();

            alert("Book Updated Successfully!");
        }
    }

  
    loadBooks();


























    function toggleTheme() {
        document.body.classList.toggle("light");
    }



    function showBooks() {

        document.getElementById("reportBox").style.display = "block";

        document.getElementById("reportTitle").innerHTML = "📚 Total Books Report";

        document.getElementById("reportData").innerHTML = `
            <li>Java Basics</li>
            <li>C++ Guide</li>
            <li>Python Programming</li>
            <li>HTML & CSS</li>
            <li>Database Systems</li>
        `;
    }

    function showIssued() {

        document.getElementById("reportBox").style.display = "block";

        document.getElementById("reportTitle").innerHTML = "📤 Issued Books Report";

        document.getElementById("reportData").innerHTML = `
            <li>Java Basics → Ali</li>
            <li>C++ Guide → Ahmed</li>
            <li>Python Programming → Taha</li>
        `;
    }

    function showReturned() {

        document.getElementById("reportBox").style.display = "block";

        document.getElementById("reportTitle").innerHTML = "📥 Returned Books Report";

        document.getElementById("reportData").innerHTML = `
            <li>HTML & CSS → Returned</li>
            <li>Database Systems → Returned</li>
            <li>Python Basics → Returned</li>
        `;
    }

    function showStudents() {

        document.getElementById("reportBox").style.display = "block";

        document.getElementById("reportTitle").innerHTML = "👨‍🎓 Students Report";

        document.getElementById("reportData").innerHTML = `
            <li>Ali Khan</li>
            <li>Ahmed Raza</li>
            <li>Muhammad Taha</li>
            <li>Usman</li>
        `;
    }



















 
    function toggleTheme() {
        document.body.classList.toggle("light");
    }

   
    function notificationStatus(element) {

        if (element.checked) {
            showMessage("🔔 Notifications Enabled");
        }
        else {
            showMessage("🔕 Notifications Disabled");
        }
    }

    function logoutStatus(element) {

        if (element.checked) {
            showMessage("🔒 Auto Logout Enabled");
        }
        else {
            showMessage("🔓 Auto Logout Disabled");
        }
    }


    function backupData() {

        showMessage("💾 Data Backup Completed Successfully");
    }

   
    function showMessage(text) {

        let box = document.getElementById("messageBox");

        box.style.display = "block";
        box.innerHTML = text;

        setTimeout(function () {
            box.style.display = "none";
        }, 3000);
    }















  function toggleTheme() {

        document.body.classList.toggle("light");
    }

    function addStudent() {

        let name = document.getElementById("studentName").value;

        let roll = document.getElementById("rollNo").value;

        let department = document.getElementById("department").value;

        if(name === "" || roll === "" || department === "") {

            alert("Please Fill All Fields");

            return;
        }

        let students = JSON.parse(localStorage.getItem("students")) || [];

        let student = {

            id: students.length + 1,
            name: name,
            roll: roll,
            department: department
        };

        students.push(student);

        localStorage.setItem("students", JSON.stringify(students));

        alert("Student Added Successfully!");

        document.getElementById("studentName").value = "";
        document.getElementById("rollNo").value = "";
        document.getElementById("department").value = "";

        loadStudents();
    }

   
    function loadStudents() {

        let students = JSON.parse(localStorage.getItem("students")) || [];

        let table = document.getElementById("studentTable");

        table.innerHTML = "";

        students.forEach((student, index) => {

            table.innerHTML += `

                <tr>

                    <td>${student.id}</td>

                    <td>${student.name}</td>

                    <td>${student.roll}</td>

                    <td>${student.department}</td>

                    <td>

                        <button class="edit-btn"
                        onclick="editStudent(${index})">
                            Edit
                        </button>

                        <button class="delete-btn"
                        onclick="deleteStudent(${index})">
                            Delete
                        </button>

                    </td>

                </tr>

            `;
        });
    }


    function deleteStudent(index) {

        let students = JSON.parse(localStorage.getItem("students")) || [];

        students.splice(index, 1);

        localStorage.setItem("students", JSON.stringify(students));

        loadStudents();

        alert("Student Deleted");
    }

    function editStudent(index) {

        let students = JSON.parse(localStorage.getItem("students")) || [];

        let newName = prompt(
            "Enter New Name",
            students[index].name
        );

        if(newName != null) {

            students[index].name = newName;

            localStorage.setItem("students", JSON.stringify(students));

            loadStudents();

            alert("Student Updated");
        }
    }

    loadStudents();
