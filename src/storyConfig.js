export const STORY_RECIPIENT = 'Prachi';
export const STORY_SENDER = 'Deepak';

export const STAMP_LIST = [
  { id: 'bakery', icon: '🧁', label: 'Bakery' },
  { id: 'flower_shop', icon: '💐', label: 'Flowers' },
  { id: 'railway_station', icon: '🚂', label: 'Station' },
  { id: 'apology_chase', icon: '😅', label: 'Chase' },
  { id: 'starlight_cafe', icon: '☕', label: 'Cafe' },
  { id: 'finale_stage', icon: '🎂', label: 'Finale' },
];

export const STORY_CHAPTERS = [
  {
    id: 'bakery',
    number: 1,
    total: 6,
    type: 'visit_landmark',
    landmarkId: 'bakery',
    goal: 1,
    targetCycle: 0.06, // Bright morning
    hudTitle: 'STOP 1 OF 6 · BAKERY',
    hudObjective: 'Drive to Sweet Spot Bakery',
    compassLabel: 'Sweet Spot Bakery',
    promptText: 'Collect Pastry Box',
    stampIcon: '🧁',
    stampLabel: 'Bakery Note',
    introBadge: 'CHAPTER 1 · MORNING SURPRISE',
    introSpeaker: '🧁 Baker Deepak',
    introTitle: 'Good Morning, Prachi!',
    introText:
      'Happy Birthday, Prachi! 🎂 Deepak hid little birthday notes all over this city inside special keepsakes. Your very first clue is warm and freshly baked at Sweet Spot Bakery just ahead!',
    introTip:
      'Follow the glowing road arrows & 🧭 compass into the glowing bay outside the Bakery — park gently to collect your pastry!',
    introBtn: 'DRIVE TO BAKERY →',
    reveal: {
      kind: 'pastry',
      speaker: '🧁 Baker Deepak',
      header: 'SWEET SPOT BAKERY',
      choicePrompt: 'Pick your birthday pastry first!',
      choices: [
        { id: 'choco', label: 'Chocolate Truffle', icon: '🍫', reply: 'Classic choice! Extra glossy chocolate & a secret note tucked under the ribbon.' },
        { id: 'berry', label: 'Strawberry Cream', icon: '🍓', reply: 'Sweet & bright — just like today! A folded note is tucked right inside.' },
      ],
      actionLabel: 'TAP TO UNWRAP PASTRY 🎁',
      itemTitle: 'Hidden Note in the Pastry',
      message:
        'Congratulations! Tum officially certified ho: 40% attitude, 30% gussa, 20% stubbornness aur 10% unexplained sweetness. 😂 Percentage scientifically verified nahi hai, objections entertain nahi kiye jayenge.',
      nextHint: 'Next clue → Follow the arrows to Blossom Flower Shop! 💐',
      continueBtn: 'TO FLOWER SHOP →',
    },
    reward: { bow: true },
  },
  {
    id: 'flower_shop',
    number: 2,
    total: 6,
    type: 'visit_landmark',
    landmarkId: 'flower_shop',
    goal: 1,
    targetCycle: 0.16, // Crisp late morning
    hudTitle: 'STOP 2 OF 6 · FLOWERS',
    hudObjective: 'Visit Blossom Flower Shop',
    compassLabel: 'Flower Shop',
    promptText: 'Pick Up Bouquet',
    stampIcon: '💐',
    stampLabel: 'Flower Tag',
    reveal: {
      kind: 'bouquet',
      speaker: '💐 Florist Deepak',
      header: 'BLOSSOM FLOWER SHOP',
      choicePrompt: 'Choose a bouquet to tie on your car!',
      choices: [
        { id: 'roses', label: 'Pink Roses', icon: '🌹', color: '#f472b6', reply: 'Tied with a silky ribbon — matching your birthday glow!' },
        { id: 'sunflowers', label: 'Sunflowers', icon: '🌻', color: '#facc15', reply: 'Bright and unstoppable energy — pinned right onto your ride!' },
      ],
      actionLabel: 'TAP TO UNTIE RIBBON 🎀',
      itemTitle: 'Secret Tag on the Bouquet',
      message:
        'Tumhari thodi si zid, thoda sa gussa, random reactions aur apna alag attitude... ye sab tumhari personality ka part hain. 😂 Bas apni happiness aur peace compromise kiye bina apne unique self ko enjoy karti rehna.',
      nextHint: 'Next clue → Head North to Central Railway Station! 🚂',
      continueBtn: 'TO THE STATION →',
    },
    reward: { flower: true },
  },
  {
    id: 'railway_station',
    number: 3,
    total: 6,
    type: 'visit_landmark',
    landmarkId: 'railway_station',
    goal: 1,
    targetCycle: 0.28, // Warm golden afternoon
    hudTitle: 'STOP 3 OF 6 · STATION',
    hudObjective: 'Get Ticket at Railway Station',
    compassLabel: 'Railway Station',
    promptText: 'Collect Train Ticket',
    stampIcon: '🚂',
    stampLabel: 'Train Ticket',
    reveal: {
      kind: 'ticket',
      speaker: '🚂 Station Master Deepak',
      header: 'CENTRAL RAILWAY STATION',
      choicePrompt: 'Which seat on the Birthday Express?',
      choices: [
        { id: 'window', label: 'Window Seat', icon: '🌤️', seatLabel: 'COACH P1 · SEAT 01 (WINDOW)', reply: 'Best views reserved just for the Birthday Queen!' },
        { id: 'chai', label: 'Chai + Side Lower', icon: '☕', seatLabel: 'COACH P1 · SIDE LOWER', reply: 'Cozy corner seat + unlimited masala chai vibes!' },
      ],
      actionLabel: 'TAP TO STAMP TICKET 🎫',
      itemTitle: 'PRACHI EXPRESS · TICKET #01',
      ticketRoute: 'TODAY → 2027 & BEYOND',
      message:
        'I hope 2027 tumhare liye opportunities se bhara ho. Tum jo bhi professionally karna chahti ho, usmein tumhe achhi growth mile. Tumhari mehnat ka result mile aur tumhe apni capabilities prove karne ke liye baar-baar kisi ke validation ki zaroorat na pade.',
      nextHint: 'Wait… Deepak ran into the streets! Bump 3 runaway Deepaks to continue! 😅',
      continueBtn: 'CATCH DEEPAKS →',
    },
    reward: { pennant: true },
  },
  {
    id: 'apology_chase',
    number: 4,
    total: 6,
    type: 'catch_deepaks',
    goal: 3,
    targetCycle: 0.44, // Golden sunset
    hudTitle: 'STOP 4 OF 6 · CHASE',
    hudObjective: 'Bump 3 Runaway Deepaks',
    compassLabel: 'Nearest Deepak',
    stampIcon: '😅',
    stampLabel: 'Apology Chase',
    completeBadge: 'ALL 3 CAUGHT! 😂',
    completeSpeaker: '😅 Deepak',
    completeTitle: 'Okay Okay — Maafi! 😂',
    completeText:
      'Dekho to kitne Deepak kuchal diye tumne! All playful sorries officially collected. Dusk is rolling in and fairy lights just turned on at Starlight Cafe — go grab your evening cup & note!',
    completeTip: 'Follow the glowing road arrows to Starlight Cafe! ☕',
    completeBtn: 'TO STARLIGHT CAFE →',
  },
  {
    id: 'starlight_cafe',
    number: 5,
    total: 6,
    type: 'visit_landmark',
    landmarkId: 'starlight_cafe',
    goal: 1,
    targetCycle: 0.54, // Twilight evening glow
    hudTitle: 'STOP 5 OF 6 · CAFE',
    hudObjective: 'Cruise to Starlight Cafe',
    compassLabel: 'Starlight Cafe',
    promptText: 'Read Cup Sleeve',
    stampIcon: '☕',
    stampLabel: 'Cafe Note',
    reveal: {
      kind: 'coffee',
      speaker: '☕ Barista Deepak',
      header: 'STARLIGHT CAFE',
      choicePrompt: 'One cozy evening drink before the finale?',
      choices: [
        { id: 'coldcoffee', label: 'Iced Caramel Coffee', icon: '🧋', reply: 'Chilled, sweet, and zero bitterness — poured fresh!' },
        { id: 'hotchoco', label: 'Hot Chocolate', icon: '☕', reply: 'Extra marshmallows on top for this starry night!' },
      ],
      actionLabel: 'TAP TO PEEK UNDER SLEEVE ✨',
      itemTitle: 'Message on the Cup Sleeve',
      message:
        'Tumne ek baar kaha tha ki tum blessings se zyada mehnat par believe karti ho. I really hope tumhari ye mentality hamesha bani rahe. Bas mehnat karte waqt apne aap ko credit dena bhi seekhna. Har achievement ko chhota samajhkar ignore mat kar dena.',
      nextHint: 'Final Stop → Follow the pink-gold sky beacon straight to Birthday Plaza! 🎂',
      continueBtn: 'TO THE FINALE →',
    },
    reward: { sparkle: true },
  },
  {
    id: 'finale_stage',
    number: 6,
    total: 6,
    type: 'reach_stage',
    goal: 1,
    targetCycle: 0.76, // Magical starry night
    hudTitle: 'FINALE · STOP 6 OF 6',
    hudObjective: 'Reach Birthday Plaza',
    compassLabel: 'Birthday Cake Stage',
    stampIcon: '🎂',
    stampLabel: 'Birthday Plaza',
    stagePrimaryPos: { x: 0, z: 0 },
    stageFallbackPos: { x: 0, z: -50 },
  },
];

