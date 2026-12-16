/* =========================================================
   DATA FOR THE MAP
   - RULERS: the colour + name for each ruling power
   - STATES: each state's shape, history periods and story
   - KEY_MOMENTS: the dates shown under the slider
   Edit the history here — script.js reads everything from this file.

   Dates follow the research report (reports/Malaysia colonial history sources.md).
   Rule used: the map for year Y shows who governed at the END of year Y,
   so a treaty signed mid-year only changes the colour from that year onwards.
   ========================================================= */

// Local rule is gray and independence is white. Each foreign power takes a colour
// from its flag, brightened a little where needed to show up on the dark page:
//   Siam        red and white (red flag with a white elephant)
//   Portugal    green (modern flag)
//   Netherlands orange (the Prince's Flag: orange, white and blue)
//   Britain     blue (Union Jack)
//   Brooke      yellow (Sarawak flag: yellow with a black and red cross)
//   Japan       red (the red sun)
//   Thailand    red, white and blue (the flag since 1917)
// Rulers with a "stripe" are drawn as the base colour with diagonal stripes
// ("stripe2" adds a third colour). Stripes on gray mark looser control.
// "accent" is the tag border and ship's flag colour, if it isn't the stripe or base colour.
// "short" is the name shown in the bordered tag beside each state on the map.
// Tags appear only while a foreign power is in charge (not for local rule or independence).
const RULERS = {
  local:       { label: 'Local rule',                  short: 'Local rule',    color: '#555555' },
  tributary:   { label: 'Tributary to Siam',           short: 'Tributary to Siam', color: '#555555', stripe: '#CF3D55' },
  siam:        { label: 'Siamese rule',                short: 'Siam',          color: '#B3243C', stripe: '#F2EEE6', accent: '#CF3D55' },
  portuguese:  { label: 'Portuguese',                  short: 'Portuguese',    color: '#1E8A4C' },
  dutch:       { label: 'Dutch',                       short: 'Dutch',         color: '#F0801E' },
  partial:     { label: 'Partial British control',     short: 'Partly British', color: '#555555', stripe: '#5B84EA' },
  british:     { label: 'British',                     short: 'British',       color: '#3A62C8' },
  brooke:      { label: 'Brooke Rajahs',               short: 'Brooke Rajahs', color: '#F2C21A' },
  japan:       { label: 'Japanese occupation',         short: 'Japan',         color: '#E0302F' },
  thai:        { label: 'Thai rule (Japanese-backed)', short: 'Thailand',      color: '#B3243C', stripe: '#F2EEE6', stripe2: '#34489E', accent: '#CF3D55' },
  independent: { label: 'Independent',                 short: 'Independent',   color: '#E6E6E6' }
};

/* Each state's "tag" places its coloniser-name tag in the sea:
   at: [lat, lon] of the tag; align: which edge "at" marks ('end' = right edge,
   'start' = left edge, 'middle' = centre); to: the point on the coast the line points to. */

/* Shared border points [latitude, longitude].
   Neighbouring states use the same points so their borders line up.
   Shapes are simplified on purpose — this is a graphic, not a survey map. */
const N = {
  P1: [6.72, 100.17], P2: [6.68, 100.36], P3: [6.42, 100.40], P4: [6.27, 100.18],
  T0: [6.48, 100.65], T1: [6.25, 100.90], T2: [5.82, 101.02], T3: [5.88, 101.32],
  KP1: [5.50, 100.85], K1: [5.58, 100.40], K2: [5.45, 100.55], K3: [5.15, 100.52], K4: [5.12, 100.42],
  KK: [5.30, 101.38], KPP: [4.75, 101.45], PH1: [4.30, 101.38], PPS: [3.80, 101.60],
  PS2: [3.70, 101.30], SB: [3.83, 100.83],
  KT: [6.24, 102.09], KTr: [5.83, 102.55], KT2: [5.30, 102.50], KTP: [4.80, 102.45], KP2: [4.55, 101.90],
  TPc: [4.22, 103.43], TP1: [4.40, 103.05], TP2: [4.60, 102.70],
  PJc: [2.65, 103.60], PJ1: [2.65, 103.20], PJ2: [2.55, 102.85], PJN: [2.62, 102.60],
  PN1: [2.90, 102.40], PNS: [3.05, 101.95], PS1: [3.40, 101.80], PS3: [3.70, 101.70],
  SN1: [2.85, 101.85], SNc: [2.62, 101.72],
  NMc: [2.42, 101.98], NM1: [2.50, 102.15], NM2: [2.45, 102.40], MNJ: [2.35, 102.50],
  MJ1: [2.20, 102.55], MJc: [2.07, 102.55],
  SST: [4.00, 115.60], SS1: [4.60, 115.62], SSc: [4.98, 115.55]
};

