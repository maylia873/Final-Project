/* =========================================================
   LIFE IN EACH ERA
   Shown beside a state's story: how it was ruled, work and daily life,
   and what the era left behind.

   - FACTS: one set for each kind of rule. "want" is what the power came for.
   - STATE_FACTS: which set a state uses in a period, where the usual one
     for its ruler (RULER_FACTS) doesn't fit.
   The Korean versions are in korean.js under 'fact:…'.
   ========================================================= */

const FACTS = {
  malay: {
    rule: 'A sultan ruled with his chiefs, who controlled the rivers and collected taxes.',
    life: 'People fished, grew rice, and traded tin, gold and forest goods along the rivers.',
    left: 'The Malay rulers. Nine states still have their own royal family today.'
  },
  tributary: {
    want: 'Every three years Siam expected the bunga mas, two small trees of gold and silver, with weapons and other gifts.',
    rule: 'The Malay sultan ruled at home. The governor of Ligor watched over the northern states for Siam.',
    life: 'People grew rice, fished, and traded with passing ships.',
    left: 'A question people still argue about: was the bunga mas a tribute, or a gift between friends?',
    source: ['Universiti Malaysia Pahang', 'https://news.umpsa.edu.my/print/pdf/node/7990']
  },
  melaka: {
    rule: 'The sultan ruled with written laws, the Undang-Undang Melaka, and a separate code for ships and trade.',
    life: 'Merchants from China, India, Arabia and Java lived and traded here.',
    left: 'Malay became the shared language of trade, and Islam spread from the port across the region.',
    source: ['OpenStax World History', 'https://openstax.org/books/world-history-volume-2/pages/2-2-the-malacca-sultanate']
  },
  borneo: {
    rule: 'The sultans of Brunei and Sulu claimed the coasts. Inland, communities followed their own leaders and customs.',
    life: 'People farmed hill rice, lived in longhouses and river villages, and traded forest goods.'
  },
  portuguese: {
    want: 'Control of the spice trade and of the strait.',
    rule: 'From inside the walls of A Famosa, with ships patrolling the strait.',
    life: 'Many Asian traders moved to other ports, such as Johor, and Melaka’s trade shrank.',
    left: 'The Porta de Santiago gate, the Kristang community and its language, and Malay words such as almari, a cupboard.',
    source: ['National Library Singapore, BiblioAsia', 'https://biblioasia.nlb.gov.sg/vol-19/issue-1/apr-jun-2023/portuguese-legacy-southeast-asia']
  },
  dutch: {
    want: 'Tin, and control of trade in the strait. The company made treaties with tin-rich states such as Perak.',
    rule: 'By the Dutch East India Company, from the Stadthuys, its town hall.',
    life: 'The company wanted to control all trade, and the port grew quieter.',
    left: 'The Stadthuys and Christ Church, now part of a UNESCO World Heritage Site.',
    source: ['Atlas of Mutual Heritage', 'https://www.atlasofmutualheritage.nl/page/3852/melaka']
  },
  siam: {
    want: 'Obedience. Siam said the sultan had failed to send the bunga mas.',
    rule: 'By the governor of Ligor, who had led the invasion.',
    life: 'Thousands of people fled to Penang and the land across from it. Others rose up against Siam in the 1830s.',
    left: 'A smaller Kedah, with Perlis as a state of its own.',
    source: ['Journal of the Siam Society', 'https://thesiamsociety.org/wp-content/uploads/1971/03/JSS_059_1g_SharomAhmat_KedahSiamRelations.pdf']
  },
  siamAdviser: {
    want: 'A firmer hold on Kelantan, as Britain took more interest in the state.',
    rule: 'The Raja stayed on the throne, but an adviser chosen by Siam, W.A. Graham, guided the government.',
    source: ['Journal of the Siam Society', 'https://thesiamsociety.org/wp-content/uploads/1984/03/JSS_072_0g_KobkuaSuwannathatPian_1903SiameseKelantanTreaty.pdf']
  },
  straits: {
    want: 'Safe ports on the sea route between India and China.',
    rule: 'Directly, first by the East India Company. The three ports became the Straits Settlements in 1826 and a Crown colony in 1867.',
    life: 'Traders and workers came from China, India and the islands nearby, and many stayed.',
    left: 'Port cities of many peoples. The old centres of George Town and Melaka are a UNESCO World Heritage Site.',
    source: ['National Library Singapore, Infopedia', 'https://eresources.nlb.gov.sg/infopedia/articles/SIP_2014-07-30_084623.html']
  },
  melakaCustody: {
    want: 'To keep Melaka away from France while war went on in Europe.',
    rule: 'By British officials, who held the town until it could go back to the Dutch.',
    left: 'The British tore down most of the A Famosa fortress. One gate was left standing.'
  },
  british: {
    want: 'Tin, and later rubber. Malaya became the world’s largest exporter of both.',
    rule: 'Through British Residents and Advisers. The sultans kept their say over Malay religion and custom.',
    life: 'Chinese migrants worked the tin mines, and Indian migrants tapped rubber on the estates. Malays were about 63% of the people in 1901, and just under half by 1931.',
    left: 'Railways, English-language schools, and a country of many peoples.',
    source: ['Economic History of Malaya', 'https://www.ehm.my/publications/articles/malayas-early-20th-century-population-change']
  },
  terengganuAgent: {
    want: 'Control of Terengganu’s dealings with other countries, after the 1909 treaty with Siam.',
    rule: 'The sultan kept ruling, and gave the state a written constitution in 1911. Britain sent only an Agent.',
    left: 'One of the first written constitutions of any Malay state, after Johor’s.'
  },
  johorTreaty: {
    want: 'Control of Johor’s dealings with other countries.',
    rule: 'The sultan ruled at home. In 1895 he gave Johor the first written constitution of any Malay state.',
    life: 'Chinese farmers grew pepper and gambier, which paid for the new capital, Johor Bahru.',
    left: 'The constitution, and a state that kept its own army and government longer than its neighbours.'
  },
  company: {
    want: 'Profit, from timber, tobacco and later rubber.',
    rule: 'By a company board in London, which raised money from a poll tax and opium sales.',
    life: 'Chinese workers were brought to the estates on contract, often in harsh conditions.',
    left: 'The railway from Jesselton, now Kota Kinabalu, into the interior.',
    source: ['Journal of Asian Studies, Cambridge', 'https://www.cambridge.org/core/journals/journal-of-asian-studies/article/state-of-north-borneo-18811946/86CBCC29A7365BE05CB425015E7D9CB8']
  },
  brooke: {
    want: 'A kingdom for one family. James Brooke took the title of Rajah.',
    rule: 'By the Rajah, with a few officers and local chiefs. A General Council first met in 1867.',
    life: 'In 1901, more than 1,100 Foochow settlers came from China to farm at Sibu.',
    left: 'The state assembly, which grew from that council and is the oldest in Malaysia.',
    source: ['Sarawak Tribune', 'https://www.sarawaktribune.com/9-formation-of-the-general-council/']
  },
  japan: {
    want: 'Malaya’s rubber and tin.',
    rule: 'By the army. Its military police, the Kempeitai, were widely feared.',
    life: 'Rice ran short, so people grew tapioca and sweet potatoes. Japanese “banana money” lost almost all its value. Around 75,000 workers were taken from Malaya to build the Burma–Thailand railway.',
    left: 'Trust in British protection was broken, and more people wanted to rule themselves.',
    source: ['Australian Department of Veterans’ Affairs', 'https://anzacportal.dva.gov.au/wars-and-missions/ww2/pows/burma-thailand-railway/prisoners']
  },
  japanBorneo: {
    want: 'The oil of Borneo.',
    rule: 'By the army. Its military police, the Kempeitai, were widely feared.',
    life: 'Food and medicine ran short. Prisoners of war and civilians were held in camps such as Batu Lintang and Sandakan.',
    left: 'Trust in British protection was broken, and towns lay in ruins.'
  },
  thai: {
    want: 'The four states that Siam had signed away in 1909.',
    rule: 'By Thai commissioners from 18 October 1943, though Japanese troops and military police stayed.',
    life: 'The post and other services passed to Thai offices, while wartime shortages went on.',
    left: 'The states went back to British control in September 1945.',
    source: ['Syonan Shimbun, 20 October 1943', 'https://eresources.nlb.gov.sg/newspapers/digitised/issue/syonantimes19431020-1']
  },
  postwar: {
    want: 'Britain wanted one central government. Malays wanted their rulers’ powers back, and soon independence.',
    rule: 'By the army until 1946, then under the Malayan Union, then the Federation of Malaya from 1948.',
    life: 'During the Emergency (1948–1960), about half a million people were moved into guarded New Villages.',
    left: 'Political parties, and a first national election in 1955, won by the Alliance led by Tunku Abdul Rahman.',
    source: ['Imperial War Museums', 'https://www.iwm.org.uk/history/cold-war/end-of-empire/malayan-emergency']
  },
  crownColony: {
    rule: 'By a British governor, as a Crown colony.',
    life: 'People rebuilt their towns and lives after the war.',
    left: 'In 1962, the Cobbold Commission asked people in Sarawak and North Borneo about joining Malaysia.'
  },
  singaporeColony: {
    rule: 'By a British governor, as a colony apart from Malaya. From 1959 it governed itself.',
    left: 'In 1962, Singapore voted on how it would join Malaysia.'
  },
  independent: {
    rule: 'By an elected parliament, with a king, the Yang di-Pertuan Agong, chosen for five years from among the nine Malay rulers.',
    life: 'Malay became the national language, and many Chinese and Indian residents gained citizenship.',
    left: 'The constitution, drafted by the Reid Commission and still in use today.',
    source: ['The Star', 'https://www.thestar.com.my/news/nation/2024/07/20/how-malaysia-elects-the-king']
  },
  borneoStates: {
    rule: 'As part of Malaysia, with extra rights of its own, such as control over who may move there.',
    left: 'Malaysia Day, 16 September, is now a national holiday.'
  },
  singaporeState: {
    rule: 'As a state of Malaysia with its own government, until it left on 9 August 1965.',
    left: 'Two neighbouring countries that share much of their history, food and families.'
  }
};