export const CHAPTER_PHRASES = {
  apologies: [
    'SORRY PRACHI!',
    'FORGIVE ME! 😅',
    'OKAY MY BAD!',
    'MERCY PRACHI!',
  ],
  celebration: [
    'HAPPY BDAY PRACHI! 🎂',
    'PARTY TIME! 🥳',
    'FOR PRACHI! 💖',
    'BIRTHDAY CHEER! ✨',
  ],
  gift: ['CLUE UNLOCKED! 🎁', 'STAMP EARNED! 💖', 'SWEET NOTE! ✨'],
  party: ['PARTY BUMP! 🥳', 'HAPPY BIRTHDAY! 🎈', 'WOOHOO PRACHI! 🌟'],
};

export const BIRTHDAY_FINALE = {
  badge: '🌻 HAPPY NEW YEAR & 13 JAN BIRTHDAY 🦋',
  title: 'Happy New Year, Prachi! 💛',
  paragraphs: [
    'Well, finally game complete! 😂💛',
    'Toh janaab, itne saare messages padh hi liye hain,<br>kuch tareefein thi, kuch wishes, kuch lafz dil se nikle hain...',
    'Tum mein bahut si khoobiyan hain, shayad tumne khud bhi na jaani hon,<br>kuch tumhari baaton mein chhupi hain, kuch tumhari aadaton mein,<br>kuch tumhare dreams mein dikhti hain,<br>aur kuch us mehnat mein, jiska shor tum kabhi machati nahi ho.',
    'Bas ek chhoti si wish hai,<br>ki aane wala saal sirf calendar ke panne na badle,<br>balki tumhari zindagi mein kuch khoobsurat kahaaniyan bhi jod de.',
    'Tumhare career ko nayi udaan mile,<br>tumhare sapnon ko ek nayi pehchaan mile,<br>apne dum par itna kuch achieve karo,<br>ki tumhe khud par aur apni mehnat par naaz ho.',
    'Family ke chehron par tumhari wajah se muskaan aaye,<br>tumhari har chhoti-badi koshish apni manzil tak jaaye,<br>aur bheed mein bhi tum apni ek alag pehchaan bana paaye.',
    'Kabhi khud ke liye bhi thoda waqt nikaal lena,<br>har chhoti baat ko dil par na lena,<br>health ka khayaal rakhna, stress ko thoda kam karna,<br>aur bina kisi wajah ke bhi kabhi khulkar hans lena.',
    'Zindagi mein har sawaal ka jawaab turant milna zaroori nahi,<br>har raaste ka manzil tak pahunchna bhi zaroori nahi,<br>kabhi rukna, kabhi seekhna, kabhi galtiyan bhi karna,<br>bas khud par yakeen rakhna aur aage badhte rehna.',
    'Aur haan, ek baat hamesha yaad rakhna...',
    '<strong>Tumhari kahaani abhi baaki hai,<br>tumhari udaan abhi baaki hai,<br>jo khwaab aankhon mein saja rakhe hain,<br>un khwaabon ki haqeeqat banna abhi baaki hai.</strong>',
    'I genuinely hope ki tumhe woh sab mile<br>jiske liye tum mehnat karti ho,<br>woh saari khushiyan milein jinki tum haqdaar ho,<br>aur woh sukoon mile jo kabhi-kabhi duniya ki bhaag-daud mein peeche chhoot jaata hai.',
    'So keep smiling, keep growing, keep surprising yourself...',
    '<strong>May you always find a reason to smile,<br>a dream worth chasing,<br>and the courage to become everything you wish to be.</strong>',
    "Here's wishing you a beautiful year ahead!",
    "<strong>Happy New Year, Prachi! 🌻💛 and happy birthday butterfly i know it's 13 jan... yet for you an entrance of a new year</strong>",
  ],
  signature: '— With lots of love & infinite sorries, Deepak 💖',
};

