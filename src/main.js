import './style.css'
import { Home } from './pages/home.js'
import { Products } from './pages/products.js'
import { Cart } from './pages/cart.js'
import { Admin } from './pages/admin.js'

const routes = {
  '/': Home,
  '/products': Products,
  '/cart': Cart,
  '/admin': Admin,
}

const NotFound = () => `
  <div class="text-center py-24">
    <h1 class="text-7xl font-black">404</h1>
    <p class="mt-2 text-neutral-500">ไม่พบหน้า</p>
    <a href="/" data-link class="inline-block mt-6 bg-black text-white px-6 py-3">กลับหน้าแรก</a>
  </div>`

function render() {
  const path = location.pathname.replace(/\/+$/, '') || '/'
  const page = routes[path] || NotFound
  document.querySelector('#app').innerHTML = `
    <nav class="bg-black text-white px-6 py-4 flex gap-6 items-center">
      <a href="/" data-link class="mr-auto text-xl font-black tracking-widest">
        STAR<span class="text-red-600">LINE</span>
      </a>
      <a href="/" data-link class="hover:text-red-500">หน้าแรก</a>
      <a href="/products" data-link class="hover:text-red-500">สินค้า</a>
      <a href="/cart" data-link class="hover:text-red-500">ตะกร้าสินค้า</a>
      <a href="/admin" data-link class="hover:text-red-500">แอดมิน</a>
    </nav>
    <main>${page()}</main>`
}

document.addEventListener('click', (e) => {
  const a = e.target.closest('a[data-link]')
  if (!a) return
  e.preventDefault()
  history.pushState({}, '', a.getAttribute('href'))
  render()
  window.scrollTo(0, 0)
})

window.addEventListener('popstate', render)
render()