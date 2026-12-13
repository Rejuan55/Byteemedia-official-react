// Client Testimonials & 9:16 Reels Video Reviews
// To add a client's vertical Reel video, paste an .mp4/.webm direct link,
// a local import (e.g. import reel1 from '../assets/reel1.mp4'), or a
// YouTube Shorts / Vimeo / Loom / Instagram share URL into `videoUrl`.
export const testimonials = [
  {
    initials: 'JB',
    gradient: 'linear-gradient(135deg,#4B7AFE,#B9D4FF)',
    tag: 'Hey this is John Bellamy',
    progress: 25,
    time: '00:18',
    outcome: '$350K/mo Revenue',
    quote: 'Honestly they are the best in the game. Bytee Media completely transformed our client engagement and sales pipeline.',
    name: 'John Bellamy',
    role: 'CEO, Chattoclients',
    videoUrl: '', // Paste 9:16 Reel link or MP4 URL here
    posterUrl: '',
  },
  {
    initials: 'BN',
    gradient: 'linear-gradient(135deg,#3a68e8,#7BA1FE)',
    tag: 'Hey this is Brian Nibley',
    progress: 42,
    time: '00:34',
    outcome: '50 → 500+ Avg Views',
    quote: 'My videos went from 50 average views to 500+ consistently. The ROI that Bytee Media delivers is absolutely undeniable.',
    name: 'Brian Nibley',
    role: 'Author & Investor',
    videoUrl: '', // Paste 9:16 Reel link or MP4 URL here
    posterUrl: '',
  },
  {
    initials: 'TH',
    gradient: 'linear-gradient(135deg,#2d5de0,#4B7AFE)',
    tag: 'Hey this is Tenny Hainsworth',
    progress: 60,
    time: '00:48',
    outcome: '3x Faster Pipeline',
    quote: 'Fast turnaround, insane quality. If you want to seriously boost your engagement and grow, Bytee Media is the go-to team.',
    name: 'Tenny Hainsworth',
    role: 'Entrepreneur',
    videoUrl: '', // Paste 9:16 Reel link or MP4 URL here
    posterUrl: '',
  },
];

export const caseStudies = [
  {
    slideNum: '01',
    label: 'Business Growth',
    headlineDim: '"With just 5,000 subscribers, ',
    headlineRest: 'John now generates $350K per month"',
    initials: 'JB',
    name: 'John Bellamy',
    role: 'CEO, Chattoclients',
    metric1: { target: 250, label: 'Revenue Growth' },
    metric2: { target: 200, label: 'Saved on Ads' },
    bar2Height: null,
    vidTime: '07:33',
    vidProg: 35,
  },
  {
    slideNum: '02',
    label: 'Audience Growth',
    headlineDim: '"From 50 views per video to ',
    headlineRest: '500+ consistently — compounding every month"',
    initials: 'BN',
    name: 'Brian Nibley',
    role: 'Author & Investor',
    metric1: { target: 1000, label: 'View Increase' },
    metric2: { target: 311, label: 'Engagement Lift' },
    bar2Height: 45,
    vidTime: '04:12',
    vidProg: 22,
  },
  {
    slideNum: '03',
    label: 'Lead Generation',
    headlineDim: '"Our VSL converted at 12% — ',
    headlineRest: '3x industry average and drove $180K in 60 days"',
    initials: 'TH',
    name: 'Tenny Hainsworth',
    role: 'Entrepreneur',
    metric1: { target: 12, label: 'VSL Conversion Rate' },
    metric2: { target: 71, label: 'More Qualified Leads' },
    bar1Height: 70,
    bar2Height: 30,
    vidTime: '05:44',
    vidProg: 18,
  },
];

export const statsGrid = [
  { target: 311, suffix: '%', label: 'Average engagement lift across all clients' },
  { target: 10, suffix: 'x', label: 'Increase in organic reach' },
  { target: 71, suffix: '%', label: 'More qualified leads from video content' },
  { target: 250, suffix: '+', label: 'Brands served worldwide' },
];