/**
 * Spatial neighborhoods checked in priority order for Forza/GTA-style slide-in banners.
 */
export const DISTRICTS = [
  {
    id: 'birthday_plaza',
    icon: '🎂',
    name: 'Birthday Plaza',
    subtitle: 'Heart of the Celebration',
    color: '#fde047',
    circle: { x: 0, z: 0, r: 15 },
  },
  {
    id: 'station_road',
    icon: '🚂',
    name: 'Central Station Road',
    subtitle: 'Platform 1 · Prachi Express',
    color: '#38bdf8',
    bounds: { minX: -20, maxX: 70, minZ: -116, maxZ: -58 },
  },
  {
    id: 'bakery_lane',
    icon: '🧁',
    name: 'Sweet Spot Bakery Lane',
    subtitle: 'Fresh Pastries & Morning Vibes',
    color: '#f472b6',
    bounds: { minX: -50, maxX: 0, minZ: -50, maxZ: 0 },
  },
  {
    id: 'blossom_corner',
    icon: '💐',
    name: 'Blossom Corner',
    subtitle: 'Bouquets & Garden Breeze',
    color: '#34d399',
    bounds: { minX: 0, maxX: 50, minZ: -50, maxZ: 0 },
  },
  {
    id: 'starlight_district',
    icon: '☕',
    name: 'Starlight District',
    subtitle: 'Fairy Lights & Evening Notes',
    color: '#c084fc',
    bounds: { minX: -50, maxX: 0, minZ: 0, maxZ: 50 },
  },
  {
    id: 'sunset_waterfront',
    icon: '🏖️',
    name: 'Sunset Waterfront',
    subtitle: 'Beach Drive & Mini Pier',
    color: '#2dd4bf',
    bounds: { minX: -95, maxX: 95, minZ: 92, maxZ: 116 },
  },
  {
    id: 'carnival_corner',
    icon: '🎡',
    name: 'Carnival Corner',
    subtitle: 'Ferris Wheel & Night Lights',
    color: '#f472b6',
    bounds: { minX: 54, maxX: 102, minZ: 4, maxZ: 46 },
  },
  {
    id: 'fountain_park',
    icon: '⛲',
    name: 'Fountain Park',
    subtitle: 'Quiet Courtyard & Gardens',
    color: '#38bdf8',
    bounds: { minX: 54, maxX: 102, minZ: -46, maxZ: -4 },
  },
  {
    id: 'sunset_boulevard',
    icon: '🌅',
    name: 'Sunset Boulevard',
    subtitle: 'Eastside Birthday Cruise',
    color: '#fb923c',
    bounds: { minX: 0, maxX: 116, minZ: 0, maxZ: 116 },
  },
  {
    id: 'skyline_avenue',
    icon: '✨',
    name: 'Skyline Avenue',
    subtitle: 'North-East Overlook',
    color: '#60a5fa',
    bounds: { minX: 50, maxX: 116, minZ: -116, maxZ: 0 },
  },
  {
    id: 'blossom_forest',
    icon: '🌲',
    name: 'Blossom Forest',
    subtitle: 'Hidden Grove, Pond & Fireflies',
    color: '#4ade80',
    bounds: { minX: -104, maxX: -50, minZ: 4, maxZ: 102 },
  },
  {
    id: 'westwood_heights',
    icon: '🌳',
    name: 'Westwood Heights',
    subtitle: 'Shady Sidewalks & Shortcuts',
    color: '#4ade80',
    bounds: { minX: -116, maxX: 116, minZ: -116, maxZ: 116 },
  },
];

