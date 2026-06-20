import { Service, PortfolioItem, VideoItem, ProgramTemplate } from './types';

// ─── Lagna Patrika Video ─────────────────────────────────────────────────────
// @ts-ignore
import lpv1 from './assets/images/lagna_patrika_video/lagna_patrika_video_1.jpeg';
// @ts-ignore
import lpv2 from './assets/images/lagna_patrika_video/lagna_patrika_video_2.jpeg';
// @ts-ignore
import lpv3 from './assets/images/lagna_patrika_video/lagna_patrika_video_3.jpeg';
// @ts-ignore
import lpv4 from './assets/images/lagna_patrika_video/lagna_patrika_video_4.jpeg';
// @ts-ignore
import lpv5 from './assets/images/lagna_patrika_video/lagna_patrika_video_5.jpeg';
// @ts-ignore
import lpv6 from './assets/images/lagna_patrika_video/lagna_patrika_video_6.jpeg';
// @ts-ignore
import lpv7 from './assets/images/lagna_patrika_video/lagna_patrika_video_7.jpeg';
// @ts-ignore
import lpv8 from './assets/images/lagna_patrika_video/lagna_patrika_video_8.jpeg';

// ─── Wedding ─────────────────────────────────────────────────────────────────
// @ts-ignore
import wed1 from './assets/images/wedding/wedding_1.jpeg';
// @ts-ignore
import wed2 from './assets/images/wedding/wedding_2.jpeg';
// @ts-ignore
import wed3 from './assets/images/wedding/wedding_3.jpeg';
// @ts-ignore
import wed4 from './assets/images/wedding/wedding_4.jpeg';
// @ts-ignore
import wed5 from './assets/images/wedding/wedding_5.jpeg';

// ─── Birthday ────────────────────────────────────────────────────────────────
// @ts-ignore
import bday1 from './assets/images/birthday/birthday_1.jpeg';
// @ts-ignore
import bday2 from './assets/images/birthday/birthday_2.jpeg';
// @ts-ignore
import bday3 from './assets/images/birthday/birthday_3.jpeg';
// @ts-ignore
import bday4 from './assets/images/birthday/birthday_4.jpeg';
// @ts-ignore
import bday5 from './assets/images/birthday/birthday_5.jpeg';
// @ts-ignore
import bday6 from './assets/images/birthday/birthday_6.jpeg';
// @ts-ignore
import bday7 from './assets/images/birthday/birthday_7.jpeg';
// @ts-ignore
import bday8 from './assets/images/birthday/birthday_8.jpeg';
// @ts-ignore
import bday9 from './assets/images/birthday/birthday_9.jpeg';
// @ts-ignore
import bday10 from './assets/images/birthday/birthday_10.jpeg';
// @ts-ignore
import bday11 from './assets/images/birthday/birthday_11.jpeg';
// @ts-ignore
import bday12 from './assets/images/birthday/birthday_12.jpeg';
// @ts-ignore
import bday13 from './assets/images/birthday/birthday_13.jpeg';

// ─── Bhavpurn Shraddhanjali ──────────────────────────────────────────────────
// @ts-ignore
import shrad1 from './assets/images/bhavpurn_shraddhanjali/bhavpurn_shraddhanjali_1.jpeg';
// @ts-ignore
import shrad2 from './assets/images/bhavpurn_shraddhanjali/bhavpurn_shraddhanjali_2.jpeg';

// ─── Dohale Jevan ────────────────────────────────────────────────────────────
// @ts-ignore
import doj1 from './assets/images/dohale_jevan/dohale_jevan_1.jpeg';
// @ts-ignore
import doj2 from './assets/images/dohale_jevan/dohale_jevan_2.jpeg';

// ─── Engagement ──────────────────────────────────────────────────────────────
// @ts-ignore
import eng1 from './assets/images/engagement/engagement_1.jpeg';
// @ts-ignore
import eng2 from './assets/images/engagement/engagement_2.jpeg';
// @ts-ignore
import eng3 from './assets/images/engagement/engagement_3.jpeg';

// ─── Flex Printing ───────────────────────────────────────────────────────────
// @ts-ignore
import flex1 from './assets/images/flex_printing/flex_printing_1.jpeg';
// @ts-ignore
import flex2 from './assets/images/flex_printing/flex_printing_2.jpeg';
// @ts-ignore
import flex3 from './assets/images/flex_printing/flex_printing_3.jpeg';
// @ts-ignore
import flex4 from './assets/images/flex_printing/flex_printing_4.jpeg';
// @ts-ignore
import flex5 from './assets/images/flex_printing/flex_printing_5.jpeg';
// @ts-ignore
import flex6 from './assets/images/flex_printing/flex_printing_6.jpeg';
// @ts-ignore
import flex7 from './assets/images/flex_printing/flex_printing_7.jpeg';

