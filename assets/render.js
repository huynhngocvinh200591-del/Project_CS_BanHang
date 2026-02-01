
const productAPI ='http://localhost:3000/products';
function start(){
    getProduct(function(products){
        console.log(products)
        renderProduct(products);
    });
    handleCreateProduct();
}
start()

function getProduct(callback){
    fetch(productAPI)
    .then(function(response){
        return response.json();
    })
    .then(callback)
}



function deleteProduct(id){
    fetch(productAPI + '/' + id,{
        method: "DELETE",
        headers: {
        "Content-Type": "application/json"
        }
    })
        .then(function(response){
            return response.json();
            
        })
        .then(function(){
            getProduct(function (products) {
                renderProduct(products);
            });
        })
}



function renderProduct(products){
    const listProductBlock = document.querySelector('#List_product');
    var htmls = products.map(function(product){
        return `
            <div class="product">
                <div class="product-table__img">
                  <img src="${product.image}" alt="">
                </div>
                <div class="product-table__name">
                  <h5>${product.name}</h5>
                  <p>${product.SKU}</p>
                </div>
            </div>
            <p>${product.Category}</p>
            <div>$${product.price}</div>
            <div class="product-table__status product-table__status--in-stock">
            In Stock
            </div>
            <div>${product.Inventory}</div>
            <div class="product-table__icon">
                <div class="product-table__edit">
                    <i class="edit__icon fa-regular fa-pen-to-square"></i>
                </div>
                <div onclick="deleteProduct(${product.id})" class="product-table__delete">
                    <i class="delete__icon fa-regular fa-trash-can"></i>
                </div>
            </div>
        `
    });
    listProductBlock.innerHTML = htmls.join('');
}

function createProduct(data, callback){
    fetch(productAPI,{
        method: "POST",
        headers: {
        "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
    })
        .then(function(response){
            return response.json();
            
        })
        .then(callback)
}

// Convert ảnh → base64
function toBase64(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function handleCreateProduct() {
    const form = document.querySelector('.product-form');
    const createBtn = document.querySelector('.product-form__button--primary');

    createBtn.onclick = async function (e) {
        e.preventDefault();

        const name = document.querySelector('input[name="productName"]').value;
        const file = document.querySelector('input[name="image"]').files[0];
        const category = document.querySelector('select[name="category"]').value;
        const price = document.querySelector('input[name="price"]').value;
        const inventory = document.querySelector('input[name="Inventory"]').value;
        const SKU = document.querySelector('input[name="sku"]').value;

        // bắt buộc phải có ảnh
        if (!file) {
            alert("Vui lòng chọn ảnh");
            return;
        }

        // chuyển ảnh sang base64
        const imageBase64 = await toBase64(file);

        const formData = {
            name: name,
            image: imageBase64,
            Category: category,
            price: price,
            Inventory: inventory,
            SKU: SKU
        };

        createProduct(formData, function () {
            getProduct(function (products) {
                renderProduct(products);
            });
        });

        // đóng form
        formAddProduct.classList.add('active_forrm--product');

        // reset form
        form.reset();
    };
}


// function handleCreateProduct(){
//     const createBtn = document.querySelector('.product-form__button--primary');
//     createBtn.onclick = function(){
//         const name = document.querySelector('input[name="productName"]').value;
//         const image = document.querySelector('input[name="image"]').files[0];
//         const category = document.querySelector('select[name="category"]').value;
//         const price = document.querySelector('input[name="price"]').value;
//         const inventory =document.querySelector('input[name="Inventory"]').value;
//         const SKU = document.querySelector('input[name="sku"]').value;
        
//         var formData = {
//             name : name,
//             image: image,
//             Category: category,
//             price: price,
//             Inventory: inventory,
//             SKU: SKU
//         }
//         createProduct(formData, function(){
//             getProduct(function(products){
//                 renderProduct(products);
//             });
//         })
//         formAddProduct.classList.add('active_forrm--product')
//     }
// }


