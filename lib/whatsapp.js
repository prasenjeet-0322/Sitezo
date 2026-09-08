/**
 * Formats a phone number for WhatsApp URLs (wa.me)
 * Strips non-digits and ensures a country code is present (defaults to 91 for 10-digit Indian numbers)
 */
export function formatWhatsAppNumber(phone) {
  if (!phone) return "";
  const cleaned = String(phone).replace(/\D/g, "");
  if (!cleaned) return "";
  if (cleaned.length === 10) {
    return `91${cleaned}`;
  }
  return cleaned;
}

/**
 * Formats an itemized order message for WhatsApp checkout
 * @param {Object} options
 * @param {string} [options.businessName] - Store or business name
 * @param {Array<{name: string, quantity: number, price: number|string, metal?: string, variant?: string}>} options.items - Cart or product items
 * @param {number|string} options.total - Total order amount
 * @param {string} [options.note] - Optional custom customer note
 */
export function generateWhatsAppOrderMessage({ businessName, items = [], total, note = "" }) {
  const header = businessName 
    ? `🛍️ *New Order from ${businessName}*` 
    : `🛍️ *New Order Request*`;

  const itemsList = items.map((item, idx) => {
    const qty = item.quantity || 1;
    const priceStr = typeof item.price === 'number' 
      ? `₹${(item.price * qty).toLocaleString('en-IN')}` 
      : item.price;
    const extra = item.variant || item.metal ? ` (${item.variant || item.metal})` : '';
    return `${idx + 1}. *${item.name}*${extra}\n   • Qty: ${qty} | Price: ${priceStr}`;
  }).join('\n');

  const totalFormatted = typeof total === 'number' ? `₹${total.toLocaleString('en-IN')}` : total;

  let message = `${header}\n\n*Items Ordered:*\n${itemsList}\n\n━━━━━━━━━━━━━━━━━━━━\n*Total Amount:* *${totalFormatted}*\n━━━━━━━━━━━━━━━━━━━━`;

  if (note) {
    message += `\n\n*Note:* ${note}`;
  }

  message += `\n\nHi! I would like to place this order. Please share the payment and delivery details.`;

  return encodeURIComponent(message);
}

/**
 * Creates a complete WhatsApp checkout link
 */
export function getWhatsAppOrderUrl(phoneNumber, orderData) {
  const sanitized = formatWhatsAppNumber(phoneNumber);
  if (!sanitized) return null;
  const message = generateWhatsAppOrderMessage(orderData);
  return `https://wa.me/${sanitized}?text=${message}`;
}
