const photos = {
  'smartphone-repair': 'photo-1511707171634-5f897ff02aa9',
  'e-waste-collection': 'photo-1550009158-9ebf69173e03',
  'computer-software-support': 'photo-1498050108023-c5249f4df085',
  'solar-phone-charging-station': 'photo-1509391366360-2e959784a276',
  'gaming-station': 'photo-1542751371-adc38448a05e',
  'printer-servicing-cartridge-supplies': 'photo-1517842645767-c639042777db',
  'television-radio-repair': 'photo-1593359677879-a4bb92f829d1',
  'sound-equipment-services': 'photo-1598488035139-bdbb2231ce04',
  'digital-illuminated-signage': 'photo-1558618666-fcd25c85cd64',
  'camera-accessories-fabrication': 'photo-1516035069371-29a1b244cc32',
  'mushroom-farming': 'photo-1506976785307-8732e854ad03',
  'seedling-nursery': 'photo-1416879595882-3373a0480b5b',
  'poultry-egg-production': 'photo-1518569656558-1f25e69d93d7',
  'peanut-butter-production': 'photo-1599599810694-b5ac4dd3b6b5',
  'chapati-mandazi-supply': 'photo-1509440159596-0249088772ff',
  'compost-production': 'photo-1464226184884-fa280b87c399',
  'spice-processing-packaging': 'photo-1596040033229-a9821ebd058d',
  'sweet-potato-farming-processing': 'photo-1518977676601-b53f82aba655',
  'popcorn-production': 'photo-1578849278619-e73505e9610f',
  'farm-equipment-hire': 'photo-1592982537447-7440770cbfc9',
  'virtual-assistant-services': 'photo-1521737711867-e3b97375f902',
  'transcription-services': 'photo-1590602847861-f357a9332bbc',
  'cv-cover-letter-writing': 'photo-1586281380349-632531db7ed4',
  'digital-template-sales': 'photo-1455390582262-044cdead277a',
  'translation-interpretation': 'photo-1525186402429-b4ff38bedec6',
  'voice-over-services': 'photo-1590658268037-6bf12165a8df',
  'affiliate-marketing': 'photo-1553877522-43269d4ea984',
  'digital-business-directory': 'photo-1497366754035-f200968a6e72',
  'software-testing-services': 'photo-1516321318423-f06f85e504b3',
  'data-annotation-services': 'photo-1545235617-9465d2a55698',
  'book-rental-service': 'photo-1507842217343-583bb7270b66',
  'holiday-activity-camps': 'photo-1502082553048-f009c37129b9',
  'public-speaking-workshops': 'photo-1475721027785-f74eccf877e2',
  'chess-coaching': 'photo-1529699211952-734e80c4d42b',
  'educational-board-games': 'photo-1606092195730-5d7b9af1efc5',
  'music-lessons': 'photo-1511379938547-c1f69419868d',
  'art-craft-classes': 'photo-1513364776144-60967b0f800f',
  'youth-football-coaching': 'photo-1521412644187-c49fa049e84d',
  'study-space-rental': 'photo-1434030216411-0b793f4b4173',
  'exercise-book-covers': 'photo-1456513080510-7bf3a84b82f8',
  'online-second-hand-bookshop': 'photo-1495446815901-a7297e633e8d',
  'online-gift-hampers': 'photo-1513201099705-a9746e1e201f',
  'print-on-demand-merchandise': 'photo-1521572163474-6864f9cf17ab',
  'online-ornamental-plant-shop': 'photo-1485955900006-10f4d324d411',
  'online-sports-merchandise': 'photo-1574629810360-7efbbe195018',
  'online-party-decoration-supplies': 'photo-1511795409834-ef04bbd61622',
  'online-art-sales': 'photo-1579783902614-a3fb3927b6a5',
  'online-consignment-business': 'photo-1555529669-e69e7aa0ba9a',
  'online-made-to-order-snacks': 'photo-1555507036-ab1f4038808a',
  'personal-shopping-services': 'photo-1483985988355-763728e1935b',
  'mitumba-clothing-stall': 'photo-1490481651871-ab68de25d43d',
  'second-hand-footwear-resale': 'photo-1542291026-7eec264c27ff',
  'perfume-retail': 'photo-1594035910387-fea47794261f',
  'fresh-fruit-stall': 'photo-1610832958506-aa56368176cf',
  'kitchen-utensils-retail': 'photo-1556911220-e15b29be8c8f',
  'beaded-jewellery-business': 'photo-1611652022419-a9419f74343d',
  'motorcycle-spare-parts-retail': 'photo-1558981806-ec527fa84c39',
  'sewing-materials-retail': 'photo-1503342217505-b0a15ec3261c',
  'paper-packaging-supplies': 'photo-1607082349566-187342175e2f',
  'flower-arrangement-retail': 'photo-1490750967868-88aa4486c946'
};

const unsplashLicense = {
  image_credit: 'Photo via Unsplash',
  image_credit_url: 'https://unsplash.com/',
  image_license: 'Unsplash License',
  image_license_url: 'https://unsplash.com/license'
};

export function ideaStockPhoto(slug) {
  const photoId = photos[slug];
  if (!photoId) return null;

  return {
    image_url: `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=900&q=82`,
    ...unsplashLicense
  };
}
