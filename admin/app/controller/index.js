import Product from "./../model/product.js";
import ApiServices from "./../services/apiServices.js";
import Validation from "./../model/validation.js";

const api = new ApiServices();
const validation = new Validation();

export const getEle = (id) => {
  return document.getElementById(id);
};

/** RESET INPUT FORM */
const resetForm = () => {
  getEle("productForm").reset();
};

/** RESET VALIDATION MESSAGE */
const resetValidation = () => {
  const validationMess = document.getElementsByClassName("validation");
  for (let i = 0; i < validationMess.length; i++) {
    const validation = validationMess[i];
    validation.style.display = "none";
    validation.innerHTML = "";
  }
};

/** GET PRODUCT LIST FROM MOCKAPI */
const getListProduct = () => {
  const promise = api.getListProductApi();

  promise
    .then((result) => {
      renderProduct(result.data);
    })
    .catch((error) => {
      console.log(error);
    });
};

getListProduct();

//** VALIDATION CONDITIONS */
const getProductInfo = (id = "") => {
  const name = getEle("productName").value;
  const type = getEle("productType").value;
  const price = getEle("productPrice").value;
  const screen = getEle("productScreen").value;
  const backCamera = getEle("productBackCamera").value;
  const frontCamera = getEle("productFrontCamera").value;
  const img = getEle("productImage").value;
  const desc = getEle("productDesc").value;

  let isValid = true;

  // NAME
  isValid &=
    validation.checkEmpty(
      name,
      "nameValidation",
      "(*) Vui lòng nhập tên sản phẩm"
    ) &&
    validation.checkProductName(
      name,
      "nameValidation",
      "(*) Vui lòng nhập tên sản phẩm không dấu"
    ) &&
    validation.checkLenght(
      name,
      "nameValidation",
      "(*) Vui lòng nhập từ 5-80 kí tự",
      5,
      80
    );

  // TYPE
  isValid &= validation.checkOption(
    "productType",
    "typeValidation",
    "(*) Vui lòng chọn loại sản phẩm"
  );

  // PRICE
  isValid &=
    validation.checkEmpty(
      price,
      "priceValidation",
      "(*) Vui lòng nhập giá sản phẩm"
    ) &&
    validation.checkCharacterNumber(
      price,
      "priceValidation",
      "(*) Vui lòng giá hợp lệ"
    ) &&
    validation.checkMinMax(
      price,
      "priceValidation",
      "(*) Nhập giá từ 1.000.000 - 100.000.000",
      1000000,
      100000000
    );

  // SCREEN
  isValid &=
    validation.checkEmpty(
      screen,
      "screenValidation",
      "(*) Vui lòng nhập thông tin màn hình"
    ) &&
    validation.checkCharacterString(
      screen,
      "screenValidation",
      "(*) Vui lòng chỉ nhập kí tự hợp lệ"
    ) &&
    validation.checkLenght(
      screen,
      "screenValidation",
      "(*) Vui lòng nhập từ 3-50 kí tự",
      3,
      50
    );

  // BACK CAMERA
  isValid &=
    validation.checkEmpty(
      backCamera,
      "backCameraValidation",
      "(*) Vui lòng nhập thông tin camera sau"
    ) &&
    validation.checkCharacterString(
      backCamera,
      "backCameraValidation",
      "(*) Vui lòng chỉ nhập kí tự hợp lệ"
    ) &&
    validation.checkLenght(
      backCamera,
      "backCameraValidation",
      "(*) Vui lòng nhập từ 3-50 kí tự",
      3,
      50
    );

  // FRONT CAMERA
  isValid &=
    validation.checkEmpty(
      frontCamera,
      "frontCameraValidation",
      "(*) Vui lòng nhập thông tin camera trước"
    ) &&
    validation.checkCharacterString(
      frontCamera,
      "frontCameraValidation",
      "(*) Vui lòng chỉ nhập kí tự hợp lệ"
    ) &&
    validation.checkLenght(
      frontCamera,
      "frontCameraValidation",
      "(*) Vui lòng nhập từ 3-50 kí tự",
      3,
      50
    );

  // IMG
  isValid &=
    validation.checkEmpty(
      img,
      "imgValidation",
      "(*) Vui lòng nhập link hình sản phẩm"
    ) &&
    validation.checkImgUrl(
      img,
      "imgValidation",
      "(*) Vui lòng nhập URL hợp lệ"
    );

  // DESC
  isValid &=
    validation.checkEmpty(
      desc,
      "descValidation",
      "(*) Vui lòng nhập mô tả sản phẩm"
    ) &&
    validation.checkCharacterString(
      desc,
      "descValidation",
      "(*) Vui lòng chỉ nhập kí tự hợp lệ"
    ) &&
    validation.checkLenght(
      desc,
      "descValidation",
      "(*) Vui lòng nhập từ 10-300 kí tự",
      10,
      300
    );

  if (!isValid) return null;

  const product = new Product(
    id,
    name,
    price,
    screen,
    backCamera,
    frontCamera,
    img,
    desc,
    type
  );

  return product;
};

