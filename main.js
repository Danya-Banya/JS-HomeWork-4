const postForm = document.getElementById("postForm");
const changeForm = document.getElementById("changeForm");
const productsContainer = document.getElementById("productsContainer");

// Render
const renderProducts = (data = []) => {
  data.forEach((item) => {
    const dataDiv = document.createElement("div");
    dataDiv.setAttribute("class", "product");
    dataDiv.setAttribute(`id`, `num${item.id}`);
    dataDiv.innerHTML = `<h2>${item.title}</h2> <h4>${item.description}</h4> <h3>$${item.price}</h3> <button onclick="deleteProduct(${item.id})">Удалить</button>`;
    productsContainer.appendChild(dataDiv);
  });
};

// GET
const getProducts = () => {
  fetch("https://fakestoreapi.com/products")
    .then((res) => res.json())
    .then((resolve) => renderProducts(resolve))
    .catch((err) => console.log(err.message));
};

// POST
const postProduct = (productName, ProductPrice) => {
  fetch("https://fakestoreapi.com/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      id: 1337,
      title: productName,
      price: ProductPrice,
      description: "Превосходный товар для вашей кухни.",
      category: "Kitchen",
      image:
        "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_t.png",
      rating: {
        rate: 4.1,
        count: 404,
      },
    }),
  })
    .then((res) => res.json())
    .then((resolve) => {
      renderProducts([resolve]);
      console.log(resolve);
    });
};

//DELETE
const deleteProduct = (productId) => {
  fetch(`https://fakestoreapi.com/products/${productId}`, {
    method: "DELETE",
  })
    .then((res) => res.json())
    .then((resolve) => {
      console.log(resolve);
      const productToBeDeleted = document.querySelector(`#num${resolve.id}`);
      productToBeDeleted.remove();
    })
    .catch((err) => console.log(err.message));
};

// PUT (UPDATE)
const updateProduct = (productId, newName) => {
  fetch(`https://fakestoreapi.com/products/${productId}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: `Изменено: ${newName}`,
    }),
  })
    .then((res) => res.json())
    .then((response) => {
      console.log(response);
      const parent = document.querySelector(`#num${productId}`);
      if (parent) {
        parent.querySelector("h2").textContent = `${response.title}`;
      } else {
        document.querySelector("#error-toast-change").textContent =
          "Товар с таким ID не найден!";
        throw new Error("Товар с таким ID не найден!");
      }
    })
    .catch((err) => {
      console.log(err.message);
    });
};

// Обработка форм
changeForm.onsubmit = (event) => {
  event.preventDefault();
  const productNewName = document.getElementById("productNewName");
  const changeProductId = document.getElementById("productChangeId");
  if (productNewName.value === "" || Number(changeProductId.value) === 0) {
    document.querySelector("#error-toast-change").textContent =
      "Введите данные";
  } else {
    updateProduct(changeProductId.value, productNewName.value);
    document.querySelector("#error-toast-change").textContent = "";
    changeForm.reset();
  }
};

postForm.onsubmit = (event) => {
  event.preventDefault();
  const newProductName = document.getElementById("newProductName");
  const newProductPrice = document.getElementById("newProductPrice");
  if (newProductName.value === "" || Number(newProductPrice.value) === 0) {
    document.querySelector("#error-toast-post").textContent = "Введите данные";
  } else {
    postProduct(newProductName.value, newProductPrice.value);
    document.querySelector("#error-toast-post").textContent = "";
    postForm.reset();
  }
};

getProducts();
