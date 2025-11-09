const loginBtn = document.getElementById('login-btn');
const logoutBtn = document.getElementById('logout-btn');

if (loginBtn) {
  loginBtn.addEventListener('click', () => {
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    if (username === 'Alfa' && password === 'sanjay01') {
      localStorage.setItem('isLoggedIn', 'true');
      document.getElementById('login-section').style.display = 'none';
      document.getElementById('admin-section').style.display = 'block';
      loadAdminProducts();
    } else {
      document.getElementById('login-error').textContent = 'Invalid credentials';
    }
  });
}

if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('isLoggedIn');
    location.reload();
  });
}

if (localStorage.getItem('isLoggedIn') === 'true') {
  document.getElementById('login-section').style.display = 'none';
  document.getElementById('admin-section').style.display = 'block';
  loadAdminProducts();
}

const addBtn = document.getElementById('add-product');
if (addBtn) {
  addBtn.addEventListener('click', () => {
    const name = document.getElementById('product-name').value;
    const desc = document.getElementById('product-desc').value;
    const img = document.getElementById('product-img').value;
    const link = document.getElementById('product-link').value;

    const product = { name, desc, img, link };
    let products = JSON.parse(localStorage.getItem('products') || '[]');
    products.push(product);
    localStorage.setItem('products', JSON.stringify(products));
    loadAdminProducts();
  });
}

function loadAdminProducts() {
  const container = document.getElementById('admin-product-list');
  if (!container) return;
  const products = JSON.parse(localStorage.getItem('products') || '[]');
  container.innerHTML = '';
  products.forEach((p, i) => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `<img src="${p.img}" alt="${p.name}"><h4>${p.name}</h4><p>${p.desc}</p><button onclick="deleteProduct(${i})">Delete</button>`;
    container.appendChild(div);
  });
}

function deleteProduct(index) {
  let products = JSON.parse(localStorage.getItem('products') || '[]');
  products.splice(index, 1);
  localStorage.setItem('products', JSON.stringify(products));
  loadAdminProducts();
}

const productList = document.getElementById('product-list');
if (productList) {
  const products = JSON.parse(localStorage.getItem('products') || '[]');
  products.forEach(p => {
    const div = document.createElement('div');
    div.className = 'product';
    div.innerHTML = `<img src="${p.img}" alt="${p.name}"><h3>${p.name}</h3><p>${p.desc}</p><a href="${p.link}" target="_blank"><button>Buy Now</button></a>`;
    productList.appendChild(div);
  });
}