export const textTestimonials = [
  { initials: 'JB', quote: '"Bytee Media transformed our client engagement and sales. Professional, responsive, and genuinely great partners."', name: 'John Bellamy', role: 'CEO, Chattoclients' },
  { initials: 'BN', quote: '"My videos went from 50 average views to 500+ consistently. The ROI Bytee Media delivers is absolutely undeniable."', name: 'Brian Nibley', role: 'Author & Investor' },
  { initials: 'TH', quote: '"Fast turnaround, insane quality. If you want to seriously boost engagement, Bytee Media is the go-to team."', name: 'Tenny Hainsworth', role: 'Entrepreneur' },
];

export const faqItems = [
  { q: 'What exactly does Bytee Media do?', a: 'We script, edit, design thumbnails, and SEO-optimise your video content end-to-end. You shoot and send raw footage — we handle everything else, including strategy and distribution.' },
  { q: 'Do you offer white-label services for agencies?', a: 'Yes. Our Enterprise plan includes white-label production for agencies managing multiple clients. We operate as your silent production partner — no Bytee Media branding on any deliverables.' },
  { q: "What's your typical turnaround time?", a: 'Standard turnaround is 3–5 business days per video. Enterprise clients get priority 24-hour turnaround. We also offer rush delivery for time-sensitive campaigns.' },
  { q: 'How is Bytee Media different from hiring freelancers?', a: 'Instead of juggling multiple freelancers with inconsistent quality, you get a unified team of 20+ specialists — editors, strategists, copywriters, and SEO experts — all under one roof with a single point of contact.' },
  { q: 'Are there long-term contracts?', a: 'We operate on month-to-month retainers with no long-term contracts. Pause or cancel with 30 days notice. Enterprise plans can be set up on quarterly or annual terms for better rates.' },
];

export const bentoCards = [
  { id: 'bc1', span: 'span8', featured: true, icon: '▶', cat: 'Demand Generation', title: 'YouTube & Long-Form Video', desc: 'Authority-building content that ranks on YouTube and drives consistent inbound leads month after month. We handle strategy, scripting, editing, and SEO.', num: '01' },
  { id: 'bc2', span: 'span4', featured: false, icon: '📱', cat: 'Top of Funnel', title: 'Short-Form & Reels', desc: 'Platform-native clips for Instagram, TikTok, and LinkedIn.', num: '02' },
  { id: 'bc3', span: 'span5', featured: false, icon: '🎯', cat: 'Paid Social', title: 'Ad Creatives & VSLs', desc: 'Conversion-optimised video sales letters and ad creatives built to lower CPAs and drive ROAS.', num: '03' },
  { id: 'bc4', span: 'span7', featured: false, icon: '🎙', cat: 'Trust & Authority', title: 'Podcast Production', desc: 'Fully produced podcast content that builds brand authority, earns trust, and creates a deep library of repurposable content assets across every platform.', num: '04' },
  { id: 'bc5', span: 'span6', featured: false, icon: '💻', cat: 'SaaS & Tech', title: 'SaaS Videos', desc: 'Product demos, explainer videos, and feature walkthroughs that convert free trials into paying customers and reduce churn.', num: '05' },
  { id: 'bc6', span: 'span6', featured: true, icon: '🎬', cat: 'High Ticket', title: 'VSL Production', desc: 'Video Sales Letters that sell. We craft long-form VSLs with proven psychological frameworks to maximize conversions for high-ticket offers and coaching programs.', num: '06' },
];

export const processSteps = [
  { title: 'Idea Analysis', detail: 'We send you 70+ proven content hooks and frameworks. We analyze your niche, competitor gaps, and audience intent to build a plan that sets you apart.' },
  { title: 'Scripting', detail: 'Our copywriters craft conversion-focused scripts built around hooks, storytelling, and clear CTAs. Every word earns its place on screen.' },
  { title: 'Video Edit', detail: 'Advanced motion graphics, precise pacing, sound design, and colour grading — high-engagement videos that stop the scroll and hold attention.' },
  { title: 'Thumbnail Design', detail: 'Every thumbnail is engineered to maximise CTR. We A/B test concepts against proven performers to ensure your video gets clicked before it gets watched.' },
  { title: 'Post with SEO', detail: 'Titles, descriptions, tags, chapters, and platform-native SEO — we make sure your content ranks, gets discovered, and compounds over time.' },
];

export const CALENDLY_URL = 'https://calendly.com/byteemedia-hunv/30min';
