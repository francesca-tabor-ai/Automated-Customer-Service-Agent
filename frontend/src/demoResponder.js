/**
 * Demo mode responder.
 *
 * Replaces the backend /api/chat call (OpenAI + warranty knowledge base) with
 * pre-written answers drawn from a small, fictional warranty knowledge base for
 * "Brightwell Home Electronics" — an invented brand. Nothing here describes a
 * real company's warranty terms.
 */

const KB = [
  {
    keys: ['tablet'],
    answer:
      'Warranty period: 24 months for Brightwell tablets, from the date of purchase.\n\nRepairs are handled by Brightwell Authorised Service Partners — in-store, pick-up or doorstep repair. Keep your proof of purchase and make sure the serial number label is intact.\n\n📄 Source: Brightwell Warranty Guide › Mobile › Tablets',
  },
  {
    keys: ['smartphone', 'phone', 'mobile'],
    answer:
      'Warranty period: 24 months for Brightwell smartphones.\n\nThe battery is covered for 12 months (capacity below 80% counts as a fault). Accessories in the box (cable, charger) are covered for 12 months. Accidental damage and liquid damage are not covered by the standard warranty.\n\n📄 Source: Brightwell Warranty Guide › Mobile › Smartphones',
  },
  {
    keys: ['cooker hood', 'hood', 'extractor'],
    answer:
      'Warranty period: 24 months for Brightwell cooker hoods.\n\nBecause hoods are installed appliances, repairs are carried out at your home by a service partner. Filters and bulbs are consumables and are not covered.\n\n📄 Source: Brightwell Warranty Guide › Home Appliances › Cooking',
  },
  {
    keys: ['register', 'registration', 'sign up'],
    answer:
      'To register your product:\n1. Sign in to your Brightwell account (or create one).\n2. Go to My Products › Add product.\n3. Enter the model and serial number (on the label or in Settings › About).\n4. Upload a photo of your receipt.\n\nRegistered products get faster support and appear in one place for repair bookings. Registration is also required to claim promotional extended warranties.\n\n📄 Source: Brightwell Warranty Guide › Product registration',
  },
  {
    keys: ['tv', 'television'],
    answer:
      'Warranty period: 24 months as standard for Brightwell TVs.\n\nSelected models bought during promotions qualify for a free extension to 5 years — register the TV within 90 days of purchase to claim it. Panel faults such as dead pixels are assessed against the pixel policy.\n\n📄 Source: Brightwell Warranty Guide › Display › TVs',
  },
  {
    keys: ['washing machine', 'washer', 'dryer', 'fridge', 'refrigerator', 'dishwasher', 'appliance'],
    answer:
      'Warranty period: 24 months for Brightwell large home appliances, with 10 years on the inverter motor or compressor (parts only).\n\nRepairs are done at your home. Selected appliances qualify for a free 5-year extended warranty when registered within 90 days.\n\n📄 Source: Brightwell Warranty Guide › Home Appliances',
  },
  {
    keys: ['laptop', 'notebook', 'computer'],
    answer:
      'Warranty period: 12 months for Brightwell laptops (24 months in markets where local law requires it). The battery is covered for 12 months.\n\nRepairs are handled through mail-in service: book online, and a courier collects the laptop.\n\n📄 Source: Brightwell Warranty Guide › Computing',
  },
  {
    keys: ['watch', 'earbuds', 'buds', 'headphone', 'wearable'],
    answer:
      'Warranty period: 12 months for Brightwell wearables (watches and earbuds). Straps and ear tips are consumables and are not covered.\n\n📄 Source: Brightwell Warranty Guide › Wearables',
  },
  {
    keys: ['extended', 'extension', '5 year', 'five year'],
    answer:
      'Brightwell offers a free promotional extended warranty on selected products:\n• TVs — up to 5 years\n• Large home appliances — up to 5 years\n• Microwaves — 2 or 3 years\n\nThe product must be bought from a participating retailer and registered within 90 days. You can check eligibility in My Products after registering.\n\n📄 Source: Brightwell Warranty Guide › Extended warranty',
  },
  {
    keys: ['proof', 'receipt', 'invoice', 'serial'],
    answer:
      'To claim warranty service you need:\n• Original proof of purchase (receipt or invoice showing date and retailer)\n• An intact, readable serial number label on the product\n\nWarranty periods run from the date on your proof of purchase.\n\n📄 Source: Brightwell Warranty Guide › Standard warranty',
  },
  {
    keys: ['repair', 'broken', 'fault', 'not working', 'book'],
    answer:
      'You can book a repair online in a few steps:\n1. Run the online troubleshooter for your product — many issues are fixed there.\n2. If not, choose Book a repair and pick in-store, pick-up or doorstep (depending on the product).\n3. Have your proof of purchase ready.\n\nIn-warranty repairs are free. Out-of-warranty repairs get a quote before any work starts.\n\n📄 Source: Brightwell Warranty Guide › Repairs',
  },
  {
    keys: ['accident', 'dropped', 'cracked', 'water', 'liquid', 'screen'],
    answer:
      'Accidental damage (drops, cracked screens) and liquid damage are not covered by the standard warranty. You can still book a paid repair — you will receive a quote first. Brightwell Care+ (optional, bought separately) covers accidental damage.\n\n📄 Source: Brightwell Warranty Guide › Exclusions',
  },
  {
    keys: ['return', 'refund'],
    answer:
      'You can return most products within 30 days of delivery if they are unused and in original packaging. Refunds go back to the original payment method within 5–7 working days of the return being received.\n\n📄 Source: Brightwell Returns Policy',
  },
  {
    keys: ['shipping', 'delivery', 'deliver'],
    answer:
      'Standard delivery is free and takes 3–5 working days. Express delivery (1–2 days) is available at checkout. Large appliances are delivered on a booked day slot.\n\n📄 Source: Brightwell Shipping Information',
  },
  {
    keys: ['order', 'track', 'status'],
    answer:
      'You can track your order in your account under Orders — each order shows its status and a courier tracking link once it has shipped. If you share your order number (demo format: BW-123456) I can explain what each status means.\n\n📄 Source: Brightwell Order Help',
  },
  {
    keys: ['pay', 'payment', 'card', 'instal'],
    answer:
      'We accept major debit and credit cards, PayPal-style wallets and interest-free instalments on orders over £300 (subject to approval).\n\n📄 Source: Brightwell Payments FAQ',
  },
];

const GREETING = /^(hi|hello|hey|good (morning|afternoon|evening))\b/i;

export async function getDemoResponse(message) {
  await new Promise((r) => setTimeout(r, 600 + Math.random() * 600));
  const m = message.toLowerCase();
  if (GREETING.test(m.trim())) {
    return 'Hello! 👋 I can help with warranty periods, product registration, repairs, returns and delivery for Brightwell products. What would you like to know?';
  }
  if (/thank/.test(m)) return "You're welcome! Is there anything else I can help you with?";
  const hit = KB.find((e) => e.keys.some((k) => m.includes(k)));
  if (hit) return hit.answer;
  if (/warrant/.test(m)) {
    return 'Most Brightwell products carry a 24-month warranty from the date of purchase; laptops and wearables carry 12 months. Tell me which product you have (e.g. tablet, TV, washing machine) and I can give you the exact period and repair options.\n\n📄 Source: Brightwell Warranty Guide › Standard warranty';
  }
  return "I'm not sure I have that in my knowledge base. I can answer questions about warranty periods, registering a product, booking repairs, returns, delivery and payments. Could you rephrase, or tell me which product you're asking about?";
}