// ─── Housewarming ────────────────────────────────────────────────────────────
// @ts-ignore
import hw1 from './assets/images/housewarming/housewarming_1.jpeg';
// @ts-ignore
import hw2 from './assets/images/housewarming/housewarming_2.jpeg';

// ─── Letter Head ─────────────────────────────────────────────────────────────
// @ts-ignore
import lh1 from './assets/images/letter_head/letter_head_1.jpeg';
// @ts-ignore
import lh2 from './assets/images/letter_head/letter_head_2.jpeg';
// @ts-ignore
import lh3 from './assets/images/letter_head/letter_head_3.jpeg';

// ─── Logo & Shop Board ───────────────────────────────────────────────────────
// @ts-ignore
import logo1 from './assets/images/logo_shop_board/logo_shop_board_1.jpeg';
// @ts-ignore
import logo2 from './assets/images/logo_shop_board/logo_shop_board_2.jpeg';
// @ts-ignore
import logo3 from './assets/images/logo_shop_board/logo_shop_board_3.jpeg';
// @ts-ignore
import logo4 from './assets/images/logo_shop_board/logo_shop_board_4.jpeg';

// ─── Mundan ──────────────────────────────────────────────────────────────────
// @ts-ignore
import mundan1 from './assets/images/mundan/mundan_1.jpeg';

// ─── Muslim Wedding ──────────────────────────────────────────────────────────
// @ts-ignore
import mwed1 from './assets/images/muslim_wedding/muslim_wedding_1.jpeg';

// ─── Naming Ceremony ─────────────────────────────────────────────────────────
// @ts-ignore
import nc1 from './assets/images/naming_ceremony/naming_ceremony_1.jpeg';
// @ts-ignore
import nc2 from './assets/images/naming_ceremony/naming_ceremony_2.jpeg';

// ─── Pamphlet Design ─────────────────────────────────────────────────────────
// @ts-ignore
import pam1 from './assets/images/pamphlet_design/pamphlet_design_1.jpeg';
// @ts-ignore
import pam2 from './assets/images/pamphlet_design/pamphlet_design_2.jpeg';
// @ts-ignore
import pam3 from './assets/images/pamphlet_design/pamphlet_design_3.jpeg';
// @ts-ignore
import pam4 from './assets/images/pamphlet_design/pamphlet_design_4.jpeg';
// @ts-ignore
import pam5 from './assets/images/pamphlet_design/pamphlet_design_5.jpeg';

// ─── Product Box Design ──────────────────────────────────────────────────────
// @ts-ignore
import pbox1 from './assets/images/product_box_design/product_box_design_1.jpeg';

// ─── Suvichar / Jayanti / Punyatithi ─────────────────────────────────────────
// @ts-ignore
import suj1 from './assets/images/suvichar_jayanti_punyatithi/suvichar_jayanti_punyatithi_1.jpeg';
// @ts-ignore
import suj2 from './assets/images/suvichar_jayanti_punyatithi/suvichar_jayanti_punyatithi_2.jpeg';
// @ts-ignore
import suj3 from './assets/images/suvichar_jayanti_punyatithi/suvichar_jayanti_punyatithi_3.jpeg';

// ─── Visiting Card ───────────────────────────────────────────────────────────
// @ts-ignore
import vc1 from './assets/images/visiting_card/visiting_card_1.jpeg';
// @ts-ignore
import vc2 from './assets/images/visiting_card/visiting_card_2.jpeg';
// @ts-ignore
import vc3 from './assets/images/visiting_card/visiting_card_3.jpeg';
// @ts-ignore
import vc4 from './assets/images/visiting_card/visiting_card_4.jpeg';
// @ts-ignore
import vc5 from './assets/images/visiting_card/visiting_card_5.jpeg';

// ─── Bill Book ───────────────────────────────────────────────────────────────
// @ts-ignore
import bb1 from './assets/images/bill_book/bill_book_1.jpeg';
// @ts-ignore
import bb2 from './assets/images/bill_book/bill_book_2.jpeg';
// @ts-ignore
import bb3 from './assets/images/bill_book/bill_book_3.jpeg';
// @ts-ignore
import bb4 from './assets/images/bill_book/bill_book_4.jpeg';

// ─── Social Media ────────────────────────────────────────────────────────────
// @ts-ignore
import sm1 from './assets/images/social_media/social_media_1.jpeg';
// @ts-ignore
import sm2 from './assets/images/social_media/social_media_2.jpeg';
// @ts-ignore
import sm3 from './assets/images/social_media/social_media_3.jpeg';
// @ts-ignore
import sm4 from './assets/images/social_media/social_media_4.jpeg';
// @ts-ignore
import sm5 from './assets/images/social_media/social_media_5.jpeg';

