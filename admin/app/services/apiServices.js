class ApiServices {
  getListProductApi() {
    const promise = axios({
      url: "https://6901d039b208b24affe3ce1b.mockapi.io/products",
      method: "GET",
    });

    return promise;
  }

  getProductById(id) {
    const promise = axios({
      url: `https://6901d039b208b24affe3ce1b.mockapi.io/products/${id}`,
      method: "GET",
    });

    return promise;
  }

  addProductApi(product) {
    const promise = axios({
      url: "https://6901d039b208b24affe3ce1b.mockapi.io/products",
      method: "POST",
      data: product,
    });

    return promise;
  }

  updateProductApi(product) {
    const promise = axios({
      url: `https://6901d039b208b24affe3ce1b.mockapi.io/products/${product.id}`,
      method: "PUT",
      data: product,
    });

    return promise;
  }

  deleteProductApi(id) {
    const promise = axios({
      url: `https://6901d039b208b24affe3ce1b.mockapi.io/products/${id}`,
      method: "DELETE",
    });

    return promise;
  }
}

export default ApiServices;
