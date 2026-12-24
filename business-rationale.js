export function businessRationale(idea) {
  const subject = `${idea.name || ''} ${idea.description || ''}`.toLowerCase();

  if (/repair|refurbish|fix|maintenance/.test(subject)) {
    return 'Phones, computers, and other devices are used for work, learning, payments, and communication, so faults and accidental damage create ongoing repair needs. Some customers also need help protecting or recovering important files, photos, and contacts. Trustworthy diagnosis, clear estimates, careful data handling, and reliable repairs can build repeat and referral business; never promise data recovery before assessing the device.';
  }
  if (/agric|farm|crop|cassava|food|juice|honey|grain|livestock|fish/.test(subject)) {
    return 'Food and agricultural supply chains serve recurring needs, and processing, reliable delivery, or solving a local production problem can create value beyond simply reselling raw produce. The opportunity depends on confirming buyers, seasonal supply, safe handling, and workable margins before investing.';
  }
  if (/tourism|tour|travel|safari|hospitality/.test(subject)) {
    return 'Visitors look for distinctive, trustworthy ways to experience a place, creating room for focused local experiences and services. A viable offer needs validated visitor demand, reliable partners, safe delivery, and a plan for seasonal changes.';
  }
  if (/education|tutor|learning|training|school|teaching|exam/.test(subject)) {
    return 'Learners, families, and institutions regularly seek useful skills and better learning support. A focused service with credible instruction and visible learner progress can earn repeat customers, provided the target group and willingness to pay are tested first.';
  }
  if (/e-commerce|online store|retail|shop|store|marketplace|resell|fashion|beauty|grocery|suppl/.test(subject)) {
    return 'Customers value convenient access to products they need, and a focused range with dependable stock, clear prices, and reliable delivery can stand out from general sellers. Test actual orders and stock turnover before tying up too much cash in inventory.';
  }
  if (/digital|software|technology|website|app|data|automation|freelanc|design|marketing|content|cloud|connectivity/.test(subject)) {
    return 'People and organizations pay for digital work when it saves time, solves a recurring problem, or helps them reach customers. A small, clearly defined service can be tested before taking on major costs; demonstrate a useful result and earn trust through delivery and support.';
  }
  if (/real estate|property|housing|building|construction|rental/.test(subject)) {
    return 'Property owners, tenants, and builders need ongoing help finding, maintaining, and using space. A focused service can earn repeat business by reducing a concrete hassle, but location, permissions, capital needs, and local demand must be checked carefully.';
  }
  if (/energy|solar|power|waste/.test(subject)) {
    return 'Households and organizations need dependable energy and practical ways to manage costs or waste. A focused product or service can address that need, but equipment quality, technical capability, approvals, maintenance, and customer savings must be verified before scaling.';
  }

  return 'A business can work when it solves a real problem for identifiable customers who are willing and able to pay. Start with a narrow offer, verify demand and competing options locally, then expand only when sales and costs show the model is sustainable.';
}