const RULER_FACTS = {
  local: 'malay', tributary: 'tributary', siam: 'siam', portuguese: 'portuguese', dutch: 'dutch',
  partial: 'british', british: 'british', brooke: 'brooke', japan: 'japan', thai: 'thai', independent: 'independent'
};

const STATE_FACTS = {
  'melaka-1500': 'melaka', 'sarawak-1500': 'borneo', 'sabah-1500': 'borneo',
  'kelantan-1903': 'siamAdviser', 'terengganu-1909': 'terengganuAgent', 'johor-1885': 'johorTreaty',
  'penang-1786': 'straits', 'singapore-1819': 'straits', 'melaka-1825': 'straits', 'melaka-1795': 'melakaCustody',
  'sabah-1881': 'company', 'sarawak-1941': 'japanBorneo', 'sabah-1942': 'japanBorneo',
  'sarawak-1945': 'crownColony', 'sabah-1945': 'crownColony', 'singapore-1945': 'singaporeColony',
  'sarawak-1963': 'borneoStates', 'sabah-1963': 'borneoStates', 'singapore-1963': 'singaporeState'
};

// The name of the set of facts for a state in the period starting in a year
function factsName(state, from, ruler) {
  if (from === 1945 && !STATE_FACTS[`${state.id}-${from}`]) return 'postwar';
  return STATE_FACTS[`${state.id}-${from}`] || RULER_FACTS[ruler];
}