// ─────────────────────────────────────────────────────────────────────────────

export const SERVICES_DATA: Service[] = [
  {
    id: 'logo-board',
    title: 'Logo & Shop Board Design',
    description: 'Bespoke corporate identity design and high-visibility shop front boards that command absolute attention.',
    iconName: 'PenTool',
    badge: 'Premium Identity',
    details: [
      '3D Acrylic Letter Boards',
      'LED Glow Signs & Light Boxes',
      'Vector Logo Concept Design',
      'Complete Brand Book Guidelines'
    ]
  },
  {
    id: 'wedding-cards',
    title: 'Wedding Cards',
    description: 'Luxury, customized wedding stationary combining gold foil stamps, premium textures, and royal designs.',
    iconName: 'Sparkles',
    badge: 'Signature Royal',
    details: [
      'Hot Foil Gold Stamping',
      'Laser-cut Velvet & Acrylic Invitations',
      'E-Wedding Video Invitations',
      'Custom Monograms & Wax Seals'
    ]
  },
  {
    id: 'pamphlet',
    title: 'Pamphlet Design',
    description: 'Persuasive, highly engaging promotional flyers, tri-folds, and leaflets designed for maximum response.',
    iconName: 'FileText',
    badge: 'Marketing',
    details: [
      'Single & Multi-fold Formats',
      'Gloss or Matte Finishing',
      'Custom Illustration Integration',
      'Bulk Premium Offset Printing'
    ]
  },
  {
    id: 'visiting-cards',
    title: 'Visiting Cards',
    description: 'High-end business cards in matte luxury laminates, spot UV, rounded corners, or textured premium cotton paper.',
    iconName: 'Contact2',
    badge: 'Executive',
    details: [
      'Luxury Velvet / Silk Matte Coating',
      'Heavy 400GSM+ Premium Stock',
      'Spot UV Gloss Embossing',
      'Sleek Metal or Transparent PVC'
    ]
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    description: 'Immersive cinematic editing, promotional ad reels, wedding highlights, and dynamic visual graphics.',
    iconName: 'Video',
    badge: 'High Impact',
    details: [
      'Social Media Instagram Reels',
      'Corporate Promotional Documentaries',
      'Motion Graphics & VFX Compositing',
      'Color Grading & Professional Sound Mix'
    ]
  },
  {
    id: 'bill-book',
    title: 'Bill Book Design',
    description: 'Highly professional, custom-branded carbonless invoice-books, billing forms, and modern receipts.',
    iconName: 'Receipt',
    badge: 'Administrative',
    details: [
      'NCR Carbonless Duplicate/Triplicate',
      'Sequential Numbering & Perforation',
      'Custom Corporate Layouts',
      'Durable Hard-bound Covers'
    ]
  },
  {
    id: 'flex-printing',
    title: 'Flex Printing',
    description: 'Extra-large format high-definition banner flex, vinyl printing, backdrop frames, and outdoor billboards.',
    iconName: 'Layers',
    badge: 'Large Scale',
    details: [
      'Heavy Duty Star Flex Banners',
      'Custom Self-Adhesive Vinyl Prints',
      'Roll-Up Standees & Banners',
      'Weatherproof Protective Lamination'
    ]
  },
  {
    id: 'festival-event',
    title: 'Festival & Event Designs',
    description: 'Stunning seasonal flyers, social post kits, banner templates, and premium corporate greeting assets.',
    iconName: 'Calendar',
    badge: 'Seasonal Boost',
    details: [
      'Social Media Festival Templates',
      'Event Backdrops & Photobooth Panels',
      'Digital Greeting Card Kits',
      'Corporate Gift Box Packaging'
    ]
  },
  {
    id: 'quotes-tribute',
    title: 'Quotes / Jayanti / Tribute Designs',
    description: 'Classy, highly respectful tribute banners, national festival designs, quotes, and spiritual event graphics.',
    iconName: 'Heart',
    badge: 'Expressive',
    details: [
      'High-Resolution Tribute Banners',
      'Elegant Brush Calligraphy Layouts',
      'Spiritual Devotional Wallpapers',
      'Jayanti Event Publicity Materials'
    ]
  },
  {
    id: 'product-box',
    title: 'Product Box Design',
    description: 'Luxury outer carton packing, dynamic labels, product boxes, bags, and high-impact structural designs.',
    iconName: 'Box',
    badge: '3D Mockup Included',
    details: [
      'Custom Die-Cut Structural Design',
      'Glossy Spot UV Highlight Finishing',
      'Food-Safe & Rigid Eco-Carton',
      'Eco-friendly Kraft Paper Branding'
    ]
  }
];