// Each period: [start year, ruler, short note]. A period lasts until the next one starts.
const POSTWAR = 'British Military Administration from Sept 1945, then the Malayan Union (1 Apr 1946) and the Federation of Malaya (1 Feb 1948)';
const MERDEKA = 'Merdeka (31 Aug 1957): part of the independent Federation of Malaya';
const THAI = 'Japan hands the state to Thailand (treaty 20 Aug 1943; Thai rule from 18 Oct 1943)';
const TREATY_1909 = 'Anglo-Siamese (Bangkok) Treaty, 10 Mar 1909, passes the state to Britain';

// The Portuguese capture of Melaka, told for the 1511 date and for Melaka while
// it is Portuguese (purple) on the map
const MELAKA_1511 = {
  voice: 'Assets/voice/melaka-1511.mp3',
  subtitles: [
    [0.00, "In the early 1500s, Melaka was one of the world’s great ports,"],
    [4.89, "where traders from China, India, Arabia and Java met to exchange silk, porcelain and spices."],
    [12.40, "Its wealth drew the Portuguese."],
    [15.25, "In 1511, Afonso de Albuquerque arrived with a powerful fleet."],
    [20.40, "Sultan Mahmud Shah’s forces fought fiercely, but in August the city fell."],
    [26.40, "The Portuguese built a great stone fortress, A Famosa, and ruled for 130 years."],
    [33.60, "Today, their legacy lives on in the Porta de Santiago gateway and in Melaka’s Kristang community."]
  ]
};

// The Dutch capture of Melaka, told for the 1641 date and for Melaka in its
// first Dutch period on the map
const MELAKA_1641 = {
  voice: 'Assets/voice/melaka-1641.mp3',
  subtitles: [
    [0.00, "But Portugal’s hold on Melaka would not last."],
    [3.35, "A new power had risen in the East: the Dutch East India Company,"],
    [8.20, "determined to control the region’s rich trade."],
    [11.85, "Joining forces with the Sultanate of Johor, the Dutch laid siege to the city in 1640."],
    [18.25, "After months of hunger, disease and bombardment, Melaka surrendered in January 1641."],
    [25.90, "The Dutch would hold the city for more than 150 years."],
    [30.70, "Their mark can still be seen today in the Stadthuys and Christ Church,"],
    [34.55, "the famous red buildings at the heart of Melaka."]
  ]
};