/** RENDER PRODUCT TABLE */
const renderProduct = (data) => {
  let contentHTML = ``;
  for (let i = 0; i < data.length; i++) {
    const product = data[i];

    let typeConvert = "";
    switch (product.type) {
      case "type1":
        typeConvert = "Iphone";
        break;
      case "type2":
        typeConvert = "Samsung";
        break;
    }

    contentHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${product.name}</td>
        <td>${product.price}</td>
        <td>${product.screen}</td>
        <td>${product.backCamera}</td>
        <td>${product.frontCamera}</td>
        <td><img src="${product.img}"></td>
        <td>${product.desc}</td>
        <td>${typeConvert}</td>
        <td>
          <button 
            class="button--secondary" 
            data-toggle="modal" 
            data-target="#productModal" 
            onclick="handleEditProduct(${product.id})">Chỉnh sửa
          </button>
          <button 
            class="button--danger" 
            onclick="handleDeleteProduct(${product.id})">Xoá
          </button>
        </td>
      </tr>
    `;
  }

  getEle("productList").innerHTML = contentHTML;
};

/** UPDATE MODAL */
getEle("buttonAddProduct").onclick = () => {
  document.getElementsByClassName("modal-title")[0].innerHTML = "Thêm sản phẩm";
  document.getElementsByClassName("modal-footer")[0].innerHTML = `
    <button 
      type="button" 
      class="button--sub" 
      data-dismiss="modal">
        Close
    </button>  
    <button 
      type="button" 
      class="button--secondary product__add-edit" 
      onclick="handleAddProduct()">
        Thêm sản phẩm
    </button>
  `;
  resetForm();
  resetValidation();
};

/** ADD PRODUCTS */
const handleAddProduct = () => {
  const product = getProductInfo();

  if (!product) return;

  const promise = api.addProductApi(product);
  promise
    .then((result) => {
      getListProduct();
      document.getElementsByClassName("close")[0].click();
      alert(`Thêm sản phẩm id=${result.data.id} thành công!`);
    })
    .catch((error) => {
      console.log(error);
    });
};

window.handleAddProduct = handleAddProduct;

/** EDIT PRODUCT */
const handleEditProduct = (id) => {
  document.getElementsByClassName("modal-title")[0].innerHTML =
    "Chỉnh sửa sản phẩm";
  document.getElementsByClassName("modal-footer")[0].innerHTML = `
    <button 
      type="button" 
      class="button--sub" 
      data-dismiss="modal">
        Close
      </button>  
    <button 
      type="button" 
      class="button--secondary product__add-edit" 
      onclick="handleUpdateProduct(${id})">
        Cập nhật
      </button>
  `;
  resetValidation();

  const promise = api.getProductById(id);
  promise
    .then((result) => {
      const product = result.data;

      getEle("productName").value = product.name;
      getEle("productType").value = product.type;
      getEle("productPrice").value = product.price;
      getEle("productScreen").value = product.screen;
      getEle("productBackCamera").value = product.backCamera;
      getEle("productFrontCamera").value = product.frontCamera;
      getEle("productDesc").value = product.desc;
      getEle("productImage").value = product.img;
    })
    .catch((error) => {
      console.log(error);
    });
};

window.handleEditProduct = handleEditProduct;

/** UPDATE PRODUCT */
const handleUpdateProduct = (id) => {
  const product = getProductInfo(id);

  if (!product) return;

  const promise = api.updateProductApi(product);
  promise
    .then((result) => {
      getListProduct();
      document.getElementsByClassName("close")[0].click();
      alert(`Cập nhật sản phẩm id=${result.data.id} thành công!`);
    })
    .catch((error) => {
      console.log(error);
    });
};

window.handleUpdateProduct = handleUpdateProduct;

/** DELETE PRODUCTS */
const handleDeleteProduct = (id) => {
  const promise = api.deleteProductApi(id);

  promise
    .then((result) => {
      getListProduct();
      alert(`Xoá sản phẩm id=${result.data.id} thành công!`);
    })
    .catch((error) => {
      console.log(error);
    });
};

window.handleDeleteProduct = handleDeleteProduct;

/** SEARCH PRODUCTS BY NAME */
getEle("searchName").addEventListener("keyup", () => {
  const keyword = getEle("searchName").value;
  const searchedProduct = [];

  const promise = api.getListProductApi();
  promise
    .then((result) => {
      for (let i = 0; i < result.data.length; i++) {
        const product = result.data[i];
        const nameLowCase = product.name.toLowerCase();
        const keywordLowCase = keyword.toLowerCase();

        if (nameLowCase.indexOf(keywordLowCase) !== -1) {
          searchedProduct.push(product);
        }
      }

      renderProduct(searchedProduct);
    })
    .catch((error) => {
      console.log(error);
    });
});

/** ARRANGE PRODUCTS BY PRICE */
getEle("priceArrange").addEventListener("change", () => {
  const arrangeType = getEle("priceArrange").value;
  const promise = api.getListProductApi();

  promise
    .then((result) => {
      switch (arrangeType) {
        case "ascending":
          for (let i = 0; i < result.data.length - 1; i++) {
            for (let j = i + 1; j < result.data.length; j++) {
              const price_i = Number(result.data[i].price);
              const price_j = Number(result.data[j].price);

              if (price_i > price_j) {
                let sortTemp = result.data[i];
                result.data[i] = result.data[j];
                result.data[j] = sortTemp;
              }
            }
          }
          break;

        case "decreasing":
          for (let i = 0; i < result.data.length - 1; i++) {
            for (let j = i + 1; j < result.data.length; j++) {
              const price_i = Number(result.data[i].price);
              const price_j = Number(result.data[j].price);

              if (price_i < price_j) {
                let sortTemp = result.data[i];
                result.data[i] = result.data[j];
                result.data[j] = sortTemp;
              }
            }
          }
          break;

        default:
          break;
      }

      renderProduct(result.data);
    })
    .catch((error) => {
      console.log(error);
    });
});