export const PORTFOLIO_DATA: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Logo & Shop Board Design',
    category: 'branding',
    imageUrl: logo1,
    description: 'Modern, high-contrast brand book, vector logos, and design system crafted for a premier design studio.',
    client: 'Local Business',
    tags: ['Logo Design', 'Shop Board', 'Branding']
  },
  {
    id: 'p2',
    title: 'Royal Wedding Invitation',
    category: 'print',
    imageUrl: wed1,
    description: 'Bespoke high-end wedding card with custom design and premium finishing.',
    client: 'Wedding Client',
    tags: ['Wedding Card', 'Invitation', 'Custom Design']
  },
  {
    id: 'p3',
    title: 'Premium Visiting Cards',
    category: 'print',
    imageUrl: vc1,
    description: 'Minimalistic business cards using premium stock with luxury finishing.',
    client: 'Business Client',
    tags: ['Visiting Card', 'Business Card', 'Matte Finish']
  },
  {
    id: 'p4',
    title: 'Flex Banner Printing',
    category: 'print',
    imageUrl: flex1,
    description: 'Large format high-definition flex banner with rich colors.',
    client: 'Event Client',
    tags: ['Flex Print', 'Banner', 'Outdoor']
  },
  {
    id: 'p5',
    title: 'Product Box Design',
    category: 'design',
    imageUrl: pbox1,
    description: 'Sophisticated product packaging with holographic elements.',
    client: 'Product Brand',
    tags: ['Product Box', 'Packaging', 'Label Art']
  },
  {
    id: 'p6',
    title: 'Birthday Celebration Banner',
    category: 'design',
    imageUrl: bday1,
    description: 'Vibrant birthday celebration design with premium finishing.',
    client: 'Event Client',
    tags: ['Birthday', 'Celebration', 'Banner']
  }
];

export const VIDEO_SHOWCASE_DATA: VideoItem[] = [
  {
    id: 'v1',
    title: 'High-End Print & Embossing Process',
    description: 'Step inside our premium offset and gold-foil hot stamping workshop where designs are brought to physical form.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-mechanical-gears-of-a-printing-press-machine-42407-large.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    duration: '0:35'
  },
  {
    id: 'v2',
    title: 'Cinematic Promotional Reel Editing',
    description: 'Witness the fast-paced compilation of custom transitions and audio-triggered typography animation.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-man-editing-video-on-computer-41484-large.mp4',
    thumbnailUrl: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
    duration: '0:42'
  }
];

export const PROGRAM_CATEGORIES = [
  "Wedding",
  "Birthday",
  "lagna patrika video",
  "साखरपुडा पत्रिका",
  "डोहाळे जेवण",
  "भावपूर्ण श्रद्धांजली",
  "Muslim Wedding",
  "Engagement",
  "naming ceremony",
  "Baby Shower",
  "Mundan",
  "Housewarming",
  "लोगो, शॉप बोर्ड",
  "पॅम्पलेट डिझाईन",
  "व्हिजिटिंग कार्ड",
  "बिल बुक",
  "फ्लेक्स प्रिंटिंग",
  "सुविचार, जयंती, पुण्यतिथी",
  "प्रॉडक्ट बॉक्स डिझाईन",
  "letter head",
  "Social Media Design"
];

