let allProducts = [
  {
    id: 1,
    title: "Album1",
    price: 12.93,
    img: "https://picsum.photos/200/300",
    count: 1,
  },
  {
    id: 2,
    title: "Album2",
    price: 21,
    img: "https://picsum.photos/200/301",
    count: 1,
  },
  {
    id: 3,
    title: "Album3",
    price: 33,
    img: "https://picsum.photos/200/302",
    count: 1,
  },
  {
    id: 4,
    title: "Album4",
    price: 41.98,
    img: "https://picsum.photos/200/304",
    count: 1,
  },
  {
    id: 5,
    title: "Coffee",
    price: 98,
    img: "https://picsum.photos/200/305",
    count: 1,
  },
  {
    id: 6,
    title: "Shirt",
    price: 65.33,
    img: "https://picsum.photos/200/307",
    count: 1,
  },
];

let userBasket = [];

let $ = document;
const shopItemsContainer = $.querySelector(".shop-items");
const basketProductsContainer = $.querySelector(".cart-items");
const removeAllProductsBtn = $.querySelector("#remove-all-products");
const cartTotalPriceElem = $.querySelector(".cart-total-price");

let productsFragment = $.createDocumentFragment()

allProducts.forEach(function (product) {
  let productContainer = $.createElement('div')
  productContainer.classList.add('shop-item')

  let productTitleSpan = $.createElement('span')
  productTitleSpan.classList.add('shop-item-title')
  productTitleSpan.innerHTML = product.title

  let productImageElem = $.createElement('img')
  productImageElem.classList.add('shop-item-image')
  productImageElem.setAttribute('src', product.img)

  let productDetailsContainer = $.createElement('div')
  productDetailsContainer.classList.add('shop-item-details')

  let productPriceSpan = $.createElement('span')
  productPriceSpan.innerHTML = product.price
  productPriceSpan.classList.add('shop-item-price')

  let productAddButton = $.createElement('button')
  productAddButton.innerHTML = 'ADD TO CART'
  productAddButton.classList = 'btn btn-primary shop-item-button'
  productAddButton.addEventListener('click', function () {
      addProductToBasketArray(product.id)
  })

  productDetailsContainer.append(productPriceSpan, productAddButton)
  productContainer.append(productTitleSpan, productImageElem, productDetailsContainer)

  productsFragment.append(productContainer)

  // shopItemsContainer.insertAdjacentHTML(
  //   "beforeend",
  //   '<div class= "shop-item"><span class= "shop-item-title"> ' +
  //     product.title +
  //     '</span><img class="shop-item-image" src="' +
  //     product.img +
  //     '"><div class="shop-item-details"><span class="shop-item-price>"' +
  //     product.price +
  //     '</span><button class="btn btn-primary shop-item-button" onclick="addProductToBasketArray(' +
  //     product.id +
  //     ')">ADD TO CART</button></div></div>'
  // );
});

  shopItemsContainer.append(productsFragment)

function addProductToBasketArray(productId) {
  let productInBasket = userBasket.find((p) => p.id === productId);

  if (productInBasket) {
    productInBasket.count++;
  } else {
    let mainProduct = allProducts.find((p) => p.id === productId);
    userBasket.push({ ...mainProduct });
  }

  basketProductsGenerator(userBasket);
  calcTotalPrice(userBasket);
}

function basketProductsGenerator(userBasketArray) {
  basketProductsContainer.innerHTML = "";

  userBasketArray.forEach(function (product) {
    let basketProductContainer = $.createElement("div");
    basketProductContainer.classList.add("cart-row");

    let basketProductDetailsContainer = $.createElement("div");
    basketProductDetailsContainer.className = "cart-item cart-column";

    let basketProductImg = $.createElement("img");
    basketProductImg.setAttribute("src", product.img);
    basketProductImg.setAttribute("width", "100");
    basketProductImg.setAttribute("height", "100");
    basketProductImg.classList.add("cart-item-image");

    let basketProductTitleSpan = $.createElement("span");
    basketProductTitleSpan.classList.add("cart-item-title");
    basketProductTitleSpan.innerHTML = product.title;

    basketProductDetailsContainer.append(
      basketProductImg,
      basketProductTitleSpan
    );

    let basketProductPriceSpan = $.createElement("span");
    basketProductPriceSpan.className = "cart-price cart-column";
    basketProductPriceSpan.innerHTML = product.price;

    let basketProductInputsContainer = $.createElement("div");
    basketProductInputsContainer.className = "cart-quantity cart-column";

    let basketProductInput = $.createElement("input");
    basketProductInput.className = "cart-quantity-input";
    basketProductInput.value = product.count;
    basketProductInput.setAttribute("type", "number");
    basketProductInput.setAttribute("min", "1");
    basketProductInput.addEventListener("change", function () {
      updateProductCount(product.id, basketProductInput.value);
    });

    let basketProductRemoveBtn = $.createElement("button");
    basketProductRemoveBtn.className = "btn btn-danger";
    basketProductRemoveBtn.innerHTML = "Remove";
    basketProductRemoveBtn.addEventListener("click", function () {
      removeProductFromBasket(product.id);
    });

    basketProductInputsContainer.append(
      basketProductInput,
      basketProductRemoveBtn
    );

    basketProductContainer.append(
      basketProductDetailsContainer,
      basketProductPriceSpan,
      basketProductInputsContainer
    );

    basketProductsContainer.append(basketProductContainer);
  });
}

function removeProductFromBasket(productId) {
  userBasket = userBasket.filter(function (product) {
    return product.id !== productId;
  });
  basketProductsGenerator(userBasket);
  calcTotalPrice(userBasket);
}

removeAllProductsBtn.addEventListener("click", function () {
  userBasket = [];
  basketProductsGenerator(userBasket);
});

function calcTotalPrice(userBasketArray) {
  let totalPriceValue = 0;

  userBasketArray.forEach(function (product) {
    totalPriceValue += product.count * product.price;
  });

  cartTotalPriceElem.innerHTML = totalPriceValue;
}

function updateProductCount(productId, newCount) {
  userBasket.forEach(function (product) {
    if (product.id === productId) {
      product.count = Math.max(1, +newCount);
    }
  });
  calcTotalPrice(userBasket);
}
