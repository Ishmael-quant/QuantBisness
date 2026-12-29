import { isSupabaseConfigured, supabase } from './supabase-client.js';
import { appendIdeaImageCredit } from './idea-image-credit.js';
import { businessRationale } from './business-rationale.js';
import { ideaStockPhoto } from './idea-stock-photos.js';

const statusMessage = document.getElementById('ideaDetailStatus');
const content = document.getElementById('ideaDetailContent');
const params = new URLSearchParams(window.location.search);
const staticIdea = {
  slug: params.get('slug'),
  name: params.get('name'),
  description: params.get('description'),
  image_url: params.get('image'),
  image_credit: params.get('imageCredit'),
  image_credit_url: params.get('imageCreditUrl'),
  image_license: params.get('imageLicense'),
  image_license_url: params.get('imageLicenseUrl'),
  budget_tier: params.get('budget'),
  industry: params.get('industry'),
  region: params.get('region')
};
const industryLabels = {
  tech: 'Technology',
  agric: 'Agriculture & food',
  digital: 'Digital',
  education: 'Education',
  stores: 'E-commerce & retail',
  other: 'Other'
};
const regionLabels = {
  central: 'Central Province',
  coast: 'Coast Province',
  eastern: 'Eastern Province',
  nairobi: 'Nairobi Province',
  north_eastern: 'North Eastern Province',
  nyanza: 'Nyanza Province',
  rift_valley: 'Rift Valley Province',
  western: 'Western Province'
};
const budgetLabels = {
  p1000: 'Under 1,000',
  p50000: 'Under 50,000',
  p100000: 'Under 100,000',
  p500000: 'Under 500,000',
  p1000000: 'Under 1 million',
  'p1000000+': '1 million+'
};
const starterSlugs = new Set([
  'electronic-device-repairs',
  'e-commerce',
  'freelancing',
  'cassava-processing',
  'waste-to-energy-plant',
  'real-estate-property-tech',
  'technology-software-development',
  'fashion-beauty-industry',
  'tourism'
]);

function setStatus(message, state = '') {
  statusMessage.textContent = message;
  statusMessage.dataset.state = state;
}

function safeHttpUrl(value) {
  if (!value) return null;
  try {
    const url = new URL(value, window.location.href);
    return url.protocol === 'https:' || url.protocol === 'http:' ? url.href : null;
  } catch {
    return null;
  }
}

function appendLinkedText(element, text) {
  const parts = text.split(/(https?:\/\/[^\s]+)/gi);
  parts.forEach(part => {
    if (!/^https?:\/\//i.test(part)) {
      element.append(document.createTextNode(part));
      return;
    }

    const match = part.match(/^(https?:\/\/[^\s]+?)([.,;:!?)}\]]*)$/);
    const url = safeHttpUrl(match ? match[1] : part);
    if (!url) {
      element.append(document.createTextNode(part));
      return;
    }

    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = match ? match[1] : part;
    element.append(link);
    if (match?.[2]) element.append(document.createTextNode(match[2]));
  });
}

function renderIdea(idea) {
  document.title = `${idea.name} | Business Idea | QuantBisness`;
  document.querySelector('meta[name="description"]').content =
    `${idea.name}: explore the idea, consider its budget and industry, and plan practical first steps with QuantBisness.`;
  document.querySelector('meta[property="og:title"]').content = document.title;
  document.querySelector('meta[property="og:description"]').content = idea.description;
  document.getElementById('ideaTitle').textContent = idea.name;
  document.getElementById('breadcrumbTitle').textContent = idea.name;
  document.getElementById('ideaDescription').textContent = idea.description;
  document.getElementById('ideaWhyItCanWork').textContent =
    `Why it could work: ${businessRationale(idea)}`;

  const existingImageUrl = safeHttpUrl(idea.image_url);
  const stockPhoto = existingImageUrl ? null : ideaStockPhoto(idea.slug || staticIdea.slug);
  const imageUrl = existingImageUrl || safeHttpUrl(stockPhoto?.image_url);
  if (imageUrl) {
    const image = document.createElement('img');
    image.src = imageUrl;
    image.alt = idea.name;
    image.fetchPriority = 'high';
    const imageWrap = document.getElementById('ideaImageWrap');
    imageWrap.append(image);
    appendIdeaImageCredit(imageWrap, existingImageUrl ? idea : stockPhoto, 'idea-image-credit idea-detail-image-credit');
    imageWrap.hidden = false;
  }

  const facts = document.getElementById('ideaFacts');
  const labels = [
    budgetLabels[idea.budget_tier] && `Budget tier · ${budgetLabels[idea.budget_tier]}`,
    industryLabels[idea.industry],
    regionLabels[idea.region] || (idea.region
      ? `Province · ${idea.region.replaceAll('_', ' ').replace(/\b\w/g, letter => letter.toUpperCase())}`
      : 'Province · Open')
  ].filter(Boolean);
  labels.forEach(label => {
    const fact = document.createElement('span');
    fact.textContent = label;
    facts.append(fact);
  });

  content.hidden = false;
  setStatus('');
}

