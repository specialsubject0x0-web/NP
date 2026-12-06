// 【手動修改區】商品圖片對照表（16 件商品實拍風格圖）
// 圖片存放於 frontend/public/images/products/，離線 Demo 也能完整顯示。
// 圖片來源與授權紀錄見 docs/image-sources.md。

export const productImages: Readonly<Record<number, string>> = {
  1: '/images/products/p1.jpg',
  2: '/images/products/p2.jpg',
  3: '/images/products/p3.jpg',
  4: '/images/products/p4.jpg',
  5: '/images/products/p5.jpg',
  6: '/images/products/p6.jpg',
  7: '/images/products/p7.jpg',
  8: '/images/products/p8.jpg',
  9: '/images/products/p9.jpg',
  10: '/images/products/p10.jpg',
  11: '/images/products/p11.jpg',
  12: '/images/products/p12.jpg',
  13: '/images/products/p13.jpg',
  14: '/images/products/p14.jpg',
  15: '/images/products/p15.jpg',
  16: '/images/products/p16.jpg',
}

export function getProductImageUrl(productId?: number): string | undefined {
  if (productId == null) return undefined
  return productImages[productId]
}
