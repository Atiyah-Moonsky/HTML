const PRODUCTS = [
      { id: 'D001', name: 'เสื้อมินิเดรสสีส้มอ่อน', price: 250, color: 'orange', size: ['S', 'M', 'L'], img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlcTltqi1iO92Mz1PJwXrQZvlj_9y5mAqpOa0A3-vE5zlttUYfwlSHOMn3g61-7yZJ8tM&usqp=CAU' },
      { id: 'D002', name: 'เดรสสีฟ้าอ่อน', price: 200, color: 'blue', size: ['S', 'M', 'L', 'XL'], img: 'https://filebroker-cdn.lazada.co.th/kf/S4c8ee80a954d4c54ac34c8839aa41d1cG.jpg' },
      { id: 'D003', name: 'เสื้อเดรสสีดำ', price: 200, color: 'black', size: ['S', 'M', 'xL'], img: 'https://filebroker-cdn.lazada.co.th/kf/S92ae9bc074fe46faae15de2d05cf68880.jpg' },
      { id: 'D004', name: 'เสื้อเดรสสีเขียวขี้ม้า', price: 200, color: 'green', size: ['S', 'M', 'L', 'xL'], img: 'https://d29c1z66frfv6c.cloudfront.net/pub/media/catalog/product/medium/c5602c1d8e845bdeae9fed1e2aec29e7be5ac36d_xxl-1.jpg' },
      { id: 'D005', name: 'เสื้อเดรสสีขาว', price: 199, color: 'White', size: ['S', 'M', 'xL'], img: 'https://filebroker-cdn.lazada.co.th/kf/S6bc47f925bbc456da7c468df6ce231e7E.jpg' },
      { id: 'D006', name: 'เสื้อเดรสสีครีม', price: 250, color: 'Cream', size: ['L', 'xL'], img: 'https://media.karousell.com/media/photos/products/2023/8/2/gu_by_uniqlo_puff_sleeve_dress_1690968054_7a53f81b_progressive.jpg' },
      { id: 'D007', name: 'เสื้อเดรสสีกากี', price: 300, color: 'kaki', size: ['L', 'M', 'xL'], img: 'https://d29c1z66frfv6c.cloudfront.net/pub/media/catalog/product/medium/981e0df62e482ba9112c3aceeef5e312ad88e668_xxl-1.jpg' },
      { id: 'D008', name: 'เสื้อเดรสสีชมพู', price: 220, color: 'pink', size: ['S', 'M', 'xL'], img: 'https://d29c1z66frfv6c.cloudfront.net/pub/media/catalog/product/large/d4a499dc8db933d583194a4fdb9177f719d82030_xxl-1.jpg' },
      { id: 'D009', name: 'เสื้อเดรสสีฟ้า', price: 290, color: 'blue', size: ['S', 'M', 'xL'], img: 'https://d29c1z66frfv6c.cloudfront.net/pub/media/catalog/product/large/162fb4ccb051ed0f3d5a0cd66fe711e4fce95bac_xxl-1.jpg' },
    ];
    let state = { cart: {} };
    function renderProducts(products = PRODUCTS) {
      const grid = document.getElementById('productGrid'); grid.innerHTML = '';
      products.forEach(p => {
        const card = document.createElement('div'); card.className = 'card';
        card.innerHTML = `<div class='thumb'><img src='${p.img}'></div><div class='title'>${p.name}</div><div class='price'>${p.price} ฿</div><button class='btn'>เพิ่มลงตะกร้า</button>`;
        card.querySelector('button').addEventListener('click', () => { addToCart(p); });
        grid.appendChild(card);
      });
    }
    function addToCart(p) { if (state.cart[p.id]) state.cart[p.id].qty++; else state.cart[p.id] = { ...p, qty: 1 }; updateCartUI(); }
    function updateCartUI() {
      document.getElementById('cartCount').textContent = Object.keys(state.cart).length;
      const panel = document.getElementById('cartPanel'); panel.innerHTML = '';
      Object.values(state.cart).forEach(it => {
        const div = document.createElement('div'); div.className = 'cart-item';
        div.innerHTML = `<img src='${it.img}'/><div>${it.name} x${it.qty} = ${it.price * it.qty} ฿</div>`;
        panel.appendChild(div);
      });
    }
    renderProducts();
    document.getElementById('applyFilters').addEventListener('click', () => {
      let filtered = PRODUCTS;
      const color = document.getElementById('filterColor').value;
      const size = document.getElementById('filterSize').value;
      const price = parseFloat(document.getElementById('filterPrice').value);
      if (color !== 'all') filtered = filtered.filter(p => p.color === color);
      if (size !== 'all') filtered = filtered.filter(p => p.size.includes(size));
      if (!isNaN(price)) filtered = filtered.filter(p => p.price <= price);
      renderProducts(filtered);
    });
    const loginModal = document.getElementById('loginModal');
    const checkoutModal = document.getElementById('checkoutModal');
    document.getElementById('loginBtn').addEventListener('click', () => { loginModal.style.display = 'flex'; });
    document.getElementById('closeLogin').addEventListener('click', () => { loginModal.style.display = 'none'; });
    document.getElementById('loginSubmit').addEventListener('click', () => {
      const email = document.getElementById('loginEmail').value;
      const pass = document.getElementById('loginPassword').value;
      if (email && pass) { alert('เข้าสู่ระบบเรียบร้อย'); loginModal.style.display = 'none'; }
      else alert('กรุณากรอกอีเมลและรหัสผ่าน');
    });
    document.getElementById('checkoutBtn').addEventListener('click', () => {
      const items = Object.values(state.cart);
      if (items.length === 0) { alert('ตะกร้าว่าง'); return; }
      const container = document.getElementById('checkoutItems'); container.innerHTML = '';
      let total = 0;
      items.forEach(it => {
        const div = document.createElement('div'); div.textContent = `${it.name} x${it.qty} = ${it.price * it.qty} ฿`;
        container.appendChild(div);
        total += it.price * it.qty;
      });
      document.getElementById('checkoutTotal').textContent = total + ' ฿';
      checkoutModal.style.display = 'flex';
    });
    document.getElementById('closeCheckout').addEventListener('click', () => { checkoutModal.style.display = 'none'; });
    document.getElementById('confirmCheckout').addEventListener('click', () => {
      alert('สั่งซื้อเรียบร้อย!'); state.cart = {}; updateCartUI(); checkoutModal.style.display = 'none';
    });