const repairBusinessSlugs = new Set([
  'electronic-device-repairs',
  'computer-hardware-repair-refurbishment'
]);

const tailoredGuideMarker = '[QuantBisness tailored setup guide v1]';

function parseTailoredSetupGuide(details) {
  const markerIndex = details?.indexOf(tailoredGuideMarker) ?? -1;
  if (markerIndex < 0) return null;

  const notes = details.slice(0, markerIndex).trim();
  const guideText = details.slice(markerIndex + tailoredGuideMarker.length).trim();
  const steps = guideText.split(/\n(?=\d+\.\s)/).filter(Boolean).map(section => {
    const [titleLine, ...lines] = section.split('\n');
    const description = lines.find(line => line.startsWith('Description:'))?.slice('Description:'.length).trim() || '';
    const resources = lines
      .filter(line => line.startsWith('Resource:'))
      .map(line => {
        const [label, url] = line.slice('Resource:'.length).split('|').map(value => value.trim());
        return { label, url };
      })
      .filter(resource => resource.label && resource.url);

    return {
      title: titleLine.replace(/^\d+\.\s*/, '').trim(),
      description,
      resources
    };
  });

  return { notes, steps };
}

function renderSetupGuide(details, slug) {
  const repairSteps = [
    {
      title: 'Choose Your Niche and Business Model',
      description: 'Decide which devices and repairs to focus on, such as phones, computers, or common hardware faults. Validate local demand, your skills, startup budget, parts availability, and whether you will repair in-shop, offer pickup, or provide services to organizations.'
    },
    {
      title: 'Register and Get Local Permits',
      description: 'Choose a business structure and confirm the current registration, tax, and county permit requirements for your location before opening. Requirements can vary by activity and county, so verify them with the relevant Kenyan authorities.',
      resources: [
        {
          label: 'Business planning video — BizMove (5:17)',
          url: 'https://www.youtube.com/watch?v=rNmzsCBdKnE&t=317s'
        }
      ]
    },
    {
      title: 'Buy Essential Tools and Parts',
      description: 'Start with reliable tools for inspection, diagnosis, safe disassembly, cleaning, and common repairs. Stock only frequently used parts at first, buy from suppliers you can verify, and add specialized board-level equipment as customer demand and skills grow.',
      resources: [
        {
          label: 'Tools for starting a phone-repair business in Kenya',
          url: 'https://musicandfilmacademy.ac.ke/electronics-hardware-repair/tools-needed-to-start-phone-repair-business-in-kenya/'
        },
        {
          label: 'How to start a successful repair business',
          url: 'https://repairbiz.store/blog/how-to-start-a-successful-repair-business'
        },
        {
          label: 'Mobile repair workstation demonstration — ETech47',
          url: 'https://www.youtube.com/watch?v=Zu1FYqNLGo4'
        }
      ]
    },
    {
      title: 'Set Up Operations and Attract Customers',
      description: 'Use a consistent intake, diagnosis, quotation, customer approval, repair, testing, and handover process. Keep clear records of devices and parts, protect customer data, explain warranties and limitations, and build trust through referrals, reviews, and local partnerships.'
    }
  ];
  const defaultSteps = [
    ['Verify the problem and customer', 'Validate demand', 'Choose one customer group and one problem this business will solve. Talk with potential customers, observe how they currently solve it, compare nearby or online alternatives, and ask what they would pay. Look for evidence such as a trial, booking, or paid order rather than relying only on compliments.'],
    ['Shape a simple first offer', 'Define the model', 'Decide exactly what you will sell first, who it is for, how customers will receive it, and how you will earn revenue. Keep the first offer narrow enough to deliver consistently. Write down what is included, the price, delivery time, payment terms, and what happens if something goes wrong.'],
    ['Calculate costs, price, and cash needs', 'Check the numbers', 'List one-time startup costs, monthly fixed costs, and per-sale costs such as supplies, transport, packaging, payment fees, spoilage, returns, or labour. Get current local quotations, set a price that covers costs and leaves a realistic margin, estimate how many sales cover monthly costs, and plan working cash for slow periods. Test conservative sales assumptions before borrowing or buying equipment.'],
    ['Plan suppliers and daily operations', 'Prepare delivery', 'Identify dependable suppliers and compare quality, minimum orders, lead times, payment terms, warranties, and backup options. Set up the workspace and tools you actually need for a small pilot. Map the process from customer enquiry through payment, delivery or service, follow-up, and handling complaints; define quality and safety checks.'],
    ['Register and confirm local requirements', 'Handle compliance', 'Choose a suitable business structure and confirm the current registration process with Kenya’s Business Registration Service. Check tax obligations with KRA, the relevant county for business permits and premises, and the relevant regulator for any sector-specific licences or standards. Requirements differ by activity and location, so verify them before trading; keep registration, permit, tax, sales, and expense records.'],
    ['Set up how customers will find and trust you', 'Prepare to sell', 'Choose one or two channels your target customers already use, such as a visible local location, referrals, WhatsApp Business, or social media. Prepare clear prices, contact details, service or delivery terms, and a simple way to record enquiries and orders. Ask permission before using customer information, and explain warranties or limitations plainly.'],
    ['Run a small pilot and open deliberately', 'Test the launch', 'Start with a limited number of customers, a small batch, or a short service trial. Record what people asked for, what they bought, actual time and costs, late deliveries, defects, and complaints. Fix problems and adjust the offer before committing to larger stock, a long lease, or expansion.'],
    ['Track results and improve before growing', 'Operate sustainably', 'Record every sale and expense, reconcile payments, monitor cash on hand, stock or job completion, and follow up with customers. Review profit per sale, repeat purchases, referrals, and customer feedback regularly. Reinvest or expand only when the evidence shows demand and the business can deliver reliably.']
  ];
  const formula = document.getElementById('ideaSetupFormula');
  const tailoredGuide = parseTailoredSetupGuide(details || '');
  const specificSteps = repairBusinessSlugs.has(slug)
    ? repairSteps.map(step => [step.title, step.description, step.resources || []])
    : tailoredGuide?.steps.map(step => [step.title, step.description, step.resources]) || [];
  const renderStep = (title, label, description, resources) => {
    const card = document.createElement('article');
    const number = document.createElement('span');
    number.textContent = label;
    const heading = document.createElement('h3');
    heading.textContent = title;
    const copy = document.createElement('p');
    copy.textContent = description;
    card.append(number, heading, copy);
    resources.forEach(resource => {
      const link = document.createElement('a');
      link.href = resource.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = resource.label;
      card.append(link);
    });
    formula.append(card);
  };
  defaultSteps.forEach(([title, subtitle, description], index) => {
    renderStep(title, `0${index + 1} · ${subtitle}`, description, []);
  });
  if (specificSteps.length) {
    const specificHeading = document.createElement('h3');
    specificHeading.className = 'idea-guide-subheading';
    specificHeading.textContent = 'Tips specific to this business idea';
    formula.append(specificHeading);
    specificSteps.forEach(([title, description, resources]) => {
      renderStep(title, 'Idea-specific', description, resources);
    });
  }
  formula.hidden = false;

  const practicalDetails = document.getElementById('ideaPracticalDetails');
  const paragraphs = (tailoredGuide?.notes || details || '').trim().split(/\n\s*\n/).filter(Boolean);
  paragraphs.forEach(text => {
    const paragraph = document.createElement('p');
    appendLinkedText(paragraph, text);
    practicalDetails.append(paragraph);
  });

  if (tailoredGuide || repairBusinessSlugs.has(slug)) {
    const completion = document.createElement('div');
    completion.className = 'idea-guide-completion';
    const completionHeading = document.createElement('h3');
    completionHeading.textContent = 'Complete your launch plan';
    const completionList = document.createElement('ul');
    [
      'Write down one-time, monthly, and per-sale costs; obtain current supplier quotations; set a price and estimate the sales needed to cover costs.',
      'Confirm registration, tax, county permits, premises rules, and any sector-specific approvals with the relevant Kenyan authorities before trading.',
      'Prepare a repeatable way to take orders, deliver the product or service, record payments and expenses, protect customer information, and resolve problems.',
      'Begin with a small pilot, record real sales and costs, collect customer feedback, and correct weaknesses before investing in larger stock or expansion.'
    ].forEach(text => {
      const item = document.createElement('li');
      item.textContent = text;
      completionList.append(item);
    });
    completion.append(completionHeading, completionList);
    practicalDetails.append(completion);
  }

  const resourceSection = document.createElement('section');
  resourceSection.className = 'idea-guide-resources';
  const resourceHeading = document.createElement('h3');
  resourceHeading.textContent = 'Learning and official resources';
  const resourceIntro = document.createElement('p');
  resourceIntro.textContent = 'Use videos and AI to explore questions, but verify legal, tax, safety, and cost details with current official sources and local professionals.';
  const resourceList = document.createElement('ul');
  [
    ['YouTube: Kenya small-business launch videos', 'https://www.youtube.com/results?search_query=Kenya+small+business+how+to+start+market+research+business+plan'],
    ['Gemini: brainstorm and tailor your plan', 'https://gemini.google.com/'],
    ['Kenya Business Registration Service', 'https://brs.go.ke/'],
    ['Kenya Revenue Authority', 'https://www.kra.go.ke/'],
    ['Market research and startup-cost planning guide (U.S. SBA)', 'https://www.sba.gov/counseling/plan-your-business/']
  ].forEach(([label, url]) => {
    const item = document.createElement('li');
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = label;
    item.append(link);
    resourceList.append(item);
  });
  resourceSection.append(resourceHeading, resourceIntro, resourceList);
  practicalDetails.append(resourceSection);

  document.getElementById('ideaPracticalSection').hidden = false;
}

