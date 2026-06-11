export interface Peptide {
  name: string
  description: string
  dose: string
}

export interface Review {
  name: string
  initials: string
  location: string
  rating: number
  content: string
  goal: string
}

export interface Product {
  slug: string
  emoji: string
  name: string
  dose?: string
  tagline: string
  shortDescription: string
  fullDescription?: string
  price: number
  badge: string
  accent: 'emerald' | 'amber' | 'violet'
  goals: string[]
  features: string[]
  peptides?: Peptide[]
  howItWorks?: { title: string; body: string }[]
  faqs?: { q: string; a: string }[]
  reviews?: Review[]
  isPopular?: boolean
}

export const PRODUCTS: Product[] = [
  // ─── Existing Protocols ──────────────────────────────────────────────────────
  {
    slug: 'recover',
    emoji: '🔋',
    name: 'RECOVER Protocol',
    tagline: 'Repair. Rebuild. Return Stronger.',
    shortDescription: 'Support faster recovery, reduce inflammation, and improve performance.',
    fullDescription:
      'The RECOVER Protocol combines BPC-157 and TB-500 — two of the most researched tissue-repair peptides available. BPC-157 (Body Protection Compound) accelerates healing of tendons, ligaments, and muscle fibres while simultaneously reducing inflammation. TB-500, a synthetic version of Thymosin Beta-4, promotes cell migration, blood vessel formation, and flexibility. Together they form the gold standard recovery stack used by elite athletes and biohackers worldwide.',
    price: 89,
    badge: 'Best for Athletes',
    accent: 'emerald',
    goals: ['Muscle & Recovery', 'Joint Health'],
    features: [
      'Faster muscle recovery',
      'Reduced inflammation & soreness',
      'Enhanced joint & tendon health',
      'Improved athletic performance',
      'Supports gut health',
      'Accelerates injury repair',
    ],
    peptides: [
      {
        name: 'BPC-157',
        description:
          'Body Protection Compound — a 15-amino-acid peptide that accelerates tissue healing, reduces inflammation, and supports gut integrity.',
        dose: '200–500 mcg/day',
      },
      {
        name: 'TB-500',
        description:
          'Thymosin Beta-4 — promotes angiogenesis, cell migration, and flexibility. Exceptionally effective for chronic injuries and post-surgical recovery.',
        dose: '2 mg twice per week',
      },
    ],
    howItWorks: [
      {
        title: 'Take your daily protocol',
        body: 'BPC-157 is taken orally each morning. Our sublingual formulation maximises bioavailability without injections.',
      },
      {
        title: 'Peptides signal repair',
        body: 'BPC-157 activates growth factor signalling in injured tissue. TB-500 mobilises stem cells and initiates angiogenesis at the site of damage.',
      },
      {
        title: 'Recovery accelerates',
        body: 'Most users notice reduced DOMS within 3–5 days and significant joint/tendon improvement within 2–4 weeks.',
      },
    ],
    faqs: [
      {
        q: 'How long until I see results from RECOVER?',
        a: 'Most users report reduced muscle soreness within the first week. Significant joint or tendon improvement typically occurs between weeks 2–6 depending on injury severity.',
      },
      {
        q: 'Can I stack RECOVER with other protocols?',
        a: 'Yes. RECOVER pairs exceptionally well with ENERGY+ for athletes who want both performance and recovery support.',
      },
      {
        q: 'Is BPC-157 safe for long-term use?',
        a: 'BPC-157 has a strong safety profile in published research with no noted adverse effects at standard doses. We recommend cycling: 8 weeks on, 4 weeks off.',
      },
      {
        q: 'Do I need to inject anything?',
        a: 'No. All PeptideWellness protocols use oral or sublingual delivery — completely needle-free.',
      },
    ],
    reviews: [
      {
        name: 'Marcus T.',
        initials: 'MT',
        location: 'California, USA',
        rating: 5,
        content:
          'After knee surgery I thought I\'d never compete again. The RECOVER Protocol had me back in the gym in half the expected time. BPC-157 is genuinely remarkable.',
        goal: 'Muscle & Recovery',
      },
      {
        name: 'Lisa M.',
        initials: 'LM',
        location: 'Oregon, USA',
        rating: 5,
        content:
          'I\'ve been dealing with chronic shoulder pain for 3 years. Six weeks on RECOVER and the pain is 80% gone. I\'m a believer.',
        goal: 'Joint Health',
      },
      {
        name: 'Derek O.',
        initials: 'DO',
        location: 'Colorado, USA',
        rating: 5,
        content:
          'Train twice a day, six days a week. RECOVER is the only thing that makes that sustainable. My DOMS is basically gone.',
        goal: 'Athletic Performance',
      },
    ],
    isPopular: true,
  },
  {
    slug: 'energy-plus',
    emoji: '⚡',
    name: 'ENERGY+ Protocol',
    tagline: 'Sharper. Faster. Unstoppable.',
    shortDescription: 'Enhance energy, mental clarity, fat metabolism, and sustained stamina.',
    fullDescription:
      'The ENERGY+ Protocol combines Sermorelin and CJC-1295 — two growth hormone releasing hormones (GHRH) that stimulate your pituitary gland to produce and release more of your own human growth hormone. This results in sustained improvements in energy, body composition, mental focus, and metabolic rate. Unlike synthetic HGH, this approach is completely natural — it restores your body\'s own production rather than replacing it.',
    price: 99,
    badge: 'Most Popular',
    accent: 'amber',
    goals: ['Fat Loss', 'Energy & Focus'],
    features: [
      'Boosted natural HGH production',
      'Enhanced fat metabolism',
      'Sharper mental focus',
      'Improved sleep quality',
      'Sustained energy levels',
      'Better body composition',
    ],
    peptides: [
      {
        name: 'Sermorelin',
        description:
          'A GHRH analogue that stimulates the pituitary to release growth hormone. Supports fat loss, muscle tone, and energy.',
        dose: '200–300 mcg/night',
      },
      {
        name: 'CJC-1295',
        description:
          'A longer-acting GHRH analogue with a drug affinity complex that extends half-life. Produces sustained GH pulses for 24–48 hours.',
        dose: '1–2 mg/week',
      },
    ],
    howItWorks: [
      {
        title: 'Evening sublingual dose',
        body: 'Sermorelin is taken sublingually before bed, timing the dose to align with your body\'s natural overnight GH pulse.',
      },
      {
        title: 'Pituitary stimulation',
        body: 'Sermorelin and CJC-1295 bind to GHRH receptors in the pituitary, amplifying natural GH release without suppressing the feedback loop.',
      },
      {
        title: 'Sustained metabolic lift',
        body: 'Within 4–8 weeks users report improved body composition, sharper energy, and better sleep quality as GH levels optimise.',
      },
    ],
    faqs: [
      {
        q: 'How is ENERGY+ different from taking HGH directly?',
        a: 'ENERGY+ stimulates your body to produce its own GH rather than introducing synthetic HGH. This preserves your pituitary feedback loop and is far safer for long-term use.',
      },
      {
        q: 'When will I start feeling more energy?',
        a: 'Most users notice improved sleep quality within 1–2 weeks and significant energy improvements by week 4–6.',
      },
      {
        q: 'Will ENERGY+ help with fat loss?',
        a: 'Yes. Elevated GH promotes lipolysis (fat breakdown), especially visceral fat. Most users see meaningful changes in body composition within 8–12 weeks.',
      },
      {
        q: 'Is this suitable for women?',
        a: 'Absolutely. Sermorelin and CJC-1295 are equally effective and safe for men and women.',
      },
    ],
    reviews: [
      {
        name: 'Amanda R.',
        initials: 'AR',
        location: 'Florida, USA',
        rating: 5,
        content:
          'I\'ve lost 18 pounds and kept it off. My energy levels are through the roof and I actually look forward to working out now.',
        goal: 'Fat Loss',
      },
      {
        name: 'James P.',
        initials: 'JP',
        location: 'Texas, USA',
        rating: 5,
        content:
          'Running a startup means I need to be sharp at 5am and midnight. ENERGY+ is the only thing that\'s made a real, sustained difference.',
        goal: 'Energy & Focus',
      },
      {
        name: 'Tanya B.',
        initials: 'TB',
        location: 'Georgia, USA',
        rating: 4,
        content:
          'Sleep improved massively in the first 2 weeks. Energy followed. Body composition changes took about 6 weeks but they\'re real.',
        goal: 'Body Composition',
      },
    ],
    isPopular: false,
  },
  {
    slug: 'longevity',
    emoji: '🌿',
    name: 'LONGEVITY Protocol',
    tagline: 'Age Better. Live Longer.',
    shortDescription: 'Support healthy aging, cellular regeneration, and overall vitality.',
    fullDescription:
      'The LONGEVITY Protocol uses Epithalon — one of the most fascinating peptides in anti-aging science — alongside BPC-157 for systemic healing support. Epithalon (Epitalon) is a tetrapeptide that activates telomerase, the enzyme responsible for maintaining and extending telomere length. Longer telomeres are directly correlated with cellular lifespan and biological age. Combined with BPC-157\'s tissue repair properties, this protocol addresses aging at the cellular level.',
    price: 109,
    badge: 'For Long-Term Health',
    accent: 'violet',
    goals: ['Anti-Aging', 'Longevity'],
    features: [
      'Telomere length maintenance',
      'Improved sleep architecture',
      'Enhanced cellular regeneration',
      'Skin health & collagen support',
      'Immune system modulation',
      'Hormonal balance',
    ],
    peptides: [
      {
        name: 'Epithalon',
        description:
          'A tetrapeptide (Ala-Glu-Asp-Gly) that activates telomerase, extends telomere length, and regulates the pineal gland. The flagship longevity peptide.',
        dose: '5–10 mg/day (2-week cycle)',
      },
      {
        name: 'BPC-157',
        description:
          'Provides systemic healing support, protects against oxidative stress, and supports gut-brain axis health alongside Epithalon.',
        dose: '200–300 mcg/day',
      },
    ],
    howItWorks: [
      {
        title: 'Telomerase activation',
        body: 'Epithalon stimulates the production of telomerase — the enzyme that rebuilds the protective caps at the ends of chromosomes (telomeres) lost during cell division.',
      },
      {
        title: 'Pineal & hormonal regulation',
        body: 'Epithalon normalises melatonin production through the pineal gland, dramatically improving sleep quality and circadian rhythm.',
      },
      {
        title: 'Cellular repair synergy',
        body: 'BPC-157 addresses systemic oxidative damage while Epithalon works at the genetic level — together they target aging from two complementary angles.',
      },
    ],
    faqs: [
      {
        q: 'What evidence supports Epithalon\'s anti-aging effects?',
        a: 'Epithalon has decades of research behind it, primarily from the St. Petersburg Institute of Bioregulation. Studies show telomere extension, increased lifespan in animal models, and immune modulation.',
      },
      {
        q: 'How is LONGEVITY dosed differently from other protocols?',
        a: 'Epithalon is typically run in 2-week cycles (10 days on, 4 months off) rather than daily use. Your protocol schedule is included with your order.',
      },
      {
        q: 'Can I take LONGEVITY if I\'m already on RECOVER or ENERGY+?',
        a: 'Yes, all three protocols are compatible. Many users start with RECOVER or ENERGY+ and add LONGEVITY after 2–3 months.',
      },
      {
        q: 'How quickly will I notice anti-aging effects?',
        a: 'Sleep improvements are usually the first noticeable change (1–2 weeks). Skin and energy changes typically appear over 4–12 weeks.',
      },
    ],
    reviews: [
      {
        name: 'Sarah K.',
        initials: 'SK',
        location: 'New York, USA',
        rating: 5,
        content:
          'I\'m 52 and I sleep better, think clearer, and have more stamina than I did at 40. The LONGEVITY Protocol is genuinely life-changing.',
        goal: 'Anti-Aging',
      },
      {
        name: 'Robert H.',
        initials: 'RH',
        location: 'Arizona, USA',
        rating: 5,
        content:
          'Sleep quality changed within 10 days. I\'m dreaming vividly, waking refreshed, and my skin looks noticeably younger at 61.',
        goal: 'Longevity',
      },
      {
        name: 'Marianne C.',
        initials: 'MC',
        location: 'Washington, USA',
        rating: 5,
        content:
          'I\'ve tried many longevity supplements. Nothing has made a difference like Epithalon. My biological age test improved by 4 years in one cycle.',
        goal: 'Cellular Health',
      },
    ],
    isPopular: false,
  },

  // ─── Individual Peptides ─────────────────────────────────────────────────────
  {
    slug: 'igf-1-lr3',
    emoji: '💪',
    name: 'IGF-1 LR3',
    dose: '1mg',
    tagline: 'Amplify muscle growth at the cellular level.',
    shortDescription:
      'A long-acting analogue of Insulin-like Growth Factor 1 with a 13-amino-acid extension that extends its half-life to 20–30 hours. IGF-1 LR3 directly activates IGF-1 receptors in muscle tissue, promoting hyperplasia, enhanced protein synthesis, and accelerated fat oxidation without significantly elevating blood glucose.',
    price: 65,
    badge: 'Growth Factor',
    accent: 'amber',
    goals: ['Muscle & Recovery', 'Fat Loss'],
    features: [
      'Muscle cell hyperplasia',
      'Enhanced protein synthesis',
      'Accelerated fat oxidation',
      'Improved recovery speed',
      'Extended 20–30h half-life',
      'IGF-1 receptor activation',
    ],
  },
  {
    slug: 'cjc-1295',
    emoji: '⚡',
    name: 'CJC-1295',
    dose: '2mg',
    tagline: 'Sustained growth hormone release, around the clock.',
    shortDescription:
      'A modified GHRH analogue with a Drug Affinity Complex (DAC) that binds albumin in the bloodstream, extending its half-life to 6–8 days. CJC-1295 produces sustained, pulsatile GH release over 24–48 hours per dose — the foundation of any body composition or anti-aging peptide stack.',
    price: 60,
    badge: 'GH Secretagogue',
    accent: 'amber',
    goals: ['Fat Loss', 'Energy & Focus'],
    features: [
      'Prolonged GH elevation',
      'Enhanced fat metabolism',
      'Improved sleep quality',
      'Lean muscle support',
      '24–48h sustained action',
      'Pituitary health support',
    ],
  },
  {
    slug: 'ipamorelin',
    emoji: '🌙',
    name: 'Ipamorelin',
    dose: '2mg',
    tagline: 'The cleanest GH pulse. No cortisol. No hunger.',
    shortDescription:
      'The gold-standard selective GH secretagogue. Ipamorelin stimulates dose-dependent GH pulses without elevating cortisol, prolactin, or appetite hormones. Its exceptional selectivity makes it one of the safest and most versatile GH releasers for long-term use in both performance and wellness protocols.',
    price: 50,
    badge: 'GH Releaser',
    accent: 'amber',
    goals: ['Energy & Focus', 'Fat Loss'],
    features: [
      'Selective GH release',
      'No cortisol or prolactin spike',
      'Improved body composition',
      'Sleep & recovery support',
      'Compatible with CJC-1295',
      'Excellent long-term safety profile',
    ],
  },
  {
    slug: 'tesamorelin',
    emoji: '🔥',
    name: 'Tesamorelin',
    dose: '10mg',
    tagline: 'FDA-studied for targeted visceral fat reduction.',
    shortDescription:
      'An FDA-investigated GHRH analogue clinically validated for reducing visceral abdominal fat. Tesamorelin elevates IGF-1 levels, improves lipid profiles, and supports metabolic health. Its clinical evidence base is among the strongest of any GH-releasing peptide, particularly for abdominal fat reduction.',
    price: 65,
    badge: 'Visceral Fat Reducer',
    accent: 'amber',
    goals: ['Fat Loss'],
    features: [
      'Visceral abdominal fat reduction',
      'Elevated IGF-1 levels',
      'Improved lipid profile',
      'GHRH receptor activation',
      'Clinical research backing',
      'Metabolic health support',
    ],
  },
  {
    slug: 'ghrp-2-ghrp-6',
    emoji: '📈',
    name: 'GHRP-2 / GHRP-6',
    dose: '10mg',
    tagline: 'Powerful GH release at unbeatable value.',
    shortDescription:
      'Two of the original GH-releasing peptides offered together. GHRP-2 delivers a strong, clean GH pulse; GHRP-6 adds appetite stimulation — ideal during a growth phase. Both act as ghrelin receptor agonists and work synergistically with GHRH analogues like CJC-1295 for amplified GH output.',
    price: 30,
    badge: 'GH Releasing Peptides',
    accent: 'amber',
    goals: ['Muscle & Recovery', 'Fat Loss'],
    features: [
      'Potent GH pulse induction',
      'Appetite stimulation (GHRP-6)',
      'Synergistic with GHRH peptides',
      'Lean mass support',
      'Recovery enhancement',
      'Exceptional value per mg',
    ],
  },
  {
    slug: 'hexarelin',
    emoji: '💥',
    name: 'Hexarelin',
    dose: '10mg',
    tagline: 'Maximum GH stimulation with cardioprotective benefits.',
    shortDescription:
      'One of the most potent GH secretagogues available. Hexarelin produces the largest GH release of any peptide in its class and uniquely activates CD36 receptors in cardiac tissue — providing cardioprotective benefits alongside its powerful anabolic and recovery-enhancing effects.',
    price: 70,
    badge: 'Potent GH Secretagogue',
    accent: 'amber',
    goals: ['Muscle & Recovery', 'Fat Loss'],
    features: [
      'Maximum GH stimulation',
      'Cardioprotective CD36 activation',
      'Muscle and strength support',
      'Anti-inflammatory effects',
      'Ghrelin receptor agonist',
      'Research-grade potency',
    ],
  },
  {
    slug: 'follistatin-344',
    emoji: '🏋️',
    name: 'Follistatin 344',
    dose: '1mg',
    tagline: 'Unlock your genetic muscle ceiling.',
    shortDescription:
      'A naturally occurring protein that directly inhibits myostatin — the primary regulator that limits muscle growth. By blocking myostatin signalling, Follistatin 344 allows muscle fibres to develop beyond their genetic ceiling, enabling significantly accelerated hypertrophy, strength, and body recomposition.',
    price: 85,
    badge: 'Myostatin Inhibitor',
    accent: 'emerald',
    goals: ['Muscle & Recovery'],
    features: [
      'Myostatin pathway inhibition',
      'Accelerated muscle hypertrophy',
      'Increased strength output',
      'Enhanced recovery between sessions',
      'Supports recomposition goals',
      'Advanced research compound',
    ],
  },
  {
    slug: 'bpc-157',
    emoji: '🔋',
    name: 'BPC-157',
    dose: '20mg',
    tagline: "Nature's most researched healing peptide.",
    shortDescription:
      'Body Protection Compound-157 is a 15-amino-acid sequence derived from a protein found in gastric juice. It is one of the most extensively studied peptides in the world, consistently demonstrating regenerative effects on tendons, ligaments, muscle tissue, and gut integrity in peer-reviewed research.',
    price: 65,
    badge: 'Tissue Repair',
    accent: 'emerald',
    goals: ['Muscle & Recovery', 'Joint Health'],
    features: [
      'Accelerated tendon & ligament repair',
      'Reduced systemic inflammation',
      'Gut health & mucosal support',
      'Neuroprotective properties',
      'Growth factor upregulation',
      'Strong peer-reviewed evidence base',
    ],
  },
  {
    slug: 'tb-500',
    emoji: '🩹',
    name: 'TB-500',
    dose: '10mg',
    tagline: 'Systemic healing for chronic and acute injuries.',
    shortDescription:
      'Thymosin Beta-4 is a 43-amino-acid peptide naturally present in virtually all human cells. TB-500 drives angiogenesis, cell migration, and tissue remodelling at injury sites — making it the premier peptide for chronic injuries, post-surgical recovery, and athletes needing systemic anti-inflammatory support.',
    price: 85,
    badge: 'Thymosin Beta-4',
    accent: 'emerald',
    goals: ['Muscle & Recovery', 'Joint Health'],
    features: [
      'Systemic angiogenesis support',
      'Enhanced cell migration & repair',
      'Improved joint flexibility',
      'Chronic injury recovery',
      'Post-surgical healing acceleration',
      'Anti-inflammatory signalling',
    ],
  },
  {
    slug: 'ghk-cu',
    emoji: '✨',
    name: 'GHK-Cu',
    dose: '50mg',
    tagline: 'Regenerate skin and connective tissue from within.',
    shortDescription:
      'A naturally occurring copper-binding tripeptide with over 40 years of published research. GHK-Cu activates more than 4,000 human genes associated with wound healing, collagen synthesis, anti-inflammation, and hair follicle regeneration — widely regarded as the gold standard peptide for skin and systemic tissue health.',
    price: 45,
    badge: 'Copper Peptide',
    accent: 'violet',
    goals: ['Anti-Aging'],
    features: [
      'Collagen & elastin synthesis',
      'Accelerated skin regeneration',
      'Wound healing acceleration',
      'Hair follicle stimulation',
      'Anti-inflammatory gene expression',
      '4,000+ activated human genes',
    ],
  },
  {
    slug: 'aod-9604',
    emoji: '🎯',
    name: 'AOD-9604',
    dose: '5mg',
    tagline: 'HGH fragment engineered for targeted fat loss.',
    shortDescription:
      'A modified fragment of human growth hormone (amino acids 177–191) that targets adipose tissue directly without the metabolic side effects of full HGH. AOD-9604 stimulates lipolysis and inhibits lipogenesis with no impact on insulin sensitivity or IGF-1 levels — pure, targeted fat loss.',
    price: 35,
    badge: 'HGH Fat Fragment',
    accent: 'amber',
    goals: ['Fat Loss'],
    features: [
      'Selective lipolysis induction',
      'Lipogenesis inhibition',
      'No insulin resistance risk',
      'No IGF-1 elevation',
      'Safe for metabolic health',
      'FDA-investigated compound',
    ],
  },
  {
    slug: 'selank',
    emoji: '🧠',
    name: 'Selank',
    dose: '10mg',
    tagline: 'Calm focus without sedation or dependency.',
    shortDescription:
      'A synthetic analogue of the naturally occurring immunomodulatory peptide tuftsin. Selank modulates serotonin, dopamine, and enkephalin neurotransmission to produce calm, clear mental states without sedation or dependency risk — one of the most clinically validated anxiolytic nootropics available.',
    price: 60,
    badge: 'Anxiolytic Nootropic',
    accent: 'violet',
    goals: ['Cognitive', 'Energy & Focus'],
    features: [
      'Anxiety & stress reduction',
      'Sustained mental clarity',
      'Improved memory consolidation',
      'Immune system modulation',
      'No dependency or tolerance',
      'Clinical research in Russia & Europe',
    ],
  },
  {
    slug: '5-amino-1mq',
    emoji: '⚙️',
    name: '5-Amino-1MQ',
    dose: '10g',
    tagline: 'Reactivate dormant fat cells. Restore youthful metabolism.',
    shortDescription:
      'A small-molecule NNMT (Nicotinamide N-Methyltransferase) inhibitor that epigenetically reprograms fat tissue and elevates systemic NAD+ levels. 5-Amino-1MQ reduces individual fat cell volume, restores metabolic rate to younger levels, and activates mitochondrial biogenesis — targeting the root cause of metabolic slowdown.',
    price: 95,
    badge: 'NNMT Inhibitor',
    accent: 'amber',
    goals: ['Fat Loss', 'Energy & Focus'],
    features: [
      'NNMT enzyme inhibition',
      'Fat cell size reduction',
      'Metabolic rate elevation',
      'NAD+ pathway activation',
      'Mitochondrial biogenesis',
      'Epigenetic fat cell reprogramming',
    ],
  },
  {
    slug: 'tesofensine',
    emoji: '⚖️',
    name: 'Tesofensine',
    dose: '5mg',
    tagline: 'Clinical-grade appetite control and metabolic acceleration.',
    shortDescription:
      'Originally developed as a Parkinson\'s treatment, Tesofensine produces significant weight loss through triple monoamine reuptake inhibition — blocking serotonin, dopamine, and norepinephrine transporters simultaneously. Clinical trials demonstrated 10–14% body weight reduction over 6 months, among the highest figures reported for any investigated compound.',
    price: 155,
    badge: 'Premium Weight Loss',
    accent: 'amber',
    goals: ['Fat Loss'],
    features: [
      'Triple monoamine reuptake inhibition',
      'Powerful appetite suppression',
      'Enhanced thermogenesis',
      'Metabolic rate acceleration',
      'Up to 14% body weight reduction',
      'Dopamine & serotonin modulation',
    ],
    isPopular: true,
  },
  {
    slug: 'slu-pp-332',
    emoji: '🏃',
    name: 'SLU-PP-332',
    dose: '10mg',
    tagline: 'Mimic an hour of cardio at the molecular level.',
    shortDescription:
      'A synthetic agonist for ERR-α and ERR-γ nuclear receptors that replicates the transcriptional response to aerobic exercise without physical activity. SLU-PP-332 upregulates genes governing fat oxidation, mitochondrial biogenesis, and endurance metabolism — classified in research as a true exercise mimetic.',
    price: 65,
    badge: 'Exercise Mimetic',
    accent: 'amber',
    goals: ['Fat Loss', 'Energy & Focus'],
    features: [
      'ERR-α & ERR-γ receptor activation',
      'Fat oxidation gene upregulation',
      'Mitochondrial biogenesis',
      'Enhanced metabolic endurance',
      'Cardioprotective pathway activation',
      'Exercise-equivalent gene response',
    ],
  },
  {
    slug: 'semax',
    emoji: '🔬',
    name: 'Semax',
    dose: '30mg',
    tagline: 'Sharpen cognition. Accelerate neuroplasticity.',
    shortDescription:
      'A synthetic analogue of ACTH(4–7) with decades of clinical use in Russia and Eastern Europe. Semax elevates BDNF, enhances dopaminergic and serotonergic neurotransmission, and provides measurable neuroprotection — making it one of the most research-validated cognitive peptides and neuroprotective agents available.',
    price: 65,
    badge: 'Nootropic Peptide',
    accent: 'violet',
    goals: ['Cognitive', 'Energy & Focus'],
    features: [
      'BDNF elevation',
      'Enhanced focus & cognitive speed',
      'Improved memory & learning',
      'Neuroprotection under stress',
      'Stroke recovery research support',
      'Decades of clinical evidence',
    ],
  },
  {
    slug: 'dihexa',
    emoji: '🧩',
    name: 'Dihexa',
    dose: '5mg',
    tagline: 'The most potent neurogenic compound ever studied.',
    shortDescription:
      'A potent HGF/MET signalling amplifier that directly promotes synaptogenesis — the formation of new neural connections. Published research indicates Dihexa is approximately 7 orders of magnitude more potent than BDNF at promoting cognitive function, making it the strongest neurogenic compound currently studied.',
    price: 45,
    badge: 'Neurogenic Peptide',
    accent: 'violet',
    goals: ['Cognitive'],
    features: [
      'Synaptogenesis promotion',
      'Memory restoration & enhancement',
      'Cognitive decline reversal',
      'HGF/MET pathway activation',
      'Long-lasting neuroplasticity',
      'Alzheimer\'s research compound',
    ],
  },
  {
    slug: 'cerebrolysin',
    emoji: '💡',
    name: 'Cerebrolysin',
    tagline: 'Decades of research. Unmatched neuroprotection.',
    shortDescription:
      'A complex mixture of naturally occurring neuropeptides and free amino acids that mimics the action of endogenous neurotrophic factors — BDNF, NGF, and CNTF. Cerebrolysin has extensive clinical evidence spanning stroke recovery, Alzheimer\'s treatment, traumatic brain injury, and cognitive enhancement in healthy individuals.',
    price: 50,
    badge: 'Neuropeptide Complex',
    accent: 'violet',
    goals: ['Cognitive', 'Anti-Aging'],
    features: [
      'BDNF & NGF activity mimicry',
      'Neuroprotection against oxidative stress',
      'Cognitive enhancement & clarity',
      'Stroke & TBI recovery support',
      'Alzheimer\'s clinical research',
      'Approved in 50+ countries',
    ],
  },
  {
    slug: 'thymosin-alpha-1',
    emoji: '🛡️',
    name: 'Thymosin Alpha-1',
    dose: '5mg',
    tagline: 'Fortify your immune system at the cellular level.',
    shortDescription:
      'A naturally occurring immunomodulatory peptide produced by the thymus gland. Thymosin Alpha-1 activates T-cells, natural killer cells, and dendritic cells — amplifying the immune system\'s response to infection, chronic viral loads, and malignancy. It holds regulatory approval in multiple countries for hepatitis B/C and immunodeficiency conditions.',
    price: 50,
    badge: 'Immune Modulator',
    accent: 'emerald',
    goals: ['Anti-Aging', 'Immune Support'],
    features: [
      'T-cell and NK-cell activation',
      'Dendritic cell maturation',
      'Antiviral immune response',
      'Anti-inflammatory signalling',
      'Cancer adjunct therapy research',
      'Approved in 70+ countries',
    ],
  },
  {
    slug: 'pt-141',
    emoji: '💫',
    name: 'PT-141',
    dose: '10mg',
    tagline: 'Restore desire and performance naturally.',
    shortDescription:
      'Bremelanotide — the active metabolite of melanotan II — is the first peptide approved for hypoactive sexual desire disorder. PT-141 activates melanocortin MC3R and MC4R receptors in the central nervous system to increase sexual desire and arousal in both men and women, operating through a mechanism entirely independent of the cardiovascular system.',
    price: 35,
    badge: 'Melanocortin Peptide',
    accent: 'amber',
    goals: ['Sexual Health'],
    features: [
      'MC3R & MC4R receptor activation',
      'Increased libido (men & women)',
      'Central CNS mechanism',
      'No cardiovascular pathway',
      'FDA-approved bremelanotide analogue',
      'Rapid onset of action',
    ],
  },
  {
    slug: 'retatrutide',
    emoji: '💊',
    name: 'Retatrutide',
    dose: '10mg',
    tagline: 'Triple-receptor action for transformative weight loss.',
    shortDescription:
      'A next-generation triple GIP/GLP-1/Glucagon receptor co-agonist in Phase 3 clinical trials. Retatrutide has demonstrated greater weight loss than any previously studied compound, with participants losing up to 24% of body weight over 48 weeks — surpassing the outcomes of semaglutide and tirzepatide in head-to-head comparisons.',
    price: 120,
    badge: 'Triple Agonist',
    accent: 'amber',
    goals: ['Fat Loss'],
    features: [
      'GIP, GLP-1 & Glucagon triple agonism',
      'Up to 24% body weight reduction',
      'Appetite & satiety regulation',
      'Improved metabolic markers',
      'Phase 3 clinical trial data',
      'Next-generation obesity research',
    ],
    isPopular: true,
  },
  {
    slug: 'nad-plus',
    emoji: '🔆',
    name: 'NAD+',
    tagline: 'Restore cellular energy. Reverse biological aging.',
    shortDescription:
      'Nicotinamide adenine dinucleotide is the foundational coenzyme for cellular energy production, DNA repair, and sirtuin longevity pathway activation. NAD+ levels decline approximately 50% between ages 40 and 60. Restoring NAD+ directly repairs mitochondrial function, activates anti-aging sirtuins, and rebuilds the cellular energy infrastructure.',
    price: 95,
    badge: 'Cellular Energy',
    accent: 'violet',
    goals: ['Anti-Aging', 'Energy & Focus'],
    features: [
      'NAD+ coenzyme replenishment',
      'Mitochondrial function restoration',
      'DNA repair pathway activation',
      'Sirtuin longevity gene support',
      'Metabolic rate improvement',
      'Cognitive energy & focus support',
    ],
  },
  {
    slug: 'sermorelin',
    emoji: '🌅',
    name: 'Sermorelin',
    tagline: 'Restore your natural GH rhythm. Sleep deeper. Live better.',
    shortDescription:
      'The original gold-standard GHRH analogue, comprising the first 29 amino acids of endogenous growth hormone releasing hormone. Sermorelin stimulates the pituitary to release natural GH while preserving the body\'s feedback loop — improving sleep architecture, body composition, energy levels, and pituitary health over time.',
    price: 65,
    badge: 'GHRH Analogue',
    accent: 'amber',
    goals: ['Energy & Focus', 'Fat Loss'],
    features: [
      'Natural pituitary GH stimulation',
      'Preserved hormonal feedback loop',
      'Improved deep sleep architecture',
      'Enhanced fat metabolism',
      'Lean muscle maintenance',
      'Pituitary health restoration',
    ],
  },
  {
    slug: 'kvp',
    emoji: '🔑',
    name: 'KVP',
    tagline: 'Precision bioregulation for cellular and tissue health.',
    shortDescription:
      'A short bioregulatory peptide from the Khavinson series, developed through decades of longevity research at the St. Petersburg Institute of Bioregulation. KVP supports cellular homeostasis and tissue-specific gene expression, promoting healthy biological patterns associated with reduced aging and systemic tissue integrity.',
    price: 60,
    badge: 'Bioregulatory Peptide',
    accent: 'emerald',
    goals: ['Muscle & Recovery', 'Anti-Aging'],
    features: [
      'Cellular homeostasis support',
      'Tissue-specific bioregulation',
      'Anti-inflammatory gene expression',
      'Healthy aging pathways',
      'Khavinson peptide series',
      'Research-grade purity',
    ],
  },
  {
    slug: 'mots-c',
    emoji: '🧬',
    name: 'MOTS-c',
    tagline: 'Activate mitochondrial longevity pathways.',
    shortDescription:
      'A mitochondrial-derived peptide encoded within the 12S ribosomal RNA gene — making it one of the few known peptides of mitochondrial origin. MOTS-c activates the AMPK pathway, enhances insulin sensitivity, and mimics the metabolic effects of aerobic exercise. Research shows it extends healthy lifespan and maintains mitochondrial efficiency in aging tissue.',
    price: 70,
    badge: 'Mitochondrial Peptide',
    accent: 'violet',
    goals: ['Anti-Aging', 'Fat Loss'],
    features: [
      'AMPK pathway activation',
      'Insulin sensitivity improvement',
      'Exercise-response mimicry',
      'Mitochondrial efficiency support',
      'Metabolic regulation',
      'Longevity lifespan research',
    ],
  },
]

export function getProduct(slug: string): Product | undefined {
  return PRODUCTS.find(p => p.slug === slug)
}
