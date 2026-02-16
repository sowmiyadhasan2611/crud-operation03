const form = document.getElementById("studentForm");
const list = document.getElementById("studentList");

let editIndex = null;

// Default students (5 names already present)
let students = [
  { name: "Arun", course: "BCA" },
  { name: "Priya", course: "BSc IT" },
  { name: "Rahul", course: "MCA" },
  { name: "Sneha", course: "B.Tech" },
  { name: "Karthik", course: "B.Com" }
];

// Display students on page load
displayStudents();

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const course = document.getElementById("course").value;

  if (editIndex === null) {
    // Add new student
    students.push({ name, course });
  } else {
    // Update existing student
    students[editIndex] = { name, course };
    editIndex = null;
  }

  displayStudents();
  form.reset();
});

function displayStudents() {
  list.innerHTML = "";

  students.forEach((student, index) => {
    list.innerHTML += `
      <tr>
        <td>${student.name}</td>
        <td>${student.course}</td>
        <td>
          <button onclick="editStudent(${index})">Edit</button>
          <button onclick="deleteStudent(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function deleteStudent(index) {
  students.splice(index, 1);
  displayStudents();
}

function editStudent(index) {
  const student = students[index];
  document.getElementById("name").value = student.name;
  document.getElementById("course").value = student.course;
  editIndex = index;
}