/**
 * Hidden Gift Boxes placed across the scenic exploration areas.
 * Edit these notes anytime — Prachi can collect them during Story Mode OR Free Cruise,
 * and re-read every unlocked note inside 📖 Notes (Scrapbook)!
 */
export const EXPLORE_GIFTS = [
  {
    id: 'gift_forest',
    area: 'Blossom Forest · Pond',
    x: -74.5,
    z: 22,
    title: '🎁 Gift Box · Blossom Forest',
    note: 'Kabhi apne aap ko itna seriously mat lena ki hasna hi bhool jao. Thodi masti, thodi bakwaas aur thodi si pagalpan wali energy maintain rakhna. Life already complicated hai, usse aur complicated banane ki zaroorat nahi.',
  },
  {
    id: 'gift_fountain',
    area: 'Fountain Park',
    x: 75,
    z: -15,
    title: '🎁 Gift Box · Fountain Park',
    note: 'Mohalle ki aunties ho ya koi random person, har kisi ki apni opinion hoti hai. Lekin har opinion ko seriously lena zaroori nahi. Tum apni life mein kya kar rahi ho aur kahan jaana chahti ho, ye tumhare liye zyada important hona chahiye. Keep growing!',
  },
  {
    id: 'gift_pier',
    area: 'Sunset Waterfront',
    x: 0,
    z: 102,
    title: '🎁 Gift Box · Sunset Pier',
    note: 'May your students always complete their homework, never trouble you unnecessarily aur fees bhi time par dein. 😂 Ye wish especially important hai because madam businesswoman bhi banne wali hain!',
  },
];
