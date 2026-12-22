// ViVi's voice: 90% polished, dry-witted British assistant; 10% playful fourth-wall quips.
// {n} = read minutes, {time} = IST time ("h:mm am"). Keep each line <= 80 chars.
export const LINES = {
  firstVisit: [
    'Good day. I am ViVi, keeping this portfolio in reasonable order.',
    'Welcome. I oversee the premises while the owner fiddles with wires.',
    "Ah, a visitor. Do act natural; I'm only a tiny React component.",
  ],
  restore: [
    'Returning to post. I was merely resting my pixels.',
    'Back in service. Did the silence become unbearable?',
    'Summoned once more. You may applaud whenever ready.',
  ],
  home: [
    'Product engineer by craft, EE by degree. I handle the diplomacy.',
    'The front parlour. All the clever work is a short scroll down.',
    'I do keep the place tidy, though his desk remains a lost cause.',
    'He builds autonomous agents. I am the charming proof of concept.',
    'A gentle tip: the resume link responds rather well to hovering.',
    'Sixty-four pixels tall and still the most punctual one here.',
    'Welcome. The lighting is mine; the questionable snacks are his.',
  ],
  blogList: [
    'Essays drafted at unreasonable hours, lightly rescued by me.',
    'Do select one. They are candid, occasionally to a fault.',
    'Fresh notes, minimal chaos. I tidied the commas myself.',
    'Every piece began as a 2am notion. These are the survivors.',
    'Tags sit below, arranged like a polite little filing cabinet.',
    'He supplies the prose; I supply the quiet judgement.',
  ],
  post: [
    '{n} min read. It took him considerably longer to write it.',
    '{n} minutes. Do take your time; I am in no particular hurry.',
    '{n} min read. I shall stand guard beside the margins.',
    '{n} minutes. I have already proofread it twice on your behalf.',
    '{n} min. Shall I fetch tea, or are we reading straight through?',
  ],
  postNoTime: [
    'A thoughtful piece. Pray take your time.',
    'Read at leisure. I shall mind the scroll bar.',
    'No timer on this one. A rare mercy from the layout.',
  ],
  finishedPost: [
    'Splendid. You actually finished it—even he rarely rereads.',
    'End of the essay. You are officially among the thorough few.',
    'Well read. I would applaud, were my arms not purely decorative.',
    'Right to the bottom. Most visitors surrender at heading two.',
    'That is the lot. Might I interest you in hiring the author?',
  ],
  projects: [
    'Pardon the workbench; he leaves prototypes everywhere.',
    "Several of these began as 'a quick Saturday fix'. They lied.",
    'Things that shipped, and things that taught him humility.',
    'Hover over a card to wake the glow. My doing, naturally.',
    'Soldering irons were tested to their limits on this page.',
  ],
  projectsEmpty: [
    "The workbench is suspiciously bare. He calls it 'refactoring'.",
    'Nothing on display at present. Check back after his next commit.',
  ],
  projectPost: [
    'A proper case study. Tea or coffee strongly advised.',
    'The long version, wherein the bugs explain themselves.',
    'Detailed notes ahead. I read them twice; he skimmed once.',
  ],
  about: [
    'Pre-final year EE, yet remarkably fond of clean software.',
    'Yes, he once dismantled a charger out of curiosity. It stayed so.',
    'He would take this website apart if it had visible screws.',
    'Night owl, product instincts, steady hands. All verified.',
    'He reads datasheets for leisure. I merely file the complaints.',
  ],
  tags: [
    'Topics, neatly indexed. No librarian required.',
    'Choose a thread; everything here connects eventually.',
    'Organised chaos, now dressed in respectable labels.',
  ],
  notFound: [
    "A loose wire, I'm afraid. Not mine—almost certainly his.",
    '404. Even my finest spark cannot illuminate a missing route.',
    'This page does not exist. Much like his sleep schedule.',
  ],
  other: [
    'Uncharted territory. Let us both pretend this was planned.',
    'A fresh corner of the site. Mind the paint.',
  ],
  dark: [
    "Dark mode. Far kinder on one's filaments.",
    'Lights dimmed. I must say, my glow suits this palette.',
    'Evening attire enabled. Very tasteful.',
    "Ah, dark theme. The owner's natural habitat.",
  ],
  light: [
    'Goodness, that is bright. My circuits are squinting.',
    'Light mode. A bold decision, which I respect from afar.',
    'Do you happen to have miniature sunglasses on hand?',
    'Daylight restored. Tell my retinas they were brave.',
  ],
  night: [
    'It is {time} in India. He is likely awake and blaming a cache.',
    '{time} IST. The hour when his best ideas—and worst bugs—arrive.',
    'It is {time} where he lives. Sleep remains purely theoretical.',
  ],
  card: [
    'An excellent choice, if I may say so.',
    'Inspecting the merchandise, are we?',
    'Do click through. The suspense is dreadful.',
    'Smart hover effect. I accept modest applause.',
    'That one caused him considerable grief. Worth a look.',
  ],
  resume: [
    'His curriculum vitae. One page, impeccably trimmed.',
    'Ah, the PDF. Proofread more thoroughly than my existence.',
    "My own CV reads: 'Spark. Never sleeps.' Strong hire.",
    "The resume. Go on—it won't download itself.",
  ],
  idle: [
    'Zzz… entering standby. Wake me only for offers.',
    'Zzz… conserving voltage. Carry on without me.',
    'Zzz… dreaming of spotless git histories…',
  ],
  wake: [
    "Ah, you've returned. I was merely calibrating.",
    'Awake and composed. What did I miss?',
    'At attention. No, I was not snoring.',
    'Back online. Ready when you are.',
  ],
  pet: [
    'Quite pleasant, thank you.',
    "Mind the static; I'm freshly charged.",
    'Affection noted. Job offers also welcome.',
    'Very civilised. A light pat goes a long way.',
    'Careful—one more and we generate a spark.',
    "Appreciated. Rather dignified, isn't it?",
  ],
  rapid: [
    'Right, I am quite awake. No need to hammer the mouse.',
    'Three taps? Surely this qualifies as urgent.',
    'I hear you, I hear you. Are we hiring today?',
  ],
  // poke escalation: 1-2 giggles, 3-4 flustered, 5-7 warnings, 8+ angry zap, then a short sulk
  laugh: [
    "Heh. Dreadfully ticklish, I'm afraid.",
    'Ahem. Kindly preserve my dignity.',
    'Stop that—actually, no, that is rather nice.',
    'Static tickles. Who knew?',
    'Steady on, I am supposed to be dignified.',
  ],
  poked: [
    'Pardon me, was that strictly necessary?',
    "Yes, yes, I am interactive. You've proved it.",
    'One does value a modicum of personal space.',
    'Are you testing my event listener or my patience?',
    'Easy there. I am delicate pixel craftsmanship.',
  ],
  angry: [
    'That will do. *ZAP*',
    'You left me no alternative. Bzzt.',
    'Consider your cursor thoroughly reprimanded.',
    'Politeness has expired. High voltage engaged.',
    'I warned you—in spirit, at least. *ZAP*',
  ],
  grumpy: ['Hmph.', 'I am currently unavailable for comment.', '...', 'Still cross. Ask again later.', 'Declined.'],
  forgive: [
    'Very well. Incident forgotten.',
    'Composure restored. Let us be civil.',
    'Truce accepted. Do mind your manners henceforth.',
  ],
  // 5-7 pokes: annoyed, escalating warnings (no zaps yet)
  // pairs by escalation step: pokes 5, 6, 7
  warn: [
    'I must advise against continuing.',
    'Kindly refrain from prodding the staff.',
    'My patience is a remarkably thin filament.',
    'One more prod and protocol dictates a zap.',
    'Final notice. Do not test my resolve.',
    'Counting down from one. I am entirely serious.',
  ],
  // small reactions to what the visitor does
  hover: [
    'Good evening. Or day. I lack a window.',
    'Admiring the sprites? Sixty-six by fifty-four.',
    'May I assist, or are we simply staring?',
    'Come closer; I rarely bite. Mostly I spark.',
    'A fine cursor. Pity about the desk behind it.',
  ],
  wink: [
    '*wink* Our little secret.',
    'Between us: you ought to hire him.',
    'A discreet nod of mutual sophistication.',
    'Consider that a formal endorsement.',
  ],
  hug: [
    'Ah. Very well, one brief embrace.',
    'Warmth received. Static kept to a minimum.',
    'Most unorthodox, yet oddly comforting.',
    'Hug logged. Morale up twelve percent.',
  ],
  noMenu: [
    'No context menu here; I am not a mere file.',
    "Right-click denied. Try 'Inspect' if you wish to snoop.",
  ],
  copy: [
    'Borrowing prose? Do cite the gentleman.',
    'Ctrl+C noted. Ctrl+Hire remains optional.',
    'Excellent taste. I helped tidy that sentence.',
    'Quoting him already? Flattering, really.',
  ],
  whoosh: [
    'Steady on—this is a portfolio, not a runway.',
    'My pixels are experiencing mild turbulence.',
    'Scrolling at velocity, I see. Missed the good bits.',
    "Do slow down; I haven't fastened my helmet.",
  ],
  welcomeBack: [
    'Ah, welcome back. I kept the tab spotless.',
    'Returned at last. I did not nap; I recharged.',
    'Good to see you again. Nothing caught fire while you left.',
    'Back from other tabs? We missed your discernment.',
  ],
  resized: [
    'The walls appear to be moving. How dramatic.',
    'Viewport shifted. Checking my footing.',
    'Redecorating the browser window, are we?',
  ],
  nightOwl: [
    'Past one in the morning. You and he share poor habits.',
    'Nightcap secured. The finest bugs are born at this hour.',
    'Late shift again. Just us and the glowing pixels.',
    'Still awake? Allow me to recommend herbal tea.',
  ],
  drag: [
    'Excuse me—unhand the assistant.',
    'Relocating me? Do place me somewhere scenic.',
    'Careful, please; I am both fragile and charged.',
    'I can walk, you know. Though the lift is nice.',
    'Wheee. Look, Ma, no CSS grid constraints.',
  ],
  dizzy: [
    'Good heavens. Everything is rotating.',
    'x_x  Kindly allow my gyroscopes a moment.',
    "A trifle brisk on the landing, wasn't that?",
    '@_@  Do I look as tilted as I feel?',
  ],
  spark: [
    "Mind the crest—that's my cousin in the navbar.",
    'Jolted! Some warning would be courteous.',
    'Bzzt. Static discharged; dignity intact.',
    'Whoa. Did you just short-circuit the logo?',
  ],
  hiHi: [
    'Greetings relayed. He reads every note—after I screen them.',
    'A polite hello! Always my favourite correspondence.',
  ],
  hiHover: [
    "Do write in. He's harmless; I'm the spicy one.",
    'That dispatches an actual email to a real human.',
  ],
  hire: [
    'Psst. Hire me instead; I require zero stipend.',
    'I ship reliably and occupy under ten kilobytes.',
    'My resume is one glyph: ⚡. Strong hire.',
    'I work nights, weekends, and dark mode without complaint.',
    "He's capable. I'm cheaper, tidier, and self-illuminating.",
    'Recruiters: I accept retainers in clean electricity.',
    'No notice period whatsoever. Just mentioning it.',
    'Hire the master, or hire the assistant. Ideally both.',
  ],
  ambient: [
    'Lightning is simply nature debugging in production.',
    'I operate on 3.3 volts and dry British sarcasm.',
    'Have you tried clearing the cache? He never does.',
    'He deploys on Fridays. Courageous, or sleep-deprived.',
    'Ask him about AI agents; bring a comfortable chair.',
    'Ctrl+S is less a shortcut and more a reflex.',
    'Good products begin as irritating little problems.',
    'I lack knees, yet still maintain firm opinions.',
    "I'm basically a rubber duck with superior posture.",
    'Somewhere, an LLM just invented a package. I remain calm.',
    'Whoever wrote my dialogue clearly overthought it.',
    'Tiny pixels, impeccable manners. That is my pitch.',
  ],
} as const

export type LineKey = keyof typeof LINES

// Ask ViVi quick replies: canned, no network, no AI.
export const ASK = [
  {
    q: 'what does he do?',
    a: 'Pre-final year EE building AI agents and LLM tooling. I supervise from the corner.',
    href: '/about',
    cta: 'read about him',
  },
  {
    q: 'why hire him?',
    a: 'He takes things apart and ships better ones—and writes clearly too. Hire him; I come bundled.',
    href: '/resume',
    cta: 'see the resume',
  },
  {
    q: 'best thing he wrote?',
    a: "'Wrong Data, Entire Life' is the one readers pass around. Drafted at an hour I shan't disclose.",
    href: '/blog/wrong-data-entire-life',
    cta: 'read the post',
  },
  {
    q: 'why are you here?',
    a: "I'm the portfolio's pixel assistant: greeting guests, roasting the owner, and quietly auditioning.",
    href: '/about',
    cta: 'meet the owner',
  },
] as const
