function MongoDB() {
  let TotalProducts = [];
  let ItemsAlreadyDeleted = [];

  return {
    getProductInfo: () => TotalProducts,

    InsertOne: (product) => TotalProducts.push(product),

    getTotalProductSize: () => TotalProducts.length,

    deleteSingleProduct: (id) => {
      let item = TotalProducts.find(p => p.productId == id);
      ItemsAlreadyDeleted.push(item);
      TotalProducts = TotalProducts.filter(p => p.productId != id);
      return item;
    },

    undoDelete: () => {
      let item = ItemsAlreadyDeleted.pop();
      if (item) TotalProducts.push(item);
    },

    redoDelete: () => {
      let item = TotalProducts.pop();
      if (item) ItemsAlreadyDeleted.push(item);
    }
  };
}

let db = new MongoDB();

// ===== UI Functions =====

function addProduct() {
  let product = {
    productId: document.getElementById("id").value,
    productName: document.getElementById("name").value,
    price: document.getElementById("price").value,
    plan: document.getElementById("plan").value
  };

  db.InsertOne(product);
  showProducts();
}

function showProducts() {
  let data = db.getProductInfo();
  let table = document.getElementById("tableBody");
  table.innerHTML = "";

  data.forEach((p) => {
    table.innerHTML += `
      <tr>
        <td>${p.productId}</td>
        <td>${p.productName}</td>
        <td>${p.price}</td>
        <td>${p.plan}</td>
        <td><button onclick="deleteProduct(${p.productId})">Delete</button></td>
      </tr>
    `;
  });

  document.getElementById("count").innerText = db.getTotalProductSize();
}

function deleteProduct(id) {
  db.deleteSingleProduct(id);
  showProducts();
}

function undo() {
  db.undoDelete();
  showProducts();
}

function redo() {
  db.redoDelete();
  showProducts();
}
