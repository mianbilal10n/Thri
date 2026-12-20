import { STORE_INFO, type Product } from '../config/storeConfig';

/**
 * Formats PKR amounts to match the editorial storefront convention:
 * e.g. 8962.5 -> "Rs.8,962.50" | 7500 -> "Rs.7,500.00"
 */
export function formatPKR(amount: number): string {
  const fixed = amount.toFixed(2);
  const [intPart, decPart] = fixed.split('.');
  const withCommas = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return `Rs.${withCommas}.${decPart}`;
}

/**
 * Computes discount percentage from original and current price.
 */
export function getDiscountPercent(originalPrice?: number, salePrice?: number): number | null {
  if (!originalPrice || !salePrice || originalPrice <= salePrice) {
    return null;
  }
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
}

/**
 * Builds a wa.me deep link with a URL-encoded prefilled message.
 */
export function buildWhatsAppUrl(message: string): string {
  const digits = STORE_INFO.whatsappRaw.replace(/[^\dA-Za-z]/g, '');
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a WhatsApp order message for a single product from the PDP.
 */
export function buildProductWhatsAppMessage(product: Product, selectedSize: number | null): string {
  const sizeLine = selectedSize ? `UK ${selectedSize}` : 'Size TBD';
  return `Hi Thrift Kicks, I want to order:\n- ${product.name} (${product.brand})\n- Size: ${sizeLine}\n- Condition: ${product.condition}/10\n- Price: ${formatPKR(product.price)}`;
}

/**
 * Builds a full WhatsApp order summary message from the cart drawer.
 */
export interface CartMessageItem {
  product: Product;
  size: number;
  quantity: number;
}

export function buildCartWhatsAppMessage(items: CartMessageItem[], subtotal: number): string {
  const lines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.product.name} | UK ${item.size} | Qty ${item.quantity} | ${formatPKR(
        item.product.price * item.quantity
      )}`
  );
  const shipping = subtotal >= STORE_INFO.freeShippingThreshold ? 'FREE' : formatPKR(STORE_INFO.standardShippingFee);
  const total =
    subtotal >= STORE_INFO.freeShippingThreshold ? subtotal : subtotal + STORE_INFO.standardShippingFee;

  return [
    'Hi Thrift Kicks, I would like to place this order:',
    '',
    ...lines,
    '',
    `Subtotal: ${formatPKR(subtotal)}`,
    `Delivery: ${shipping}`,
    `Total: ${formatPKR(total)}`,
  ].join('\n');
}
