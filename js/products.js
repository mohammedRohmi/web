let products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 1200 },
  { id: 2, name: "Phone", category: "Electronics", price: 800 },
  { id: 3, name: "T-Shirt", category: "Clothing", price: 30 },
];

let editId = null;

const table = document.getElementById("productTable");
const search = document.getElementById("search");
const filter = document.getElementById("filter");

const modal = document.getElementById("modal");
const formTitle = document.getElementById("formTitle");
const nameInput = document.getElementById("name");
const categoryInput = document.getElementById("category");
const priceInput = document.getElementById("price");

const addBtn = document.getElementById("addBtn");
const saveBtn = document.getElementById("saveBtn");
const cancelBtn = document.getElementById("cancelBtn");

function render(list) {
  table.innerHTML = "";
  list.forEach((p) => {
    table.innerHTML += `
      <tr>
        <td>${escapeHtml(p.name)}</td>
        <td>${escapeHtml(p.category)}</td>
        <td>$${Number(p.price)}</td>
        <td>
          <button class="action-btn" type="button" onclick="editProduct(${p.id})">✏️ Edit</button>
          <button class="action-btn" type="button" onclick="deleteProduct(${p.id})">🗑️ Delete</button>
        </td>
      </tr>
    `;
  });
}

function applyFilters() {
  const q = search.value.trim().toLowerCase();
  const cat = filter.value;

  let result = products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q);

    const matchCategory = !cat || p.category === cat;

    return matchSearch && matchCategory;
  });

  render(result);
}

function openForm(mode) {
  modal.style.display = "flex";

  if (mode === "add") {
    editId = null;
    formTitle.textContent = "Add Product";
    nameInput.value = "";
    categoryInput.value = "";
    priceInput.value = "";
  }
}

function closeForm() {
  modal.style.display = "none";
}

function saveProduct() {
  const name = nameInput.value.trim();
  const category = categoryInput.value.trim();
  const price = priceInput.value;

  if (!name || !category || price === "" || Number(price) < 0) {
    alert("Please fill all fields correctly.");
    return;
  }

  if (editId !== null) {
    const p = products.find((x) => x.id === editId);
    if (!p) return;

    p.name = name;
    p.category = category;
    p.price = Number(price);
  } else {
    products.push({
      id: Date.now(),
      name,
      category,
      price: Number(price),
    });
  }

  closeForm();
  applyFilters(); // يطبق البحث/الفلتر بعد التعديل
}

window.editProduct = function (id) {
  const p = products.find((x) => x.id === id);
  if (!p) return;

  editId = id;
  formTitle.textContent = "Edit Product";
  nameInput.value = p.name;
  categoryInput.value = p.category;
  priceInput.value = p.price;

  modal.style.display = "flex";
};

window.deleteProduct = function (id) {
  const ok = confirm("Delete this product?");
  if (!ok) return;

  products = products.filter((x) => x.id !== id);
  applyFilters();
};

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
saveBtn.addEventListener("click", saveProduct);
cancelBtn.addEventListener("click", closeForm);

search.addEventListener("input", applyFilters);
filter.addEventListener("change", applyFilters);

// إغلاق المودال عند الضغط على الخلفية
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeForm();
});

// أول رندر
applyFilters();
