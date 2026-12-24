const artwork = {
  'smartphone-repair': ['📱', '#1762a8'],
  'e-waste-collection': ['♻️', '#33845b'],
  'computer-software-support': ['💻', '#5266b4'],
  'solar-phone-charging-station': ['☀️', '#d98b00'],
  'gaming-station': ['🎮', '#8054a8'],
  'printer-servicing-cartridge-supplies': ['🖨️', '#5266b4'],
  'television-radio-repair': ['📺', '#1762a8'],
  'sound-equipment-services': ['🔊', '#8054a8'],
  'digital-illuminated-signage': ['💡', '#d98b00'],
  'camera-accessories-fabrication': ['📷', '#5266b4'],
  'mushroom-farming': ['🍄', '#a65344'],
  'seedling-nursery': ['🌱', '#33845b'],
  'poultry-egg-production': ['🥚', '#d98b00'],
  'peanut-butter-production': ['🥜', '#a65344'],
  'chapati-mandazi-supply': ['🫓', '#d98b00'],
  'compost-production': ['♻️', '#33845b'],
  'spice-processing-packaging': ['🫙', '#a65344'],
  'sweet-potato-farming-processing': ['🍠', '#a65344'],
  'popcorn-production': ['🍿', '#d98b00'],
  'farm-equipment-hire': ['🚜', '#33845b'],
  'virtual-assistant-services': ['🧑‍💻', '#5266b4'],
  'transcription-services': ['🎧', '#8054a8'],
  'cv-cover-letter-writing': ['📄', '#1762a8'],
  'digital-template-sales': ['🗂️', '#5266b4'],
  'translation-interpretation': ['🌐', '#1762a8'],
  'voice-over-services': ['🎙️', '#8054a8'],
  'affiliate-marketing': ['🔗', '#d98b00'],
  'digital-business-directory': ['📍', '#33845b'],
  'software-testing-services': ['🧪', '#5266b4'],
  'data-annotation-services': ['🏷️', '#8054a8'],
  'book-rental-service': ['📚', '#a65344'],
  'holiday-activity-camps': ['⛺', '#33845b'],
  'public-speaking-workshops': ['🎤', '#8054a8'],
  'chess-coaching': ['♟️', '#5266b4'],
  'educational-board-games': ['🎲', '#d98b00'],
  'music-lessons': ['🎵', '#8054a8'],
  'art-craft-classes': ['🎨', '#a65344'],
  'youth-football-coaching': ['⚽', '#33845b'],
  'study-space-rental': ['📖', '#1762a8'],
  'exercise-book-covers': ['📒', '#d98b00'],
  'online-second-hand-bookshop': ['📚', '#a65344'],
  'online-gift-hampers': ['🎁', '#a65344'],
  'print-on-demand-merchandise': ['👕', '#5266b4'],
  'online-ornamental-plant-shop': ['🪴', '#33845b'],
  'online-sports-merchandise': ['🏅', '#d98b00'],
  'online-party-decoration-supplies': ['🎈', '#a65344'],
  'online-art-sales': ['🖼️', '#8054a8'],
  'online-consignment-business': ['♻️', '#33845b'],
  'online-made-to-order-snacks': ['🧁', '#a65344'],
  'personal-shopping-services': ['🛍️', '#d98b00'],
  'mitumba-clothing-stall': ['👚', '#8054a8'],
  'second-hand-footwear-resale': ['👟', '#5266b4'],
  'perfume-retail': ['🧴', '#8054a8'],
  'fresh-fruit-stall': ['🍊', '#d98b00'],
  'kitchen-utensils-retail': ['🍳', '#a65344'],
  'beaded-jewellery-business': ['📿', '#8054a8'],
  'motorcycle-spare-parts-retail': ['🏍️', '#5266b4'],
  'sewing-materials-retail': ['🧵', '#a65344'],
  'paper-packaging-supplies': ['🛍️', '#33845b'],
  'flower-arrangement-retail': ['💐', '#a65344']
};

export function hasIdeaArtwork(slug) {
  return Boolean(slug && artwork[slug]);
}

export function ideaArtworkUrl(slug, title = 'Business idea') {
  const design = artwork[slug];
  if (!design) return null;

  const [symbol, accent] = design;
  const safeTitle = String(title)
    .replace(/[&<>"]/g, character => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;'
    })[character])
    .slice(0, 42);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f6f9ff"/><stop offset="1" stop-color="#fff5df"/></linearGradient></defs><rect width="640" height="400" fill="url(#bg)"/><circle cx="524" cy="96" r="95" fill="${accent}" opacity=".09"/><circle cx="112" cy="336" r="118" fill="${accent}" opacity=".07"/><rect x="176" y="52" width="288" height="232" rx="38" fill="#fff" stroke="#e1e8f0" stroke-width="3"/><circle cx="320" cy="166" r="79" fill="${accent}" opacity=".12"/><text x="320" y="194" text-anchor="middle" font-family="Segoe UI Emoji, Apple Color Emoji, sans-serif" font-size="92">${symbol}</text><rect x="244" y="252" width="152" height="9" rx="4.5" fill="${accent}" opacity=".32"/><text x="320" y="333" text-anchor="middle" fill="#082653" font-family="Arial, sans-serif" font-size="21" font-weight="700">${safeTitle}</text><text x="320" y="362" text-anchor="middle" fill="#64778e" font-family="Arial, sans-serif" font-size="13" letter-spacing="2">QUANTBISNESS IDEA</text></svg>`;
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
