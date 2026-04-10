function loadNavbar() {
  document.body.insertAdjacentHTML("afterbegin", `

  <style>
    /* ===== GLOBAL NAV FONT ===== */
    nav, nav * {
      font-family: "Lucida Sans", "Lucida Sans Regular", "Lucida Grande",
                   "Lucida Sans Unicode", Geneva, Verdana, sans-serif;
    }

    #cart-count {
      position: absolute;
      top: -8px;
      right: -10px;
      background: #c70000;
      color: #fff;
      font-size: 12px;
      font-weight: bold;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .cart-link {
      position: relative;
      display: flex;
      align-items: center;
      gap: 5px;
    }
  </style>

  <nav style="display:flex; justify-content:space-between; align-items:center; padding:15px 30px; background:#fff; box-shadow:0 2px 8px rgba(0,0,0,0.1); position:sticky; top:0; z-index:100;">
    
    <div class="logo">
      <a href="./food.html">
        <img src="./Red_and_Orange_Bold_Fast_Food_Restaurant_Animated_Logo-removebg-preview.png" style="height:60px;">
      </a>
    </div>

    <ul style="list-style:none; display:flex; gap:25px; margin:0; padding:0; align-items:center;">

      <li>
        <a href="./food.html" style="position:relative; text-decoration:none; color:#c70000; font-weight:bold; font-size:18px; padding-bottom:3px;">
          Home
          <span class="underline"></span>
        </a>
      </li>

      <li>
        <a href="./menu.html" style="position:relative; text-decoration:none; color:#c70000; font-weight:bold; font-size:18px; padding-bottom:3px;">
          Menu
          <span class="underline"></span>
        </a>
      </li>

      <li>
        <a href="./cart.html" class="cart-link" style="text-decoration:none; color:#c70000; font-weight:bold; font-size:18px;">
          Add to Cart <img src="icons8-cart.gif" style="height:25px;">
          <span id="cart-count">0</span>
          <span class="underline"></span>
        </a>
      </li>

      <li>
        <button onclick="logout()" style="padding:8px 15px; background:#c70000; color:#fff; border:none; border-radius:5px; cursor:pointer;">
          Logout
        </button>
      </li>

    </ul>
  </nav>
  `);

  // Hover underline
  document.querySelectorAll("nav a").forEach(link => {
    let underline = link.querySelector(".underline");
    if (underline) {
      underline.style.cssText = `
        position:absolute;
        left:0;
        bottom:0;
        width:0%;
        height:2px;
        background:#c70000;
        transition:0.4s;
      `;

      link.addEventListener("mouseover", () => underline.style.width = "100%");
      link.addEventListener("mouseout", () => underline.style.width = "0%");
    }
  });

  updateCartCount();
}

// Cart Count
function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let total = cart.reduce((sum, item) => sum + (item.qty || 0), 0);
  let countEl = document.getElementById("cart-count");
  if (countEl) countEl.innerText = total;
}

// Logout
function logout() {
  alert("You have logged out!");
}

loadNavbar();