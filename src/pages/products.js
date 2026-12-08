export const products = []

export function Products() {
  return `
    <section class="max-w-5xl mx-auto px-6 py-12">
      <h1 class="text-4xl font-black mb-8">สินค้า</h1>
      ${
        products.length === 0
          ? `<p class="text-neutral-500">ยังไม่มีสินค้า</p>`
          : `<div class="grid grid-cols-2 md:grid-cols-4 gap-6">
              ${products
                .map(
                  (p) => `
                <div>
                  <div class="bg-neutral-100 h-48 flex items-center justify-center text-6xl">👟</div>
                  <h3 class="font-semibold mt-3">${p.name}</h3>
                  <p class="font-bold">฿${p.price.toLocaleString()}</p>
                </div>`
                )
                .join('')}
            </div>`
      }
    </section>
  `
}