export const PROGRAM_TEMPLATES_DATA: ProgramTemplate[] = [

  // ── lagna patrika video ────────────────────────────────────────────────────
  { id: 't-lpv-1', code: 'CODE V101', title: 'शाही लग्न निमंत्रण व्हिडिओ', program: 'lagna patrika video', imageUrl: lpv1, originalPrice: 499, discountPrice: 299 },
  { id: 't-lpv-2', code: 'CODE V102', title: 'संगीत आणि हळदी निमंत्रण रील', program: 'lagna patrika video', imageUrl: lpv2, originalPrice: 399, discountPrice: 199 },
  { id: 't-lpv-3', code: 'CODE V103', title: 'साखरपुडा डिजिटल आमंत्रण', program: 'lagna patrika video', imageUrl: lpv3, originalPrice: 299, discountPrice: 149 },
  { id: 't-lpv-4', code: 'CODE V104', title: 'रॉयल वेडिंग व्हिडिओ इन्व्हिटेशन', program: 'lagna patrika video', imageUrl: lpv4, originalPrice: 599, discountPrice: 349 },
  { id: 't-lpv-5', code: 'CODE V105', title: 'सिनेमॅटिक लग्न निमंत्रण', program: 'lagna patrika video', imageUrl: lpv5, originalPrice: 699, discountPrice: 399 },
  { id: 't-lpv-6', code: 'CODE V106', title: 'ट्रेडिशनल मराठी वेडिंग रील', program: 'lagna patrika video', imageUrl: lpv6, originalPrice: 449, discountPrice: 249 },
  { id: 't-lpv-7', code: 'CODE V107', title: 'फ्लोरल थीम लग्न व्हिडिओ', program: 'lagna patrika video', imageUrl: lpv7, originalPrice: 399, discountPrice: 199 },
  { id: 't-lpv-8', code: 'CODE V108', title: 'गोल्डन एलिगन्स वेडिंग कार्ड व्हिडिओ', program: 'lagna patrika video', imageUrl: lpv8, originalPrice: 549, discountPrice: 299 },

  // ── Wedding ────────────────────────────────────────────────────────────────
  { id: 't-wed-1', code: 'CODE M80', title: 'Classic Marigold Wedding Invite', program: 'Wedding', imageUrl: wed1, originalPrice: 300, discountPrice: 150 },
  { id: 't-wed-2', code: 'CODE M81', title: 'Royal Palace Crimson Gold Suite', program: 'Wedding', imageUrl: wed2, originalPrice: 400, discountPrice: 199 },
  { id: 't-wed-3', code: 'CODE M82', title: 'Watercolor Blooming Roses Invitation', program: 'Wedding', imageUrl: wed3, originalPrice: 450, discountPrice: 220 },
  { id: 't-wed-4', code: 'CODE M83', title: 'Vibrant Festivity Paithani Theme', program: 'Wedding', imageUrl: wed4, originalPrice: 500, discountPrice: 249 },
  { id: 't-wed-5', code: 'CODE M84', title: 'Majestic Temple Pillar Architecture Card', program: 'Wedding', imageUrl: wed5, originalPrice: 600, discountPrice: 299 },

  // ── साखरपुडा पत्रिका ──────────────────────────────────────────────────────
  { id: 't-sak-1', code: 'CODE S90', title: 'साखरपुडा शुभ निमंत्रण लेआऊट', program: 'साखरपुडा पत्रिका', imageUrl: eng1, originalPrice: 200, discountPrice: 100 },
  { id: 't-sak-2', code: 'CODE S91', title: 'रिंग सेरेमनी प्रीमियम डिझाईन', program: 'साखरपुडा पत्रिका', imageUrl: eng2, originalPrice: 250, discountPrice: 129 },

  // ── डोहाळे जेवण ──────────────────────────────────────────────────────────
  { id: 't-doj-1', code: 'CODE D701', title: 'डोहाळे जेवण ट्रेडिशनल ग्रीन-गोल्ड', program: 'डोहाळे जेवण', imageUrl: doj1, originalPrice: 320, discountPrice: 170 },
  { id: 't-doj-2', code: 'CODE D702', title: 'डोहाळे जेवण फ्लोरल प्रीमियम', program: 'डोहाळे जेवण', imageUrl: doj2, originalPrice: 290, discountPrice: 149 },

  // ── Birthday ───────────────────────────────────────────────────────────────
  { id: 't-bd-1',  code: 'CODE BD701', title: 'Elegant Glitter & Confetti Celebration', program: 'Birthday', imageUrl: bday1,  originalPrice: 200, discountPrice: 99  },
  { id: 't-bd-2',  code: 'CODE BD702', title: 'Child Cartoon Theme Birthday Banner',    program: 'Birthday', imageUrl: bday2,  originalPrice: 250, discountPrice: 125 },
  { id: 't-bd-3',  code: 'CODE BD703', title: 'Royal Neon Party Invitation',            program: 'Birthday', imageUrl: bday3,  originalPrice: 300, discountPrice: 149 },
  { id: 't-bd-4',  code: 'CODE BD704', title: 'Floral Birthday Wishes Banner',          program: 'Birthday', imageUrl: bday4,  originalPrice: 200, discountPrice: 99  },
  { id: 't-bd-5',  code: 'CODE BD705', title: 'Golden Birthday Frame Design',           program: 'Birthday', imageUrl: bday5,  originalPrice: 250, discountPrice: 119 },
  { id: 't-bd-6',  code: 'CODE BD706', title: 'Star Galaxy Party Backdrop',             program: 'Birthday', imageUrl: bday6,  originalPrice: 280, discountPrice: 139 },
  { id: 't-bd-7',  code: 'CODE BD707', title: 'Kids Fun Colorful Banner',               program: 'Birthday', imageUrl: bday7,  originalPrice: 199, discountPrice: 99  },
  { id: 't-bd-8',  code: 'CODE BD708', title: 'Princess Theme Birthday Card',           program: 'Birthday', imageUrl: bday8,  originalPrice: 220, discountPrice: 109 },
  { id: 't-bd-9',  code: 'CODE BD709', title: 'Superhero Birthday Banner',              program: 'Birthday', imageUrl: bday9,  originalPrice: 230, discountPrice: 115 },
  { id: 't-bd-10', code: 'CODE BD710', title: 'Luxury Black Gold Birthday',             program: 'Birthday', imageUrl: bday10, originalPrice: 350, discountPrice: 179 },
  { id: 't-bd-11', code: 'CODE BD711', title: 'Pastel Unicorn Birthday Design',         program: 'Birthday', imageUrl: bday11, originalPrice: 240, discountPrice: 120 },
  { id: 't-bd-12', code: 'CODE BD712', title: 'Traditional Birthday Invite',            program: 'Birthday', imageUrl: bday12, originalPrice: 200, discountPrice: 99  },
  { id: 't-bd-13', code: 'CODE BD713', title: 'Custom Photo Birthday Banner',           program: 'Birthday', imageUrl: bday13, originalPrice: 299, discountPrice: 149 },

  // ── भावपूर्ण श्रद्धांजली ─────────────────────────────────────────────────
  { id: 't-srad-1', code: 'CODE SR501', title: 'भावपूर्ण श्रद्धांजली व शोकसभा बॅनर', program: 'भावपूर्ण श्रद्धांजली', imageUrl: shrad1, originalPrice: 300, discountPrice: 149 },
  { id: 't-srad-2', code: 'CODE SR502', title: 'श्रद्धांजली सभा कार्ड निमंत्रण',     program: 'भावपूर्ण श्रद्धांजली', imageUrl: shrad2, originalPrice: 200, discountPrice: 99  },

  // ── Muslim Wedding ─────────────────────────────────────────────────────────
  { id: 't-mwed-1', code: 'CODE MW301', title: 'Elegant Royal Islamic Nikaah Design', program: 'Muslim Wedding', imageUrl: mwed1, originalPrice: 450, discountPrice: 250 },

  // ── Engagement ─────────────────────────────────────────────────────────────
  { id: 't-eng-1', code: 'CODE E401', title: 'Golden Rings Intertwined Invite',     program: 'Engagement', imageUrl: eng1, originalPrice: 300, discountPrice: 180 },
  { id: 't-eng-2', code: 'CODE E402', title: 'Floral Engagement Ceremony Card',     program: 'Engagement', imageUrl: eng2, originalPrice: 280, discountPrice: 149 },
  { id: 't-eng-3', code: 'CODE E403', title: 'Royal Diamond Ceremony Card',         program: 'Engagement', imageUrl: eng3, originalPrice: 350, discountPrice: 199 },

  // ── naming ceremony ────────────────────────────────────────────────────────
  { id: 't-nc-1', code: 'CODE N501', title: 'Creative Cradle & Butterfly Theme',    program: 'naming ceremony', imageUrl: nc1, originalPrice: 250, discountPrice: 120 },
  { id: 't-nc-2', code: 'CODE N502', title: 'Traditional Naming Ceremony Card',     program: 'naming ceremony', imageUrl: nc2, originalPrice: 220, discountPrice: 110 },

  // ── Baby Shower ────────────────────────────────────────────────────────────
  { id: 't-bs-1', code: 'CODE BS601', title: 'Floral Blessing Baby Shower Premium', program: 'Baby Shower', imageUrl: doj1, originalPrice: 290, discountPrice: 150 },
  { id: 't-bs-2', code: 'CODE BS602', title: 'Sweet Newborn Welcome Design',        program: 'Baby Shower', imageUrl: doj2, originalPrice: 250, discountPrice: 129 },

  // ── Mundan ─────────────────────────────────────────────────────────────────
  { id: 't-mun-1', code: 'CODE MD801', title: 'Traditional Baby Mundan Ceremony Card', program: 'Mundan', imageUrl: mundan1, originalPrice: 250, discountPrice: 130 },

  // ── Housewarming ───────────────────────────────────────────────────────────
  { id: 't-hw-1', code: 'CODE HW901', title: 'Griha Pravesh Shubh Kalash Design',  program: 'Housewarming', imageUrl: hw1, originalPrice: 350, discountPrice: 180 },
  { id: 't-hw-2', code: 'CODE HW902', title: 'New Home Blessing Ceremony Card',    program: 'Housewarming', imageUrl: hw2, originalPrice: 300, discountPrice: 149 },

  // ── लोगो, शॉप बोर्ड ──────────────────────────────────────────────────────
  { id: 't-logo-1', code: 'CODE L201', title: 'व्यवसायिक लोगो व आकर्षक शॉप बोर्ड', program: 'लोगो, शॉप बोर्ड', imageUrl: logo1, originalPrice: 1500, discountPrice: 799 },
  { id: 't-logo-2', code: 'CODE L202', title: 'प्रीमियम 3D अक्षर बोर्ड डिझाईन',    program: 'लोगो, शॉप बोर्ड', imageUrl: logo2, originalPrice: 2000, discountPrice: 999 },
  { id: 't-logo-3', code: 'CODE L203', title: 'ब्रँड आयडेंटिटी व लोगो सेट',        program: 'लोगो, शॉप बोर्ड', imageUrl: logo3, originalPrice: 1200, discountPrice: 649 },
  { id: 't-logo-4', code: 'CODE L204', title: 'LED गुलाबी शॉप साईन डिझाईन',        program: 'लोगो, शॉप बोर्ड', imageUrl: logo4, originalPrice: 1800, discountPrice: 899 },

  // ── पॅम्पलेट डिझाईन ──────────────────────────────────────────────────────
  { id: 't-pam-1', code: 'CODE P301', title: 'व्यवसाय जाहिरात पॅम्पलेट डिझाईन', program: 'पॅम्पलेट डिझाईन', imageUrl: pam1, originalPrice: 400, discountPrice: 199 },
  { id: 't-pam-2', code: 'CODE P302', title: 'प्रॉडक्ट प्रमोशन फ्लायर डिझाईन',  program: 'पॅम्पलेट डिझाईन', imageUrl: pam2, originalPrice: 350, discountPrice: 179 },
  { id: 't-pam-3', code: 'CODE P303', title: 'इव्हेंट पब्लिसिटी पॅम्पलेट',       program: 'पॅम्पलेट डिझाईन', imageUrl: pam3, originalPrice: 380, discountPrice: 189 },
  { id: 't-pam-4', code: 'CODE P304', title: 'A4 ट्राय-फोल्ड ब्रोशर डिझाईन',   program: 'पॅम्पलेट डिझाईन', imageUrl: pam4, originalPrice: 500, discountPrice: 249 },
  { id: 't-pam-5', code: 'CODE P305', title: 'हॉस्पिटल / क्लिनिक पॅम्पलेट',     program: 'पॅम्पलेट डिझाईन', imageUrl: pam5, originalPrice: 420, discountPrice: 210 },

  // ── व्हिजिटिंग कार्ड ─────────────────────────────────────────────────────
  { id: 't-vc-1', code: 'CODE VC501', title: 'मल्टीकलर डिजिटल व्हिजिटिंग कार्ड',  program: 'व्हिजिटिंग कार्ड', imageUrl: vc1, originalPrice: 300, discountPrice: 149 },
  { id: 't-vc-2', code: 'CODE VC502', title: 'मॅट ब्लॅक प्रीमियम बिझनेस कार्ड',   program: 'व्हिजिटिंग कार्ड', imageUrl: vc2, originalPrice: 400, discountPrice: 199 },
  { id: 't-vc-3', code: 'CODE VC503', title: 'गोल्डन एक्झिक्युटिव्ह कार्ड',       program: 'व्हिजिटिंग कार्ड', imageUrl: vc3, originalPrice: 350, discountPrice: 175 },
  { id: 't-vc-4', code: 'CODE VC504', title: 'व्हाईट मिनिमल क्लीन कार्ड',        program: 'व्हिजिटिंग कार्ड', imageUrl: vc4, originalPrice: 250, discountPrice: 125 },
  { id: 't-vc-5', code: 'CODE VC505', title: 'कलरफुल क्रिएटिव्ह बिझनेस कार्ड',   program: 'व्हिजिटिंग कार्ड', imageUrl: vc5, originalPrice: 280, discountPrice: 139 },

  // ── बिल बुक ───────────────────────────────────────────────────────────────
  { id: 't-bb-1', code: 'CODE BB801', title: 'जीएसटी बिल बुक व व्हाउचर्स डिझाईन', program: 'बिल बुक', imageUrl: bb1, originalPrice: 250, discountPrice: 120 },
  { id: 't-bb-2', code: 'CODE BB802', title: 'कॅश मेमो इन्व्हॉईस बुक डिझाईन',     program: 'बिल बुक', imageUrl: bb2, originalPrice: 200, discountPrice: 99  },
  { id: 't-bb-3', code: 'CODE BB803', title: 'प्रोफेशनल रिसीट बुक लेआऊट',         program: 'बिल बुक', imageUrl: bb3, originalPrice: 220, discountPrice: 110 },
  { id: 't-bb-4', code: 'CODE BB804', title: 'ब्रँडेड बिल बुक कस्टम डिझाईन',      program: 'बिल बुक', imageUrl: bb4, originalPrice: 300, discountPrice: 149 },

  // ── फ्लेक्स प्रिंटिंग ────────────────────────────────────────────────────
  { id: 't-fx-1', code: 'CODE FX901', title: 'भव्य फ्लेक्स व बॅनर प्रिंटिंग',     program: 'फ्लेक्स प्रिंटिंग', imageUrl: flex1, originalPrice: 500, discountPrice: 299 },
  { id: 't-fx-2', code: 'CODE FX902', title: 'इव्हेंट बॅकड्रॉप फ्लेक्स प्रिंट',  program: 'फ्लेक्स प्रिंटिंग', imageUrl: flex2, originalPrice: 600, discountPrice: 349 },
  { id: 't-fx-3', code: 'CODE FX903', title: 'आउटडोर होर्डिंग प्रिंटिंग',         program: 'फ्लेक्स प्रिंटिंग', imageUrl: flex3, originalPrice: 800, discountPrice: 449 },
  { id: 't-fx-4', code: 'CODE FX904', title: 'राजकीय / सोशल बॅनर प्रिंट',        program: 'फ्लेक्स प्रिंटिंग', imageUrl: flex4, originalPrice: 450, discountPrice: 249 },
  { id: 't-fx-5', code: 'CODE FX905', title: 'शॉप फ्रंट डिस्प्ले फ्लेक्स',       program: 'फ्लेक्स प्रिंटिंग', imageUrl: flex5, originalPrice: 550, discountPrice: 299 },
  { id: 't-fx-6', code: 'CODE FX906', title: 'हेवी ड्युटी स्टार फ्लेक्स बॅनर',  program: 'फ्लेक्स प्रिंटिंग', imageUrl: flex6, originalPrice: 700, discountPrice: 399 },
  { id: 't-fx-7', code: 'CODE FX907', title: 'वॉटरप्रूफ लॅमिनेटेड बॅनर',         program: 'फ्लेक्स प्रिंटिंग', imageUrl: flex7, originalPrice: 650, discountPrice: 349 },

  // ── सुविचार, जयंती, पुण्यतिथी ───────────────────────────────────────────
  { id: 't-suj-1', code: 'CODE SJ101', title: 'जयंती, पुण्यतिथी सोशल मीडिया बॅनर', program: 'सुविचार, जयंती, पुण्यतिथी', imageUrl: suj1, originalPrice: 200, discountPrice: 99  },
  { id: 't-suj-2', code: 'CODE SJ102', title: 'सुविचार व मोटिव्हेशनल पोस्ट',       program: 'सुविचार, जयंती, पुण्यतिथी', imageUrl: suj2, originalPrice: 150, discountPrice: 79  },
  { id: 't-suj-3', code: 'CODE SJ103', title: 'सण-उत्सव शुभेच्छा बॅनर',            program: 'सुविचार, जयंती, पुण्यतिथी', imageUrl: suj3, originalPrice: 250, discountPrice: 129 },

  // ── प्रॉडक्ट बॉक्स डिझाईन ───────────────────────────────────────────────
  { id: 't-pb-1', code: 'CODE PB501', title: 'उत्पादन पॅकेजिंग व प्रॉडक्ट बॉक्स', program: 'प्रॉडक्ट बॉक्स डिझाईन', imageUrl: pbox1, originalPrice: 1200, discountPrice: 599 },

  // ── letter head ────────────────────────────────────────────────────────────
  { id: 't-lh-1', code: 'CODE LH401', title: 'Professional Corporate Letterhead',  program: 'letter head', imageUrl: lh1, originalPrice: 200, discountPrice: 99  },
  { id: 't-lh-2', code: 'CODE LH402', title: 'Modern Minimalist Business Letterhead', program: 'letter head', imageUrl: lh2, originalPrice: 250, discountPrice: 125 },
  { id: 't-lh-3', code: 'CODE LH403', title: 'Creative Brand Letterhead Layout',   program: 'letter head', imageUrl: lh3, originalPrice: 300, discountPrice: 149 },

  // ── Social Media Design ────────────────────────────────────────────────────
  { id: 't-sm-1', code: 'CODE SM201', title: 'Instagram Post & Story Template',    program: 'Social Media Design', imageUrl: sm1, originalPrice: 300, discountPrice: 149 },
  { id: 't-sm-2', code: 'CODE SM202', title: 'Facebook Cover & Post Banner',       program: 'Social Media Design', imageUrl: sm2, originalPrice: 250, discountPrice: 129 },
  { id: 't-sm-3', code: 'CODE SM203', title: 'Brand Awareness Social Post Kit',    program: 'Social Media Design', imageUrl: sm3, originalPrice: 400, discountPrice: 199 },
  { id: 't-sm-4', code: 'CODE SM204', title: 'Festival Social Media Post Design',  program: 'Social Media Design', imageUrl: sm4, originalPrice: 200, discountPrice: 99  },
  { id: 't-sm-5', code: 'CODE SM205', title: 'Product Promo Reel & Story Graphic', program: 'Social Media Design', imageUrl: sm5, originalPrice: 350, discountPrice: 175 },
];
