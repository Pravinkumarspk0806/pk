// Cart array
const cart = [];

// Price mapping
const prices = {
  "Cheese Burger": 8.99,
  "Margherita Pizza": 12.50,
  "Italian Pasta": 10.00,
  "Sushi Platter": 15.99,
  "Healthy Salad": 7.50,
  "Mexican Tacos": 9.75
};

// Add item to cart
function addToCart(itemName) {
  const item = {
    name: itemName,
    price: prices[itemName]
  };

  cart.push(item);
  updateCartDisplay();
}

// Update the cart display
function updateCartDisplay() {
  const cartItemsContainer = document.getElementById("cart-items");
  const totalDisplay = document.getElementById("total");

  // Clear previous cart
  cartItemsContainer.innerHTML = "";

  let total = 0;

  cart.forEach(item => {
    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";
    itemDiv.innerHTML = `
      <span>${item.name}</span>
      <span>$${item.price.toFixed(2)}</span>
    `;
    cartItemsContainer.appendChild(itemDiv);
    total += item.price;
  });

  totalDisplay.innerText = `Total: $${total.toFixed(2)}`;
}
