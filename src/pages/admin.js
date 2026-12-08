import { products } from './products.js'

export function Admin() {
  return `
    <section class="max-w-5xl mx-auto px-6 py-12">
      <h1 class="text-4xl font-black mb-8">แอดมิน</h1>
      ${
        products.length === 0
          ? `<p class="text-neutral-500">ยังไม่มีสินค้า</p>`
          : `<table class="w-full text-left border">
              <tr class="bg-black text-white">
                <th class="p-3">ID</th><th class="p-3">สินค้า</th><th class="p-3">ราคา</th>
              </tr>
              ${products.map((p) => `
                <tr class="border-t">
                  <td class="p-3">${p.id}</td>
                  <td class="p-3">${p.name}</td>
                  <td class="p-3">฿${p.price.toLocaleString()}</td>
                </tr>`).join('')}
            </table>`
      }
    </section>`
}