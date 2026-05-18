const students = [
"Christell Amalia Alban Benalcazar",
"Santiago Gabriel Andrade Miño",
"Melvin Rafael Arica Guerrero",
"Ezequiel Emiliano Camacho Peña",
"Liah Meilyn Casanova Torres",
"Jesiah Fernanda CFharama Guedez",
"Emilia Valentina Cortez Moreira",
"Juan Pablo Fernandez Yungan",
"Andrew Roberto Flores Alava",
"Moises David Garay Parraga",
"Yacser Mathias Gonzales Herrera",
"Kendra Sophia Guette Prieto",
"Nicolas Alexander Hidalgo Rivera",
"Malaquias Otilio Iler Cruz",
"Misael Esaias Jaime Baquerizo",
"Jose Francisco Jimenez Velez",
"Gabriel Jeremias Mestanza Gonzalez",
"Giorgio Enrique Moran Benalcazar",
"Catalina Abigail Moya Litardo",
"Liliana Kamila Muñoz Chacon",
"Jaseneth Valentina Ponce Landazuri",
"Aaron Sebasthian Pulla Lopez",
"Maikel Sebastian Rendiles Vargas",
"Alana Pauleth Riera Leon",
"Nicole Isabella Romero Bustamante",
"Lucca Stevens Ruiz Mieles",
"Patrick Alexander Salazar Martinez",
"Maximiliano Nicolas Sanchez Vulgarin",
"Laura Tacha",
"Eydan Alexander Toala Palma",
"Ammy Milena Vega Asitimbay",
"Leah Fiorella Vega Marshall",
"Jesús David Zambrano Jurado",
"Nohelia Alejandra Zambrano Morgan"
].sort();

let selectedStudent = "";

function loadStudents() {
  const container = document.getElementById("studentButtons");

  students.forEach(student => {
    const btn = document.createElement("button");
    btn.className = "student-btn";
    btn.innerText = student;
    btn.onclick = () => openStudentProfile(student);
    container.appendChild(btn);
  });

  loadRecords();
}

function showScreen(screenId) {
  document.querySelectorAll(".screen").forEach(screen => {
    screen.classList.remove("active");
  });

  document.getElementById(screenId).classList.add("active");
}

function openStudentProfile(student) {
  selectedStudent = student;
  document.getElementById("studentName").innerText = student;
  showScreen("perfil");
}

function saveStudentReport() {
  const date = document.getElementById("reportDate").value;
  const email = document.getElementById("parentEmail").value;
  const reason = document.getElementById("reportReason").value;
  const observation = document.getElementById("reportObservation").value;

  const report = {
    student: selectedStudent,
    date,
    email,
    reason,
    observation
  };

  let records = JSON.parse(localStorage.getItem("studentReports")) || [];
  records.push(report);

  localStorage.setItem("studentReports", JSON.stringify(records));

  alert("Reporte guardado correctamente.");
  loadRecords();
}

function generateStudentPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const date = document.getElementById("reportDate").value;
  const email = document.getElementById("parentEmail").value;
  const reason = document.getElementById("reportReason").value;
  const observation = document.getElementById("reportObservation").value;

  doc.setFontSize(16);
  doc.text("Escuela de Educación Básica Manuela Cañizares", 10, 15);

  doc.setFontSize(12);
  doc.text(`Estudiante: ${selectedStudent}`, 10, 30);
  doc.text(`Fecha: ${date}`, 10, 40);
  doc.text(`Correo: ${email}`, 10, 50);
  doc.text(`Razón: ${reason}`, 10, 60);

  const splitObservation = doc.splitTextToSize(`Observación: ${observation}`, 180);
  doc.text(splitObservation, 10, 75);

  doc.save(`${selectedStudent}_Reporte.pdf`);
}

function loadRecords() {
  const recordsList = document.getElementById("recordsList");
  recordsList.innerHTML = "";

  let records = JSON.parse(localStorage.getItem("studentReports")) || [];

  records.forEach((record, index) => {
    const div = document.createElement("div");
    div.className = "record-card";

    div.innerHTML = `
      <h3>${record.student}</h3>
      <p><strong>Fecha:</strong> ${record.date}</p>
      <p><strong>Correo:</strong> ${record.email}</p>
      <p><strong>Razón:</strong> ${record.reason}</p>
      <p><strong>Observación:</strong> ${record.observation}</p>
      <button onclick="editRecord(${index})">Editar</button>
    `;

    recordsList.appendChild(div);
  });
}

function editRecord(index) {
  let records = JSON.parse(localStorage.getItem("studentReports")) || [];
  const record = records[index];

  selectedStudent = record.student;

  document.getElementById("studentName").innerText = record.student;
  document.getElementById("reportDate").value = record.date;
  document.getElementById("parentEmail").value = record.email;
  document.getElementById("reportReason").value = record.reason;
  document.getElementById("reportObservation").value = record.observation;

  records.splice(index, 1);
  localStorage.setItem("studentReports", JSON.stringify(records));

  showScreen("perfil");
}

window.onload = loadStudents;