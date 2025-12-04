const tutors = [
  { name: "Bùi Thị Phương Thảo", subject: "Hóa học", price: 200, city: "Hà Nội" },
  { name: "Bùi Khôi Nguyên", subject: "Hóa học", price: 450, city: "Hà Nội" },
  { name: "Phạm Thúy Lâm Hà", subject: "Vật lý", price: 200, city: "Hà Nội" },
  { name: "Lê Tiến Đạt", subject: "Vật lý", price: 200, city: "Hà Nội" },
  { name: "Nguyễn Mạnh Hiển", subject: "Tiếng Anh", price: 300, city: "Hà Nội" },
  { name: "Nguyễn Xuân Hưng", subject: "Toán học", price: 400, city: "Hà Nội" }
];

function renderList(list) {
  const ul = document.getElementById("tutor-list");
  ul.innerHTML = "";
  list.forEach(t => {
    const li = document.createElement("li");
    li.className = "tutor";
    li.innerHTML = `
      <div class="name">${t.name}</div>
      <div class="info">Môn: ${t.subject}</div>
      <div class="info">Giá: ${t.price}k / giờ</div>
      <div class="info">Khu vực: ${t.city}</div>
    `;
    ul.appendChild(li);
  });
}

function applyFilters() {
  const subj = document.getElementById("filter-subject").value;
  const priceSel = document.getElementById("filter-price").value;
  let filtered = tutors.filter(t => {
    if (subj && t.subject !== subj) return false;
    if (priceSel) {
      if (priceSel === "<=200" && t.price > 200) return false;
      if (priceSel === "200-300" && (t.price < 200 || t.price > 300)) return false;
      if (priceSel === ">300" && t.price <= 300) return false;
    }
    return true;
  });
  renderList(filtered);
}

document.getElementById("btn-filter").addEventListener("click", applyFilters);

renderList(tutors);