const STATES = [
  {
    id: 'perlis', name: 'Perlis', label: [6.90, 100.27], small: true,
    tag: { at: [6.85, 99.45], align: 'end', to: [6.55, 100.14] },
    shape: [[N.P1, N.P2, N.P3, N.P4, [6.43, 100.13]]],
    periods: [
      [1500, 'tributary', 'Part of Kedah, which sent the bunga mas to Siam'],
      [1821, 'siam', 'Siam occupies Kedah (Nov 1821); Perlis is split off from Kedah around 1839'],
      [1843, 'tributary', 'Own Raja, Syed Hussain, installed 20 May 1843, under Siamese overlordship'],
      [1909, 'british', TREATY_1909],
      [1941, 'japan', 'Japanese invasion, December 1941'],
      [1943, 'thai', THAI],
      [1945, 'british', POSTWAR],
      [1957, 'independent', MERDEKA]
    ],
    story: 'Perlis was originally the northern territory of the Kingdom of Kedah, but its distinct political identity emerged directly from the aftermath of the 1821 Siamese invasion. Following the submission of the Kedah royal family in 1842, Siam dismantled the unified state of Kedah by splitting Perlis into a separate, loyal vassal principality in 1843, appointing Syed Hussain Jamalullail as the first Raja of Perlis.',
    voice: 'Assets/voice/perlis.mp3',
    subtitles: [
      [0.00, "Perlis was originally the northern territory of the Kingdom of Kedah,"],
      [4.37, "but its distinct political identity emerged directly from the aftermath of the 1821 Siamese invasion."],
      [11.92, "Following the submission of the Kedah royal family in 1842,"],
      [15.99, "Siam dismantled the unified state of Kedah by splitting Perlis into a separate, loyal vassal principality in 1843,"],
      [24.46, "appointing Syed Hussain Jamalullail as the first Raja of Perlis."]
    ]
  },
  {
    id: 'kedah', name: 'Kedah', label: [6.12, 100.66],
    tag: { at: [6.20, 99.45], align: 'end', to: [6.05, 100.31] },
    shape: [
      [N.P4, N.P3, N.P2, N.T0, N.T1, N.T2, N.KP1, N.K2, N.K1, [5.80, 100.37], [6.10, 100.30]],
      [[6.45, 99.68], [6.43, 99.88], [6.30, 99.92], [6.24, 99.75], [6.33, 99.65]] // Langkawi
    ],
    periods: [
      [1500, 'tributary', 'Kedah sultanate, sending the bunga mas (gold and silver trees) to Siam'],
      [1821, 'siam', 'A Siamese army occupies Kedah (12 Nov 1821); the sultan goes into exile'],
      [1842, 'tributary', 'The sultan returns, under Siamese overlordship'],
      [1909, 'british', TREATY_1909],
      [1941, 'japan', 'Alor Setar falls to Japan, 14 Dec 1941'],
      [1943, 'thai', THAI],
      [1945, 'british', POSTWAR],
      [1957, 'independent', MERDEKA]
    ],
    story: 'As one of the oldest sultanates on the Malay Peninsula, Kedah faced constant pressure from Siam and Burma, leading Sultan Abdullah Mukarram Shah to lease Penang Island to Francis Light of the British East India Company in 1786 in exchange for military protection that never truly materialized. This failure left Kedah vulnerable to a brutal Siamese invasion in 1821, which forced the Sultan into exile and placed the state under direct Siamese control until local resistance and diplomacy restored the sultanate in 1842 under strict vassalage.',
    voice: 'Assets/voice/kedah.mp3',
    subtitles: [
      [0.00, "As one of the oldest sultanates on the Malay Peninsula, Kedah faced constant pressure from Siam and Burma,"],
      [7.01, "leading Sultan Abdullah Mukarram Shah to lease Penang Island to Francis Light of the British East India Company in 1786"],
      [15.47, "in exchange for military protection that never truly materialized."],
      [20.40, "This failure left Kedah vulnerable to a brutal Siamese invasion in 1821,"],
      [26.00, "which forced the Sultan into exile and placed the state under direct Siamese control"],
      [31.32, "until local resistance and diplomacy restored the sultanate in 1842 under strict vassalage."]
    ]
  },
  {
    id: 'penang', name: 'Penang', label: [5.20, 100.08], labelAnchor: 'end', small: true,
    tag: { at: [5.45, 99.45], align: 'end', to: [5.40, 100.17] },
    shape: [
      [N.K1, N.K2, N.K3, N.K4, [5.40, 100.40]], // Seberang Perai (mainland)
      [[5.49, 100.22], [5.47, 100.32], [5.36, 100.34], [5.24, 100.29], [5.26, 100.18], [5.40, 100.16]] // island (drawn a little larger so it can be clicked)
    ],
    periods: [
      [1500, 'tributary', 'Part of the Kedah sultanate'],
      [1786, 'british', 'Francis Light raises the British flag, 11 Aug 1786; Province Wellesley added 1800; a Straits Settlement from 1826'],
      [1941, 'japan', 'Evacuated by the British and taken by Japan, about 17 Dec 1941'],
      [1945, 'british', POSTWAR],
      [1957, 'independent', MERDEKA]
    ],
    story: 'Penang’s history diverged entirely from the others in 1786 when the British East India Company established it as a trading post, bypassing Siamese oversight because the Sultan of Kedah claimed independent ownership of the island. It was combined with Seberang Perai (Province Wellesley) in 1800, eventually becoming the capital of the British Straits Settlements in 1826 and serving as the primary colonial staging ground to economically and politically penetrate the surrounding Siamese-influenced Malay states.',
    voice: 'Assets/voice/penang.mp3',
    subtitles: [
      [0.00, "Penang’s history diverged entirely from the others"],
      [3.27, "in 1786 when the British East India Company established it as a trading post,"],
      [9.13, "bypassing Siamese oversight because the Sultan of Kedah claimed independent ownership of the island."],
      [15.68, "It was combined with Seberang Perai (Province Wellesley) in 1800,"],
      [20.47, "eventually becoming the capital of the British Straits Settlements in 1826"],
      [25.35, "and serving as the primary colonial staging ground to economically"],
      [29.25, "and politically penetrate the surrounding Siamese-influenced Malay states."]
    ]
  },
  {
    id: 'perak', name: 'Perak', label: [4.75, 101.00],
    tag: { at: [4.60, 99.45], align: 'end', to: [4.50, 100.62] },
    shape: [[N.K4, N.K3, N.K2, N.KP1, N.T2, N.T3, N.KK, N.KPP, N.PH1, N.PPS, N.PS2, N.SB,
             [3.98, 100.75], [4.23, 100.60], [4.50, 100.62], [4.90, 100.48]]],
    periods: [
      [1500, 'local', 'Malay rule (the Perak sultanate is founded around 1528); the Dutch hold a tin fort on Pangkor 1670–1690'],
      [1874, 'british', 'Pangkor Engagement (20 Jan 1874) puts a British Resident in charge'],
      [1941, 'japan', 'Ipoh falls to Japan, 26 Dec 1941'],
      [1945, 'british', POSTWAR],
      [1957, 'independent', MERDEKA]
    ],
    story: "Perak's wealth was always tin. The Dutch built a fort on Pangkor in 1670 to control it, and Malays destroyed it in 1690. Long Jaafar's 1848 tin strike in Larut set off wars that drew Britain in at Pangkor in 1874. On 2 November 1875 Resident J.W.W. Birch was killed at Pasir Salak on Dato' Maharaja Lela's orders."
  },
  {
    id: 'kelantan', name: 'Kelantan', label: [5.40, 101.95],
    tag: { at: [6.55, 102.75], align: 'start', to: [6.15, 102.32] },
    shape: [[N.T3, [6.05, 101.75], N.KT, [6.20, 102.20], [6.05, 102.38], N.KTr, N.KT2, N.KTP, N.KP2, N.KPP, N.KK]],
    periods: [
      [1500, 'tributary', 'Kelantan sultanate, sending tribute to Siam'],
      [1903, 'siam', 'A Siamese-appointed adviser takes up his post (Anglo-Siamese Declaration, 6 Oct 1902)'],
      [1909, 'british', TREATY_1909],
      [1941, 'japan', 'Japanese troops land at Kota Bharu, 8 Dec 1941'],
      [1943, 'thai', THAI],
      [1945, 'british', POSTWAR],
      [1957, 'independent', MERDEKA]
    ],
    story: 'Kelantan operated as a loose collection of petty chiefdoms until it was unified under Long Yunus in the late 18th century, who established the current royal lineage. To protect itself from regional rivals like Terengganu, Kelantan forged closer ties with Siam, formalizing its tributary status in the early 19th century, though it maintained a high degree of internal autonomy until British advisors were imposed in the early 1900s.',
    voice: 'Assets/voice/kelantan.mp3',
    subtitles: [
      [0.00, "Kelantan operated as a loose collection of petty chiefdoms"],
      [3.94, "until it was unified under Long Yunus in the late 18th century, who established the current royal lineage."],
      [10.73, "To protect itself from regional rivals like Terengganu, Kelantan forged closer ties with Siam,"],
      [17.13, "formalizing its tributary status in the early 19th century, though it maintained a high degree of internal autonomy"],
      [24.13, "until British advisors were imposed in the early 1900s."]
    ]
  },
  {
    id: 'terengganu', name: 'Terengganu', label: [4.92, 102.93], labelSize: 10,
    tag: { at: [5.65, 103.50], align: 'start', to: [5.45, 103.00] },
    shape: [[N.KTr, [5.60, 102.80], [5.33, 103.14], [5.05, 103.35], [4.76, 103.42], N.TPc, N.TP1, N.TP2, N.KTP, N.KT2]],
    periods: [
      [1500, 'tributary', 'Terengganu sultanate; it called its gold flowers to Siam a symbolic gift'],
      [1909, 'partial', 'Passed to Britain by the 1909 treaty, but only a British Agent until 1919'],
      [1919, 'british', 'J.L. Humphreys becomes the first British Adviser'],
      [1941, 'japan', 'Japanese occupation from December 1941'],
      [1943, 'thai', THAI],
      [1945, 'british', POSTWAR],
      [1957, 'independent', MERDEKA]
    ],
    story: 'Terengganu emerged as an independent sultanate in the early 18th century with strong cultural and religious ties to the Islamic world, sending its first bunga mas to Siam in 1781 under Sultan Mansur Syah I. Unlike its western neighbors, Terengganu fiercely maintained that these golden trees were a token of friendship and alliance rather than an acknowledgment of Siamese suzerainty, resisting direct Siamese administrative meddling for over a century.',
    voice: 'Assets/voice/terengganu.mp3',
    subtitles: [
      [0.00, "Terengganu emerged as an independent sultanate in the early 18th century"],
      [4.91, "with strong cultural and religious ties to the Islamic world,"],
      [8.89, "sending its first bunga mas to Siam in 1781 under Sultan Mansur Syah I."],
      [16.22, "Unlike its western neighbors,"],
      [17.95, "Terengganu fiercely maintained that these golden trees were a token of friendship and alliance"],
      [24.17, "rather than an acknowledgment of Siamese suzerainty,"],
      [27.00, "resisting direct Siamese administrative meddling for over a century."]
    ]
  },
  {
    id: 'pahang', name: 'Pahang', label: [3.75, 102.65],
    tag: { at: [3.95, 103.80], align: 'start', to: [3.75, 103.34] },
    shape: [[N.KPP, N.KP2, N.KTP, N.TP2, N.TP1, N.TPc, [3.80, 103.33], [3.49, 103.40], [3.05, 103.45],
             N.PJc, N.PJ1, N.PJ2, N.PJN, N.PN1, N.PNS, N.PS1, N.PS3, N.PPS, N.PH1]],
    periods: [
      [1500, 'local', 'Pahang sultanate (within the Johor realm until 1861)'],
      [1888, 'british', 'A British Resident is accepted after the murder of Goh Hui'],
      [1942, 'japan', 'Japanese occupation from early 1942 (Kuantan falls around the new year)'],
      [1945, 'british', POSTWAR],
      [1957, 'independent', MERDEKA]
    ],
    story: "Pahang resisted longer than its neighbours. Only after Goh Hui, a British subject, was murdered near the palace in 1888 did Sultan Ahmad accept a Resident. From 1891 Dato' Bahaman, Tok Gajah and the young Mat Kilau waged a jungle war, sacking Kuala Lipis in 1892, until they were driven out in 1895."
  },
  {
    id: 'selangor', name: 'Selangor', label: [3.30, 101.10], labelAnchor: 'end', labelOutside: true,
    tag: { at: [3.65, 99.45], align: 'end', to: [3.55, 101.05] },
    shape: [[N.PPS, N.PS3, N.PS1, N.PNS, N.SN1, N.SNc, [3.00, 101.39], [3.34, 101.25], [3.55, 101.05], N.SB, N.PS2]],
    periods: [
      [1500, 'local', 'Malay chiefs (the Bugis-founded Selangor sultanate begins in 1766)'],
      [1874, 'british', 'A British Resident after the Klang War (formally appointed Jan 1875)'],
      [1942, 'japan', 'Kuala Lumpur falls to Japan, 11 Jan 1942'],
      [1945, 'british', POSTWAR],
      [1957, 'independent', MERDEKA]
    ],
    story: 'Bugis nobles founded Selangor, which became a sultanate in 1766. Its tin rush brought thousands of Chinese miners and pitted rival princes against each other in the Klang War. Kapitan Yap Ah Loy rebuilt Kuala Lumpur after it burned. From 1874 British Residents "advised" the Sultan, and KL became capital of the Federated Malay States.'
  },
  {
    id: 'ns', name: 'Negeri Sembilan', label: [2.47, 101.76], labelAnchor: 'end', labelOutside: true,
    tag: { at: [2.85, 99.45], align: 'end', to: [2.62, 101.72] },
    shape: [[N.PNS, N.PN1, N.PJN, N.MNJ, N.NM2, N.NM1, N.NMc, [2.52, 101.80], N.SNc, N.SN1]],
    periods: [
      [1500, 'local', 'A confederation of small Minangkabau chiefdoms'],
      [1874, 'partial', 'Sungai Ujong accepts a British Resident; the other chiefdoms follow one by one'],
      [1895, 'british', 'The chiefdoms are federated as one British-protected state'],
      [1942, 'japan', 'Japanese occupation from January 1942'],
      [1945, 'british', POSTWAR],
      [1957, 'independent', MERDEKA]
    ],
    story: 'The "nine states" were settled by Minangkabau migrants from Sumatra, whose matrilineal Adat Perpatih still shapes local custom. Britain stepped into a tin-fuelled dispute in Sungai Ujong in 1874 and absorbed the neighbouring chiefdoms one by one until they were federated as a single British-protected state in 1895.'
  },
  {
    id: 'melaka', name: 'Melaka', label: [2.02, 102.12], labelAnchor: 'end', small: true,
    tag: { at: [2.10, 99.45], align: 'end', to: [2.22, 102.18] },
    shape: [[N.NMc, N.NM1, N.NM2, N.MNJ, N.MJ1, N.MJc, [2.19, 102.25], [2.30, 102.10]]],
    periods: [
      [1500, 'local', 'The Melaka Sultanate at its height'],
      [1511, 'portuguese', 'Afonso de Albuquerque captures Melaka'],
      [1641, 'dutch', 'The Dutch, with Johor troops, take Melaka on 14 Jan 1641'],
      [1795, 'british', 'British custody during the Napoleonic Wars (Kew Letters)'],
      [1818, 'dutch', 'Returned to the Dutch'],
      [1825, 'british', 'Handed to Britain on 1 Mar 1825 (Anglo-Dutch Treaty, 1824); a Straits Settlement from 1826'],
      [1942, 'japan', 'Falls to Japan around 15 Jan 1942'],
      [1945, 'british', POSTWAR],
      [1957, 'independent', MERDEKA]
    ],
    story: "Melaka's port controlled the spice trade until the Portuguese seized it in 1511. The Dutch, with help from Johor, took it in 1641. Britain held it during the Napoleonic Wars and received it for good in 1824 in exchange for Bencoolen in Sumatra. Inland, the Naning chief Dol Said fought the British in 1831–32.",
    // A different narration for one period, by the year the period starts
    eras: { 1511: MELAKA_1511, 1641: MELAKA_1641 }
  },
  {
    id: 'johor', name: 'Johor', label: [1.95, 103.40],
    tag: { at: [2.30, 104.20], align: 'start', to: [2.20, 103.98] },
    shape: [[N.PJc, [2.43, 103.84], [2.00, 104.10], [1.60, 104.25], [1.38, 104.28], [1.47, 104.00], [1.50, 103.76],
             [1.42, 103.58], [1.27, 103.48], [1.49, 103.36], [1.85, 102.93], [2.00, 102.70],
             N.MJc, N.MJ1, N.MNJ, N.PJN, N.PJ2, N.PJ1]],
    periods: [
      [1500, 'local', 'Part of the Melaka Sultanate, then the Johor sultanate from 1528'],
      [1885, 'partial', 'Treaty of 11 Dec 1885: Britain controls foreign affairs, Johor runs itself'],
      [1914, 'british', 'The Sultan must accept a British General Adviser (12 May 1914)'],
      [1942, 'japan', 'Muar falls 15 Jan 1942; the last British troops leave on 31 Jan'],
      [1945, 'british', POSTWAR],
      [1957, 'independent', MERDEKA]
    ],
    story: "Founded by Melaka's exiled royal family, Johor spent a century fighting Portugal and Aceh before helping the Dutch take Melaka in 1641. In the 1800s Sultan Abu Bakar built Johor Bahru on wealth from Chinese-run gambier and pepper farms. Through diplomacy Johor kept its internal independence until it accepted a British General Adviser in 1914."
  },
  {
    id: 'singapore', name: 'Singapore', label: [1.06, 103.83], small: true,
    tag: { at: [1.00, 104.45], align: 'start', to: [1.32, 104.00] },
    shape: [[[1.40, 103.66], [1.40, 103.92], [1.35, 104.02], [1.27, 103.92], [1.24, 103.75], [1.30, 103.63]]],
    periods: [
      [1500, 'local', 'Part of the Melaka, then Johor-Riau, sultanates'],
      [1819, 'british', 'Raffles opens a trading post (6 Feb 1819); wholly British from 1824; a Straits Settlement from 1826'],
      [1942, 'japan', 'Surrenders to Japan, 15 Feb 1942'],
      [1945, 'british', 'British rule returns (surrender ceremony 12 Sept 1945); a separate Crown colony from 1946'],
      [1963, 'independent', 'Joins Malaysia, 16 Sept 1963 (leaves 9 Aug 1965)']
    ],
    story: 'In 1819 Stamford Raffles exploited a Johor succession dispute, recognising Tengku Hussein as sultan in return for the right to open a trading post. John Crawfurd’s 1824 treaty made the island wholly British, and by 1832 it was the capital of the Straits Settlements. It fell to Japan on 15 February 1942, joined Malaysia in 1963 and left in 1965.'
  },
  {
    id: 'sarawak', name: 'Sarawak', label: [2.35, 113.00],
    tag: { at: [3.50, 111.20], align: 'middle', to: [2.72, 111.75] },
    shape: [[[2.08, 109.64], [1.65, 109.80], [1.35, 110.20], [1.10, 110.55], [1.00, 111.20], [0.95, 111.80],
             [1.25, 112.30], [1.50, 112.90], [1.55, 113.60], [2.00, 114.20], [2.50, 114.60], [3.10, 115.00],
             N.SST, N.SS1, N.SSc, [5.02, 115.10], [4.60, 114.10], [4.40, 113.98], [3.85, 113.70],
             [3.20, 113.05], [2.90, 112.10], [2.60, 111.55], [2.20, 111.25], [1.70, 111.30],
             [1.65, 110.95], [1.70, 110.40], [1.90, 109.95]]],
    periods: [
      [1500, 'local', 'Part of the Brunei Sultanate (Dayak communities inland largely autonomous)'],
      [1841, 'brooke', 'James Brooke granted the Kuching area (24 Sept 1841); Sarawak grows in stages to 1905; a British protectorate from 1888'],
      [1941, 'japan', 'Japan lands at Miri (16 Dec) and takes Kuching (24 Dec 1941)'],
      [1945, 'british', 'British Military Administration; ceded to Britain as a Crown colony, 1 July 1946'],
      [1963, 'independent', 'Joins Malaysia, 16 Sept 1963']
    ],
    story: 'In 1841 James Brooke was given the Kuching area for helping Brunei end a revolt. His family ruled as "White Rajahs" for a century, while the Iban leader Rentap (1853–63) and the Malay Sharif Masahor (1860–62) fought their expansion. Oil struck at Miri in 1910 made Sarawak a prize. After the 1946 cession to Britain, protest ended in Rosli Dhobi’s fatal stabbing of Governor Duncan Stewart in 1949.'
  },
  {
    id: 'sabah', name: 'Sabah', label: [5.35, 117.05],
    tag: { at: [6.85, 118.00], align: 'start', to: [6.05, 117.80] },
    shape: [[N.SSc, [5.30, 115.45], [5.60, 115.70], [5.98, 116.05], [6.40, 116.40], [7.00, 116.75], [6.80, 117.15],
             [6.30, 117.50], [6.05, 117.75], [5.84, 118.12], [5.75, 118.60], [5.35, 119.25], [5.05, 119.10],
             [5.03, 118.40], [4.48, 118.62], [4.25, 117.95], [4.17, 117.70], [4.20, 117.10], [4.30, 116.20],
             [4.25, 115.80], N.SST, N.SS1]],
    periods: [
      [1500, 'local', 'Claimed by the Brunei and Sulu sultanates'],
      [1881, 'british', 'Royal Charter (1 Nov 1881) for the British North Borneo Chartered Company, after the 1877–78 leases/cessions; a protectorate from 1888'],
      [1942, 'japan', 'The Governor surrenders at Sandakan, 19 Jan 1942'],
      [1945, 'british', 'British rule; a Crown colony from 15 July 1946'],
      [1963, 'independent', 'Joins Malaysia, 16 Sept 1963']
    ],
    story: 'Claimed by both Brunei and Sulu, North Borneo was leased or ceded in 1877–78 and run from 1881 by a British chartered company. Mat Salleh fought its taxes until his death in 1900, and the Murut rose at Rundum in 1915. Under Japan came Albert Kwok’s 1943 Jesselton Revolt and the Sandakan death marches, which only six prisoners survived.'
  }
];

