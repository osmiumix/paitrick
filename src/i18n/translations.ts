export const langs = ['de', 'en', 'th'] as const;
export type Lang = typeof langs[number];

export const translations = {
  de: {
    nav: {
      home: 'Start', story: 'Meine Geschichte', mission: 'Mission',
      blog: 'Blog', workshops: 'Workshops', partner: 'Partner', contact: 'Kontakt',
    },
    hero: {
      headline: 'AI gehört nicht nur den Privilegierten.',
      sub: 'Ich lebe in Thailand, nutze AI täglich — und zeige anderen wie.',
      cta: 'Meine Geschichte',
      cta2: 'Zur Mission',
    },
    features: [
      { icon: '🤖', title: 'AI für Einsteiger', desc: 'Einfache Erklärungen ohne Fachjargon. AI verstehen — für alle.' },
      { icon: '🌏', title: 'Workshops in Thailand', desc: 'Live-Workshops in Phuket & Bangkok. Praktisch, persönlich, wirkungsvoll.' },
      { icon: '❤️', title: 'Aus Überzeugung', desc: 'Kein Produkt. Keine Agenda. Nur die Überzeugung, dass AI Leben verändern kann.' },
    ],
    blog: { title: 'Neueste Beiträge', readMore: 'Weiterlesen →', all: 'Alle Beiträge' },
    story: {
      title: 'Meine Geschichte',
      sub: 'Von der Krise zur Überzeugung — wie AI mein Leben verändert hat.',
      sections: [
        { num: '01', title: 'Der Tiefpunkt', text: 'Leberzirrhose, ein Lifestyle, der mich fast getötet hätte. Ein Arzt gab mir keine Hoffnung. Ich war allein mit meiner Diagnose — und Google.' },
        { num: '02', title: 'Die Entdeckung', text: 'ChatGPT veränderte alles. Ich konnte Studien analysieren, meine Blutwerte verstehen, Fragen stellen, die kein Arzt Zeit hatte zu beantworten.' },
        { num: '03', title: 'Der Wandel', text: 'Innerhalb von Monaten verbesserten sich meine Werte dramatisch. AI wurde mein Research-Partner, mein Gesundheits-Coach, mein Kompass.' },
        { num: '04', title: 'Die Überzeugung', text: 'Wenn AI mein Leben retten konnte — dann kann es das auch für andere. Aber nur, wenn wir es allen zugänglich machen.' },
        { num: '05', title: 'Thailand', text: 'Ich lebe in Thailand, umgeben von Menschen, die AI nie nutzen werden, wenn niemand ihnen zeigt wie. Das will ich ändern.' },
      ],
    },
    mission: {
      title: 'Mission',
      sub: 'Warum ich das tue, was ich tue.',
      statement: 'AI gehört nicht den Tech-Konzernen. AI gehört den Menschen.',
      pillars: [
        { icon: '📚', title: 'Bildung', desc: 'Wissen, das wirklich hilft. Keine Buzzwords, keine leeren Versprechen.' },
        { icon: '🔓', title: 'Zugang', desc: 'AI-Tools für jeden — unabhängig von Einkommen, Herkunft oder Bildungsstand.' },
        { icon: '⚖️', title: 'Ehrlichkeit', desc: 'Ich zeige, was AI kann — und was nicht. Keine Hype-Maschine.' },
      ],
      not_title: 'Was PAItrick NICHT ist',
      not_list: ['Kein Kurs-Verkaufs-Funnel', 'Kein Crypto/NFT-Projekt', 'Keine politische Agenda', 'Kein Selbstoptimierungs-Guru'],
    },
    workshops_page: {
      title: 'Workshops',
      sub: 'Praktisches AI-Wissen für jeden.',
      desc: 'Meine Workshops sind für Menschen, die AI wirklich verstehen und nutzen wollen. Keine Präsentation — echte Praxis.',
      locations: [
        { city: 'Phuket', info: 'Monatliche Workshops im Patong-Gebiet.' },
        { city: 'Bangkok', info: 'Quartalsweise Intensiv-Workshops.' },
      ],
      form_title: 'Workshop anfragen',
      upcoming: 'Kommende Termine (in Kürze)',
    },
    partner: {
      title: 'Partner werden',
      sub: 'Gemeinsam AI-Bildung voranbringen.',
      who_title: 'Wer kann Partner werden?',
      who_list: ['Unternehmen, die Mitarbeiter weiterbilden wollen', 'NGOs mit Bildungsauftrag', 'Schulen und Universitäten', 'Andere Expats und AI-Enthusiasten'],
      offer_title: 'Was eine Partnerschaft bietet',
      offer_list: ['Co-branded Workshops', 'Content-Kollaboration', 'Netzwerk-Events', 'Gegenseitige Sichtbarkeit'],
    },
    contact: {
      title: 'Kontakt',
      sub: 'Schreib mir — ich antworte persönlich.',
      newsletter_title: 'Newsletter',
      newsletter_desc: 'AI-Updates, Workshop-Termine, ehrliche Einschätzungen. Kein Spam.',
      newsletter_btn: 'Eintragen',
      newsletter_placeholder: 'deine@email.com',
    },
    footer: {
      tagline: 'AI für alle — nicht nur für Privilegierte.',
      copy: '© 2025 PAItrick. Alle Rechte vorbehalten.',
    },
    form: {
      name: 'Dein Name', email: 'Deine E-Mail', org: 'Organisation (optional)',
      message: 'Deine Nachricht', send: 'Nachricht senden',
      thanks: 'Danke! Ich melde mich bald bei dir.',
    },
  },
  en: {
    nav: {
      home: 'Home', story: 'My Story', mission: 'Mission',
      blog: 'Blog', workshops: 'Workshops', partner: 'Partner', contact: 'Contact',
    },
    hero: {
      headline: "AI isn't a luxury. It's a tool for everyone.",
      sub: 'I live in Thailand, use AI daily — and show others how.',
      cta: 'My Story',
      cta2: 'The Mission',
    },
    features: [
      { icon: '🤖', title: 'AI for Beginners', desc: 'Simple explanations without jargon. Understanding AI — for everyone.' },
      { icon: '🌏', title: 'Workshops in Thailand', desc: 'Live workshops in Phuket & Bangkok. Practical, personal, impactful.' },
      { icon: '❤️', title: 'By Conviction', desc: "No product. No agenda. Just the belief that AI can change lives." },
    ],
    blog: { title: 'Latest Posts', readMore: 'Read More →', all: 'All Posts' },
    story: {
      title: 'My Story',
      sub: 'From crisis to conviction — how AI changed my life.',
      sections: [
        { num: '01', title: 'The Low Point', text: 'Liver cirrhosis, a lifestyle that nearly killed me. A doctor gave me no hope. I was alone with my diagnosis — and Google.' },
        { num: '02', title: 'The Discovery', text: 'ChatGPT changed everything. I could analyze studies, understand my blood values, ask questions no doctor had time to answer.' },
        { num: '03', title: 'The Transformation', text: 'Within months, my values improved dramatically. AI became my research partner, my health coach, my compass.' },
        { num: '04', title: 'The Conviction', text: "If AI could save my life — it can do the same for others. But only if we make it accessible to everyone." },
        { num: '05', title: 'Thailand', text: "I live in Thailand, surrounded by people who will never use AI if nobody shows them how. I want to change that." },
      ],
    },
    mission: {
      title: 'Mission',
      sub: 'Why I do what I do.',
      statement: 'AI does not belong to tech corporations. AI belongs to the people.',
      pillars: [
        { icon: '📚', title: 'Education', desc: 'Knowledge that actually helps. No buzzwords, no empty promises.' },
        { icon: '🔓', title: 'Access', desc: 'AI tools for everyone — regardless of income, origin, or education.' },
        { icon: '⚖️', title: 'Honesty', desc: "I show what AI can do — and what it can't. No hype machine." },
      ],
      not_title: 'What PAItrick is NOT',
      not_list: ['No course-selling funnel', 'No crypto/NFT project', 'No political agenda', 'No self-optimization guru'],
    },
    workshops_page: {
      title: 'Workshops',
      sub: 'Practical AI knowledge for everyone.',
      desc: 'My workshops are for people who truly want to understand and use AI. No presentation — real practice.',
      locations: [
        { city: 'Phuket', info: 'Monthly workshops in the Patong area.' },
        { city: 'Bangkok', info: 'Quarterly intensive workshops.' },
      ],
      form_title: 'Request a Workshop',
      upcoming: 'Upcoming Dates (coming soon)',
    },
    partner: {
      title: 'Become a Partner',
      sub: 'Advancing AI education together.',
      who_title: 'Who can be a partner?',
      who_list: ['Companies wanting to train employees', 'NGOs with educational mandates', 'Schools and universities', 'Other expats and AI enthusiasts'],
      offer_title: 'What partnership offers',
      offer_list: ['Co-branded workshops', 'Content collaboration', 'Networking events', 'Mutual visibility'],
    },
    contact: {
      title: 'Contact',
      sub: 'Write to me — I reply personally.',
      newsletter_title: 'Newsletter',
      newsletter_desc: 'AI updates, workshop dates, honest assessments. No spam.',
      newsletter_btn: 'Subscribe',
      newsletter_placeholder: 'your@email.com',
    },
    footer: {
      tagline: 'AI for everyone — not just the privileged.',
      copy: '© 2025 PAItrick. All rights reserved.',
    },
    form: {
      name: 'Your Name', email: 'Your Email', org: 'Organization (optional)',
      message: 'Your Message', send: 'Send Message',
      thanks: 'Thanks! I will be in touch soon.',
    },
  },
  th: {
    nav: {
      home: 'หน้าแรก', story: 'เรื่องของฉัน', mission: 'พันธกิจ',
      blog: 'บล็อก', workshops: 'เวิร์คช็อป', partner: 'พาร์ทเนอร์', contact: 'ติดต่อ',
    },
    hero: {
      headline: 'AI ไม่ใช่แค่สำหรับคนรวย',
      sub: 'ฉันอาศัยอยู่ในไทย ใช้ AI ทุกวัน',
      cta: 'เรื่องของฉัน',
      cta2: 'ดูพันธกิจ',
    },
    features: [
      { icon: '🤖', title: 'AI สำหรับผู้เริ่มต้น', desc: 'คำอธิบายง่ายๆ' },
      { icon: '🌏', title: 'เวิร์คช็อปในไทย', desc: 'ภูเก็ต & กรุงเทพฟ' },
      { icon: '❤️', title: 'ด้วยความเชื่อมั่น', desc: 'ไม่มีสินค้า ไม่มีวาระ' },
    ],
    blog: { title: 'โพสต์ล่าสุด', readMore: 'อ่านต่อ →', all: 'ทั้งหมด' },
    story: {
      title: 'เรื่องของฉัน',
      sub: 'จากวิกฤติสู่ความเชื่อ',
      sections: [
        { num: '01', title: 'จุดต่ำสุด', text: 'ตับแข็ง ชีวิตที่เกือปิดฉัน' },
        { num: '02', title: 'การค้นพบ', text: 'ChatGPT เปลี่ยนทุกอย่าง' },
        { num: '03', title: 'การเปลี่ยนแปลง', text: 'AI กลายเป็นเพื่อนคู่วิจัย' },
        { num: '04', title: 'ความเชื่อมั่น', text: 'ถ้า AI ช่วยฉันได้ มันช่วยคนอื่นได้' },
        { num: '05', title: 'ประเทศไทย', text: 'ฉันอยู่ในไทย และต้องการเปลี่ยนสิ่งนี้' },
      ],
    },
    mission: {
      title: 'พันธกิจ',
      sub: 'ทำไมฉันจึงทำ',
      statement: 'AI ไม่ใช่ของบริษัทเทค AI เป็นของทุกคน',
      pillars: [
        { icon: '📚', title: 'การศึกษา', desc: 'ความรู้ที่ช่วยได้จริง' },
        { icon: '🔓', title: 'การเข้าถึง', desc: 'AI สำหรับทุกคน' },
        { icon: '⚖️', title: 'ความซื่อสัตย์', desc: 'ฉันแสดงสิ่งที่ AI ทำได้และทำไม่ได้' },
      ],
      not_title: 'สิ่งที่ PAItrick ไม่ใช่',
      not_list: ['ไม่ใช่การขายคอร์ส', 'ไม่ใช่ crypto/NFT', 'ไม่มีวาระทางการเมือง', 'ไม่ใช่ครูผู้เชี่ยวชาญ'],
    },
    workshops_page: {
      title: 'เวิร์คช็อป',
      sub: 'ความรู้ AI สำหรับทุกคน',
      desc: 'เวิร์คช็อปสำหรับทุกคน',
      locations: [
        { city: 'ภูเก็ต', info: 'รายเดือน' },
        { city: 'กรุงเทพฟ', info: 'รายไตรมาส' },
      ],
      form_title: 'เซ็นคำขอ',
      upcoming: 'วันที่ที่กำลังจะมาถึง',
    },
    partner: {
      title: 'เป็นพาร์ทเนอร์',
      sub: 'พัฒนาการศึกษา AI ร่วมกัน',
      who_title: 'ใครเป็นพาร์ทเนอร์ได้',
      who_list: ['บริษัท', 'NGO', 'โรงเรียน', 'แฟน AI'],
      offer_title: 'สิ่งที่ได้รับ',
      offer_list: ['เวิร์คช็อปร่วม', 'คอนเทนต์', 'เน็ตเวิร์ค', 'สร้างการมองเห็น'],
    },
    contact: {
      title: 'ติดต่อ',
      sub: 'เขียนหาฉัน — ฉันตอบเอง',
      newsletter_title: 'นิวส์เล็ตเตอร์',
      newsletter_desc: 'อัปเดต AI ไม่มีสแปม',
      newsletter_btn: 'สมัคร',
      newsletter_placeholder: 'อีเมล์ของคุณ',
    },
    footer: {
      tagline: 'AI สำหรับทุกคน',
      copy: '© 2025 PAItrick',
    },
    form: {
      name: 'ชื่อ', email: 'อีเมล์', org: 'องค์กร',
      message: 'ข้อความ', send: 'ส่ง',
      thanks: 'ขอบคุณ!',
    },
  },
} as const;

export function t(lang: Lang) {
  return translations[lang];
}

export function base(lang: Lang): string {
  return lang === 'de' ? '' : `/${lang}`;
}
