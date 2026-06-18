let students = [];

function showAll() {

    let text = "";

    for (let i = 0; i < students.length; i++) {

        text += students[i];

        text +=
            ` <button onclick="editStudent(${i})">Sửa</button>
          <button onclick="deleteStudent(${i})">Xóa</button><br>`;
    }

    document.getElementById("result").innerHTML = text;
}

function addStudent() {

    let name = document.getElementById("name").value;

    if (name == "") {
        alert("Nhập tên sinh viên");
        return;
    }

    students.push(name);

    document.getElementById("name").value = "";

    showAll();
}

function deleteStudent(index) {

    students.splice(index, 1);

    showAll();
}

function editStudent(index) {

    let newName = prompt("Nhập tên mới", students[index]);

    if (newName != null && newName != "") {
        students[index] = newName;
    }

    showAll();
}

function searchStudent() {

    let keyword =
        document.getElementById("search").value.toLowerCase();

    let text = "";

    for (let i = 0; i < students.length; i++) {

        if (students[i].toLowerCase().includes(keyword)) {

            text += students[i] + "<br>";
        }
    }

    document.getElementById("result").innerHTML = text;
}

function sortStudent() {

    students.sort();

    showAll();
}