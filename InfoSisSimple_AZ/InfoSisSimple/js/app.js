
const cart = [];
const drawer = document.getElementById('cartDrawer');
const overlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const badge = document.querySelector('.cart-badge');
const cartBtn = document.querySelector('.nav-actions a[title="Səbət"]');

function updateCart(){
    badge.textContent = cart.length;
    if(!cart.length){
        cartItems.innerHTML = '<p class="empty-cart">Basket is empty.</p>';
        return;
    }
    cartItems.innerHTML = cart.map((item,index)=>`
        <div class="cart-item">
            <div>
                <strong>${item.name}</strong><br>
                <small>${item.price}</small>
            </div>
            <button onclick="removeFromCart(${index})">Sil</button>
        </div>
    `).join('');
}
window.removeFromCart = function(index){
    cart.splice(index,1);
    updateCart();
}
function openCart(){
    drawer.classList.add('open');
    overlay.classList.add('open');
}
function closeCart(){
    drawer.classList.remove('open');
    overlay.classList.remove('open');
}
cartBtn.addEventListener('click',e=>{
    e.preventDefault();
    openCart();
});
document.getElementById('closeCart').addEventListener('click',closeCart);
overlay.addEventListener('click',closeCart);

document.querySelectorAll('.btn.btn-outline').forEach(btn=>{
    btn.addEventListener('click',e=>{
        e.preventDefault();
        const card = btn.closest('.product-card,.best-product-item,.vegetable-item,.fruite-item') || btn.parentElement.parentElement;
        const title = card.querySelector('h4,h5,h3');
        const price = card.querySelector('.price');
        cart.push({
            name: title ? title.textContent.trim() : 'Product',
            price: price ? price.textContent.trim() : ''
        });
        updateCart();
        openCart();
    });
});
updateCart();

const wishlist=[];
const wishlistDrawer=document.getElementById('wishlistDrawer');
const wishlistItems=document.getElementById('wishlistItems');
const wishlistBadge=document.querySelector('.wishlist-badge');
const wishlistBtn=document.querySelector('.nav-actions a[title="İstək siyahısı"]');
function updateWishlist(){
 wishlistBadge.textContent=wishlist.length;
 wishlistItems.innerHTML=wishlist.length?wishlist.map((i,n)=>`<div class="cart-item"><strong>${i.name}</strong><button onclick="removeFromWishlist(${n})">Sil</button></div>`).join(''):'<p class="empty-cart">İstək siyahısı boşdur.</p>';
}
window.removeFromWishlist=(i)=>{wishlist.splice(i,1);updateWishlist();}
function openWishlist(){wishlistDrawer.classList.add('open');overlay.classList.add('open')}
function closeWishlist(){wishlistDrawer.classList.remove('open');overlay.classList.remove('open')}
if(wishlistBtn)wishlistBtn.addEventListener('click',e=>{e.preventDefault();openWishlist();});
document.getElementById('closeWishlist').addEventListener('click',closeWishlist);

document.querySelectorAll('.product-card,.best-product-item,.vegetable-item,.fruite-item').forEach(card=>{
 if(!card.querySelector('.wishlist-btn')){
   const b=document.createElement('button');
   b.className='wishlist-btn';
   b.innerHTML='❤';
   b.onclick=(e)=>{
      e.preventDefault();
      const title=card.querySelector('h4,h5,h3');
      wishlist.push({name:title?title.textContent.trim():'Product'});
      updateWishlist();openWishlist();
   };
   card.appendChild(b);
 }
});
const accountBtn=document.querySelector('.nav-actions a[title="Hesab"]');
const accountModal=document.getElementById('accountModal');
accountBtn.addEventListener('click',e=>{e.preventDefault();accountModal.classList.add('open');});
document.getElementById('closeAccount').addEventListener('click',()=>accountModal.classList.remove('open'));
updateWishlist();