async function loadIdea() {
  const id = params.get('id');
  const slug = params.get('slug');
  if (!id && !slug) {
    setStatus('Choose an idea from the listing to view its details.', 'error');
    return;
  }

  if (isSupabaseConfigured) {
    const { data: sessionData, error: sessionError } = await supabase.auth.getSession();
    if (sessionError) throw sessionError;
    const isSignedIn = Boolean(sessionData.session?.user);
    const column = id ? 'id' : 'slug';
    const { data, error } = await supabase
      .from('business_ideas')
      .select('slug, name, description, image_url, image_credit, image_credit_url, image_license, image_license_url, budget_tier, industry, region')
      .eq(column, id || slug)
      .eq('status', 'approved')
      .maybeSingle();
    if (error) throw error;
    if (!data) {
      if (slug && starterSlugs.has(slug) && staticIdea.name && staticIdea.description) {
        renderIdea(staticIdea);
      } else {
        setStatus('This idea is no longer available. Browse the approved ideas for other opportunities.', 'error');
      }
      if (!isSignedIn) document.getElementById('ideaGuideSignIn').hidden = false;
      else renderSetupGuide(staticIdea.details, staticIdea.slug || slug);
      return;
    }

    let setupDetails = null;
    let setupDetailsStatus = '';
    if (isSignedIn) {
      const { data: setupData, error: setupError } = await supabase
        .from('business_ideas')
        .select('details')
        .eq(column, id || slug)
        .eq('status', 'approved')
        .maybeSingle();
      if (setupError?.code === '42703' && setupError.message.includes('details')) {
        setupDetailsStatus = 'Idea loaded, but its additional setup notes are unavailable. Run supabase/member-access-simplification.sql in the Supabase SQL Editor to add them.';
      } else if (setupError) {
        throw setupError;
      } else {
        setupDetails = setupData?.details || null;
      }
    }

    renderIdea(data);
    if (isSignedIn) {
      renderSetupGuide(setupDetails, data.slug || slug);
      if (setupDetailsStatus) setStatus(setupDetailsStatus, 'error');
    } else {
      document.getElementById('ideaGuideSignIn').hidden = false;
    }
    return;
  }

  if (staticIdea.name && staticIdea.description) {
    renderIdea(staticIdea);
    document.getElementById('ideaGuideSignIn').hidden = false;
  } else {
    setStatus('Idea details are unavailable. Return to the listing and choose one of the starter ideas.', 'error');
  }
}

loadIdea().catch(error => {
  console.error('Could not load business idea details.', error);
  setStatus(`Could not load this idea: ${error.message}`, 'error');
});
