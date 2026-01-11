let customers = [
  { id: 1, name: "Ahmed Ali", email: "ahmed@mail.com", status: "Active" },
  { id: 2, name: "Sarah Omar", email: "sarah@mail.com", status: "Active" },
  { id: 3, name: "Khaled Noor", email: "khaled@mail.com", status: "Blocked" },
];

let editId = null;

/* Elements */
const table = document.getElementById("customerTable");
const search = document.getElementById("search");
const filter = document.getElementById("filter");

const modal = document.getElementById("modal");
const formTitle = document.getElementById("formTitle");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const statusInput = document.getElementById("status");

const addBtn = document.getElementById("addBtn");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

/* Render */
function render(list) {
  table.innerHTML = "";

  list.forEach(c => {
    table.innerHTML += `
      <tr>
        <td>${escapeHtml(c.name)}</td>
        <td>${escapeHtml(c.email)}</td>
        <td>${escapeHtml(c.status)}</td>
        <td>
          <button class="action-btn" onclick="editCustomer(${c.id})">✏️ Edit</button>
          <button class="action-btn" onclick="deleteCustomer(${c.id})">🗑️ Delete</button>
        </td>
      </tr>
    `;
  });
}

/* Filters */
function applyFilters() {
  const q = search.value.toLowerCase().trim();
  const s = filter.value;

  let result = customers.filter(c => {
    const matchSearch =
      c.name.toLowerCase().includes(q) ||
      c.email.toLowerCase().includes(q);

    const matchStatus = !s || c.status === s;

    return matchSearch && matchStatus;
  });

  render(result);
}

/* Modal */
function openForm(mode) {
  modal.style.display = "flex";

  if (mode === "add") {
    editId = null;
    formTitle.textContent = "Add Customer";
    nameInput.value = "";
    emailInput.value = "";
    statusInput.value = "";
  }
}

function closeForm() {
  modal.style.display = "none";
}

/* Save */
function saveCustomer() {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const status = statusInput.value.trim();

  if (!name || !email || !status) {
    alert("Please fill all fields");
    return;
  }

  if (editId !== null) {
    const c = customers.find(x => x.id === editId);
    if (!c) return;

    c.name = name;
    c.email = email;
    c.status = status;
  } else {
    customers.push({
      id: Date.now(),
      name,
      email,
      status
    });
  }

  closeForm();
  applyFilters();
}

/* Edit */
window.editCustomer = function (id) {
  const c = customers.find(x => x.id === id);
  if (!c) return;

  editId = id;
  formTitle.textContent = "Edit Customer";

  nameInput.value = c.name;
  emailInput.value = c.email;
  statusInput.value = c.status;

  modal.style.display = "flex";
};

/* Delete */
window.deleteCustomer = function (id) {
  if (!confirm("Delete this customer?")) return;
  customers = customers.filter(x => x.id !== id);
  applyFilters();
};

/* Utils */
function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

/* Events */
addBtn.addEventListener("click", () => openForm("add"));
saveBtn.addEventListener("click", saveCustomer);
cancelBtn.addEventListener("click", closeForm);

search.addEventListener("input", applyFilters);
filter.addEventListener("change", applyFilters);

modal.addEventListener("click", e => {
  if (e.target === modal) closeForm();
});

/* Init */
applyFilters();