// Brunei is shown for context only (not part of Malaysia, not clickable)
const BRUNEI = {
  label: [4.42, 114.55],
  shape: [
    [[4.58, 114.10], [4.95, 114.95], [4.85, 115.03], [4.30, 114.85], [4.00, 114.62], [4.25, 114.25]],
    [[4.98, 115.15], [4.98, 115.35], [4.60, 115.35], [4.62, 115.15]]
  ]
};

/* ARRIVALS BY SEA
   Each time the timeline moves forward past one of these years, a ship flying
   that power's colour sails along the route to the coast of the state.
   route: points [latitude, longitude] in open sea, ending just off the coast.
   (Borneo routes stay east of longitude 108 so they draw correctly.) */
const VOYAGES = [
  { year: 1511, ruler: 'portuguese', to: 'melaka',    route: [[5.7, 99.15], [5.0, 99.75], [4.0, 100.3], [3.0, 100.9], [2.4, 101.6], [2.14, 102.16]] },
  { year: 1641, ruler: 'dutch',      to: 'melaka',    route: [[1.0, 104.5], [1.1, 103.9], [1.15, 103.4], [1.5, 102.9], [1.85, 102.5], [2.12, 102.18]] },
  { year: 1786, ruler: 'british',    to: 'penang',    route: [[5.75, 98.9], [5.5, 99.6], [5.42, 100.06]] },
  { year: 1795, ruler: 'british',    to: 'melaka',    route: [[4.0, 100.3], [3.0, 100.9], [2.4, 101.6], [2.14, 102.16]] },
  { year: 1818, ruler: 'dutch',      to: 'melaka',    route: [[1.15, 103.4], [1.5, 102.9], [1.85, 102.5], [2.12, 102.18]] },
  { year: 1819, ruler: 'british',    to: 'singapore', route: [[2.3, 101.2], [1.8, 101.9], [1.3, 102.8], [1.15, 103.4], [1.22, 103.6]] },
  { year: 1821, ruler: 'siam',       to: 'kedah',     route: [[7.25, 99.9], [6.9, 100.02], [6.5, 100.0], [6.12, 100.22]] },
  { year: 1825, ruler: 'british',    to: 'melaka',    route: [[3.0, 100.9], [2.4, 101.6], [2.14, 102.16]] },
  { year: 1841, ruler: 'brooke',     to: 'sarawak',   route: [[2.7, 108.3], [2.3, 109.0], [2.05, 109.9], [1.85, 110.2]] },
  { year: 1874, ruler: 'british',    to: 'perak',     route: [[5.0, 99.9], [4.6, 100.25], [4.25, 100.5]] },
  { year: 1881, ruler: 'british',    to: 'sabah',     route: [[6.9, 114.9], [6.4, 115.6], [6.02, 115.9]] },
  { year: 1888, ruler: 'british',    to: 'pahang',    route: [[2.4, 104.4], [3.0, 103.9], [3.5, 103.5]] },
  { year: 1909, ruler: 'british',    to: 'kelantan',  route: [[5.0, 103.9], [5.6, 103.2], [6.15, 102.4]] },
  { year: 1941, ruler: 'japan',      to: 'kelantan',  route: [[7.2, 103.2], [6.7, 102.7], [6.24, 102.28]] },
  { year: 1941, ruler: 'japan',      to: 'sarawak',   route: [[5.6, 112.4], [4.9, 113.3], [4.45, 113.85]] },
  { year: 1942, ruler: 'japan',      to: 'sabah',     route: [[6.3, 114.6], [5.6, 115.1], [5.38, 115.32]] },
  { year: 1945, ruler: 'british',    to: 'penang',    route: [[5.75, 98.9], [5.5, 99.6], [5.42, 100.06]] }
];

