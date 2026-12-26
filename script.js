const $ = (id) => document.getElementById(id);

let logoData = "";
let photoData = "";
const cards = [];

function readFile(input, cb) {
  const file = input.files[0];
  if (!file) return cb("");
  const reader = new FileReader();
  reader.onload = () => cb(reader.result);
  reader.readAsDataURL(file);
}

function esc(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function currentData() {
  return {
    company: $("company").value,
    color: $("color").value,
    address: $("address").value,
    phone: $("phone").value,
    name: $("name").value,
    role: $("role").value,
    empId: $("empId").value,
    logo: logoData,
    photo: photoData,
  };
}

function buildFront(d) {
  const el = document.createElement("div");
  el.className = "card front";
  el.innerHTML = `
    <div class="logo">${d.logo ? `<img src="${d.logo}" alt="">` : ""}</div>
    ${d.photo ? `<img class="photo" src="${d.photo}" alt="">` : `<div class="photo"></div>`}
    <div class="name">${esc(d.name)}</div>
    <div class="role">${esc(d.role)}</div>
    <div class="id">ID: ${esc(d.empId)}</div>
    <div class="band" style="background:${d.color}">${esc(d.company)}</div>
  `;
  return el;
}

function buildBack(d) {
  const el = document.createElement("div");
  el.className = "card back";
  el.innerHTML = `
    <div class="qr"></div>
    <div class="found">If found, please return to:</div>
    <div class="addr">${esc(d.address)}</div>
    <div class="phone">${esc(d.phone)}</div>
    <div class="band" style="background:${d.color}"></div>
  `;
  new QRCode(el.querySelector(".qr"), {
    text: `${d.company}\n${d.name}\n${d.role}\nID: ${d.empId}`,
    width: 300,
    height: 300,
    correctLevel: QRCode.CorrectLevel.M,
  });
  return el;
}

function renderPreview() {
  const d = currentData();
  $("preview").replaceChildren(buildFront(d), buildBack(d));
}

function renderSheet() {
  $("sheet").replaceChildren(
    ...cards.flatMap((d) => [buildFront(d), buildBack(d)])
  );
}

["company", "color", "address", "phone", "name", "role", "empId"]
  .forEach((id) => $(id).addEventListener("input", renderPreview));

$("logo").addEventListener("change", (e) =>
  readFile(e.target, (data) => { logoData = data; renderPreview(); }));

$("photo").addEventListener("change", (e) =>
  readFile(e.target, (data) => { photoData = data; renderPreview(); }));

$("addBtn").addEventListener("click", () => {
  cards.push(currentData());
  renderSheet();
});

$("clearBtn").addEventListener("click", () => {
  cards.length = 0;
  renderSheet();
});

$("printBtn").addEventListener("click", () => window.print());

renderPreview();
