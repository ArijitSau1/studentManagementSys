const addBtn = document.getElementById("addBtn");
const studentList = document.getElementById("studentList");

let students = [];

addBtn.addEventListener("click", addStudent);

function addStudent() {

    const name = document.getElementById("name").value;
    const age = document.getElementById("age").value;
    const course = document.getElementById("course").value;

    if(name === "" || age === "" || course === ""){
        alert("Please fill all fields");
        return;
    }

    const student = {
        name: name,
        age: age,
        course: course
    };

    students.push(student);

    displayStudents();

    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
    document.getElementById("course").value = "";
}

function displayStudents(){

    studentList.innerHTML = "";

    students.forEach((student,index)=>{

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>${student.course}</td>
            <td>
                <button class="deleteBtn" onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        `;

        studentList.appendChild(row);

    });
}

function deleteStudent(index){

    students.splice(index,1);

    displayStudents();
}