/* KEY_MOMENTS: the dates under the slider.
   narration: what the voice says when the date is clicked, one subtitle per line.
   States are narrated from their story (or a narration list, if you add one).

   Optional, for later (add to a moment here or to a state above):
     voice: 'Assets/voice/1511.mp3'   a recorded voice to play instead of the
                                      browser's voice. Subtitles are spread over
                                      the recording by length, or give
     subtitles: [[0, 'First line'], [6.5, 'Second line']]
                                      each subtitle with the second it starts
                                      (see Kedah, Perlis, Kelantan, Terengganu, Penang).
     image: { src: 'Assets/history/1511.jpg', caption: '…', credit: '…' }
                                      a picture shown in the panel underneath. */
const KEY_MOMENTS = [
  {
    year: 1511, text: 'Portuguese capture Melaka',
    ...MELAKA_1511,
    narration: MELAKA_1511.subtitles.map(s => s[1])
  },
  {
    year: 1641, text: 'Dutch take Melaka',
    ...MELAKA_1641,
    narration: MELAKA_1641.subtitles.map(s => s[1])
  },
  {
    year: 1786, text: 'British take Penang',
    narration: [
      'On 11 August 1786, Francis Light raised the British flag over Penang.',
      'The Sultan of Kedah allowed it, hoping Britain would protect him from Siam.',
      'That protection never came, but Penang became Britain’s first foothold in the Malay world.'
    ]
  },
  {
    year: 1841, text: 'Brooke family begins rule of Sarawak',
    narration: [
      'In 1841, Brunei made the English adventurer James Brooke Rajah of Sarawak, as a reward for helping to end a revolt.',
      'His family would rule as the White Rajahs for a hundred years.',
      'They pushed Sarawak’s borders outward, and met resistance from leaders such as Rentap.'
    ]
  },
  {
    year: 1874, text: 'Pangkor Treaty brings Perak under British control',
    narration: [
      'In January 1874, British officials and Malay chiefs signed the Pangkor Treaty aboard a ship off the island of Pangkor.',
      'Perak’s sultan now had to accept a British Resident, and follow his advice on everything except Malay religion and custom.',
      'It became the model for British control across the peninsula.'
    ]
  },
  {
    year: 1881, text: 'British company takes over North Borneo (Sabah)',
    narration: [
      'In 1881, the British North Borneo Company received a royal charter to govern the land that is now Sabah.',
      'A trading company now ran the territory, collecting taxes and opening plantations.',
      'Resistance followed, led by Mat Salleh until his death in 1900.'
    ]
  },
  {
    year: 1909, text: 'Siam hands northern states to Britain',
    narration: [
      'In 1909, Britain and Siam signed a treaty in Bangkok.',
      'Without asking the Malay rulers, Siam handed Kedah, Perlis, Kelantan and Terengganu to Britain.',
      'The border drawn that year still divides Malaysia and Thailand today.'
    ]
  },
  {
    year: 1941, text: 'Japanese occupation begins',
    narration: [
      'Just after midnight on 8 December 1941, Japanese troops landed on the beaches of Kota Bharu, in Kelantan.',
      'In ten weeks they swept down the peninsula, and Singapore surrendered on 15 February 1942.',
      'Three and a half years of occupation followed, with hunger, forced labour and fear.'
    ]
  },
  {
    year: 1957, text: 'Merdeka: Malaya becomes independent',
    narration: [
      'On 31 August 1957, at Merdeka Stadium in Kuala Lumpur, Tunku Abdul Rahman raised his hand and called out “Merdeka!” seven times.',
      'After centuries of foreign rule, the Federation of Malaya was independent.',
      'Singapore, Sabah and Sarawak were still British colonies.'
    ]
  },
  {
    year: 1963, text: 'Malaysia is formed with Sabah and Sarawak',
    narration: [
      'On 16 September 1963, Malaya joined with Singapore, Sabah and Sarawak to form Malaysia.',
      'Brunei chose to stay out.',
      'Two years later Singapore left to become a nation of its own, and Malaysia took the shape it has today.'
    ]
  }
];

// Shown before the first key moment
const START_MOMENT = {
  year: 1500, text: 'The Melaka Sultanate controls trade through the Strait of Melaka',
  narration: [
    'Around 1500, Melaka was one of the busiest ports in the world.',
    'Its sultans controlled the narrow strait between Sumatra and the Malay Peninsula, where ships from China, India and Arabia met to trade.'
  ]
};
