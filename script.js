const URL = "http://localhost:3000/students";

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const studentId = document.getElementById("studentId");

const addBtn = document.getElementById("addBtn");
const updateBtn = document.getElementById("updateBtn");
const table = document.getElementById("studentTable");



window.onload = getStudents;



async function getStudents() {
  const res = await fetch(URL);
  const data = await res.json();

  table.innerHTML = "";

  data.forEach(student => {
    table.innerHTML += `
      <tr>
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.email}</td>
        <td>${student.course}</td>
        <td>
          <button class="edit" onclick="editStudent('${student.id}', '${student.name}', '${student.email}', '${student.course}')">Edit</button>
          <button class="delete" onclick="deleteStudent('${student.id}')">Delete</button>
        </td>
      </tr>
    `;
  });
}



addBtn.onclick = async () => {
  if (!nameInput.value || !emailInput.value || !courseInput.value) {
    alert("Fill all fields");
    return;
  }

  const student = {
    name: nameInput.value,
    email: emailInput.value,
    course: courseInput.value
  };

  await fetch(URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(student)
  });

  clearForm();
  getStudents();
};



window.editStudent = function(id, name, email, course) {
  studentId.value = id;
  nameInput.value = name;
  emailInput.value = email;
  courseInput.value = course;

  addBtn.style.display = "none";
  updateBtn.style.display = "inline";
};



updateBtn.onclick = async () => {
  const id = studentId.value;

  const updated = {
    name: nameInput.value,
    email: emailInput.value,
    course: courseInput.value
  };

  await fetch(`${URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updated)
  });

  clearForm();
  getStudents();

  addBtn.style.display = "inline";
  updateBtn.style.display = "none";
};



window.deleteStudent = async function(id) {
  if (confirm("Delete this student?")) {
    await fetch(`${URL}/${id}`, {
      method: "DELETE"
    });

    getStudents();
  }
};



function clearForm() {
  nameInput.value = "";
  emailInput.value = "";
  courseInput.value = "";
  studentId.value = "";
}