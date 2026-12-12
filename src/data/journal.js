export const JOURNAL_ARTICLES = [
  {
    slug: 'quiet-valley-of-kainchi-simplicity-in-kumaon',
    category: 'Kainchi Dham & Heritage',
    title: 'The Quiet Valley of Kainchi: Simplicity in the Kumaon Hills',
    excerpt:
      'Nestled beside the Kshipra stream among deodar and pine ridges, the Kumaon hills have long reminded travellers that reverence requires no grandeur.',
    readTime: '4 min read',
    publishedLabel: 'Heritage Essay',
    image: '/images/hero-himalaya.jpg',
    paragraphs: [
      'High above the plains of northern India, where the road winds out of Kathgodam through fragrant chir pine and oak slopes, the pace of the world slows almost imperceptibly. In the Kshipra river valley of Nainital district, the landscape itself teaches restraint: cold clear water over river stones, crisp dawn air, and steep green hills holding quiet stillness.',
      'Kainchi Dham—established in the 1960s around a consecrated Hanuman shrine associated with Shri Neem Karoli Baba—became a beloved spiritual waypoint not because of ornate architecture or spectacle, but because of its utter simplicity. Visitors across decades have remarked on how quickly outward urgency dissolves once one steps into the mountain morning.',
      'For modern seekers living amidst constant digital noise, carrying that spirit home rarely requires grand gestures. Often it begins with small, honest anchors: a few minutes of unhurried silence at sunrise, a breathable cotton garment kept specifically for prayer, a warm woollen wrap on a cold morning, and a willingness to treat ordinary moments with care.',
    ],
    pullQuote:
      'Simplicity is not the absence of beauty—it is the quiet removal of everything that distracts from presence.',
  },
  {
    slug: 'love-everyone-serve-everyone-neem-karoli-baba-ethos',
    category: 'Neem Karoli Baba',
    title: 'Love Everyone, Serve Everyone: Remembering an Ethos of Humility',
    excerpt:
      'A respectful reflection on the timeless devotional values of compassion, hospitality, and unadorned living remembered by devotees of Maharaj Ji.',
    readTime: '5 min read',
    publishedLabel: 'Spiritual Heritage',
    image: '/images/col-blankets.jpg',
    paragraphs: [
      'Across Indian devotional history, the saints who leave the deepest imprint are often those who possessed the least. Wrapped in an ordinary woollen blanket and speaking in simple, disarming language, Neem Karoli Baba—fondly called Maharaj Ji by devotees—pointed people away from philosophical complexity and back toward the heart of bhakti: love everyone, serve everyone, remember God, and tell the truth.',
      'Stories remembered by Indian families and international seekers alike emphasize ordinary acts of kindness—feeding visitors without distinction, comforting those in quiet grief, and reminding everyone that spiritual practice lives inside how we treat the person standing right in front of us.',
      'As an independent commercial brand, we never claim affiliation with the ashram or spiritual endorsement. Rather, we draw quiet aesthetic inspiration from that ethos of humility: favoring honest natural materials—khadi cotton, Himalayan wool, seasoned wood, solid brass—over artificial ornament.',
    ],
    pullQuote:
      'Devotion is not reserved for distant pilgrimages; it is practised in the gentleness we bring to ordinary days.',
  },
  {
    slug: 'rhythm-of-japa-tulsi-and-rudraksha-traditions',
    category: 'Devotional Traditions',
    title: 'The Rhythm of Japa: Tulsi, Rudraksha & Mindful Prayer',
    excerpt:
      'Why generations across India have turned to 108-bead natural wooden malas to steady breath, attention, and daily remembrance.',
    readTime: '4 min read',
    publishedLabel: 'Craft & Practice',
    image: '/images/col-mala.jpg',
    paragraphs: [
      'Long before modern mindfulness apps, Indian devotional traditions understood that the wandering mind responds to gentle physical rhythm. Moving one bead at a time through a 108-bead japa mala engages touch, breath, and inner repetition simultaneously, turning silent prayer into a tangible anchor.',
      'Traditionally, Tulsi wood malas are cherished within Vaishnava and Rama-Hanuman bhakti traditions for their lightness and association with purity, while five-mukhi Rudraksha beads from the Himalayan foothills are revered across Shaiva and contemplative lineages for their grounding texture.',
      'When caring for a natural wooden or seed mala, simplicity matters: store it inside a breathable unbleached cotton gomukhi pouch, keep it away from synthetic fragrances, and treat it as a personal companion rather than a fleeting fashion accessory.',
    ],
    pullQuote:
      'One bead, one breath, one quiet remembrance—repeated steadily until the mind grows still.',
  },
  {
    slug: 'strength-in-humility-hanuman-devotion',
    category: 'Hanuman Devotion',
    title: 'Strength in Humility: The Enduring Spirit of Hanuman Bhakti',
    excerpt:
      'Why Lord Hanuman remains one of India’s most deeply loved emblems of courage, selfless service, and steady inner devotion.',
    readTime: '4 min read',
    publishedLabel: 'Indian Devotion',
    image: '/images/col-hanuman.jpg',
    paragraphs: [
      'In the vast tapestry of Indian spiritual literature, few figures unite immense strength with complete egolessness as gracefully as Lord Hanuman. In the Ramayana and in Goswami Tulsidas’s beloved Hanuman Chalisa, Hanuman’s power never seeks praise for itself—it exists purely in joyful, fearless service (seva).',
      'Reciting the forty verses of the Hanuman Chalisa at dawn or dusk has brought steadiness to millions of households across generations, offering comfort during uncertainty and humility during success. Whether kept as a quiet pocket edition on a desk or remembered beside a morning brass diya, Hanuman devotion speaks directly to everyday courage.',
      'In crafting brass devotional pieces and cloth-bound editions of the Chalisa, our goal is understated dignity—honoring a living tradition with clean proportions, durable materials, and zero loud commercial clutter.',
    ],
    pullQuote:
      'True strength in the Indian devotional tradition is always measured by humility and selfless service.',
  },
];

export function getArticleBySlug(slug) {
  return JOURNAL_ARTICLES.find((a) => a.slug === slug) || null;
}
