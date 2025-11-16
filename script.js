function addStudent() {
  const firstName = document.getElementById("firstName").value.trim();
  const lastName = document.getElementById("lastName").value.trim();
  const birthdate = document.getElementById("birthdate").value;
  const gender = document.querySelector('input[name="gender"]:checked');
  const course = document.getElementById("course").value;
  const consent = document.getElementById("consent").checked;

  if (!firstName || !lastName || !birthdate || !gender || !course) {
    alert("Please complete the form.");
    return;
  }

  if (!consent) {
    alert("Please consent before proceeding");
    return;
  }

  const fullName = `${firstName} ${lastName}`;
  const age = calculateAge(new Date(birthdate));
  const genderValue = gender.value;
  const birthdateFormatted = formatDate(new Date(birthdate));

  const table = document.getElementById("studentTable").getElementsByTagName('tbody')[0];
  const newRow = table.insertRow();
  newRow.innerHTML = `
    <td>${fullName}</td>
    <td>${birthdateFormatted}</td>
    <td>${age}</td>
    <td>${genderValue}</td>
    <td>${course}</td>
  `;

  document.getElementById("studentForm").reset();
}

function calculateAge(birthDate) {
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const m = today.getMonth() - birthDate.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

function formatDate(date) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString(undefined, options);
}

function searchTable() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const table = document.getElementById("studentTable");
  const rows = table.getElementsByTagName("tr");

  for (let i = 1; i < rows.length; i++) {
    const fullNameCell = rows[i].getElementsByTagName("td")[0];
    if (fullNameCell) {
      const textValue = fullNameCell.textContent || fullNameCell.innerText;
      rows[i].style.display = textValue.toLowerCase().includes(input) ? "" : "none";
    }
  }
}
