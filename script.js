    class Student {
      constructor(name, dob, email, standard, parentName, mobile) {
        this.name = name;
        this.dob = dob;
        this.email = email;
        this.standard = standard;
        this.parentName = parentName;
        this.mobile = mobile;
      }
    }

    let students = [];

    const studentForm = document.getElementById("studentForm");
    const studentTableBody = document.getElementById("studentTableBody");
    const saveBtn = document.getElementById("saveBtn");
    const resetBtn = document.getElementById("resetBtn");

    studentForm.addEventListener("submit", function (e) {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const dob = document.getElementById("dob").value;
      const email = document.getElementById("email").value;
      const standard = document.getElementById("standard").value;
      const parentName = document.getElementById("parentName").value;
      const mobile = document.getElementById("mobile").value;
      const studentIndex = document.getElementById("studentIndex").value;

      const newStudent = new Student(name, dob, email, standard, parentName, mobile);

      if (studentIndex === "") {
        students.push(newStudent);
      } else {
        students[studentIndex] = newStudent;
      }

      renderTable();
      studentForm.reset();
      document.getElementById("studentIndex").value = "";
      saveBtn.textContent = "Add Student";
    });

    function renderTable() {
      studentTableBody.innerHTML = "";

      if (students.length === 0) {
        studentTableBody.innerHTML =
          '<tr><td colspan="7" class="text-center text-muted">No students added yet</td></tr>';
        return;
      }

      students.forEach((student, index) => {
        const row = document.createElement("tr");

        row.innerHTML = `
          <td>${student.name}</td>
          <td>${student.dob}</td>
          <td>${student.email}</td>
          <td>${student.standard}</td>
          <td>${student.parentName}</td>
          <td>${student.mobile}</td>
          <td>
            <button class="btn btn-sm btn-warning me-2" onclick="editStudent(${index})">Edit</button>
          </td>
        `;

        studentTableBody.appendChild(row);
      });
    }

    function editStudent(index) {
      const student = students[index];
      document.getElementById("name").value = student.name;
      document.getElementById("dob").value = student.dob;
      document.getElementById("email").value = student.email;
      document.getElementById("standard").value = student.standard;
      document.getElementById("parentName").value = student.parentName;
      document.getElementById("mobile").value = student.mobile;
      document.getElementById("studentIndex").value = index;

      saveBtn.textContent = "Update Student";
    }

    resetBtn.addEventListener("click", () => {
      studentForm.reset();
      document.getElementById("studentIndex").value = "";
      saveBtn.textContent = "Add Student";
    });

    renderTable();