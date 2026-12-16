/* =========================================================
   PICTURES, VIDEOS AND READING
   Shown under the story panel by explore.js.

   - PICTURES and VIDEOS: every item once, each with a short name
   - TOPICS: what to show for a date (the latest topic up to the year on screen)
   - STATE_TOPICS: what to show when a state is open, by the year its period starts
   "read" lists Wikipedia article titles exactly as Wikipedia spells them.

   The full list with links is in reports/Pictures and videos by date.md
   ========================================================= */

// src: the saved picture in Assets/history. Without it, the picture loads from Wikimedia.
// file: its file name on Wikimedia Commons, used for the "Wikimedia Commons" link.
// colour: true keeps a map in colour; everything else is shown in black and white.
// Pictures marked CC BY or CC BY-SA must keep their credit.
const PICTURES = {
  melakaMap: {
    src: 'Assets/history/melakaMap.png',
    file: 'Malacca Sultanate en.svg', colour: true,
    caption: 'The Melaka Sultanate, 1402–1511', credit: 'Gunawan Kartapranata, CC BY-SA 3.0'
  },
  capture1511: {
    src: 'Assets/history/capture1511.jpg',
    file: 'Capture of Malacca (1511).jpg',
    caption: 'The capture of Melaka, imagined by an artist around 1839. No picture from 1511 exists.',
    credit: 'Maurício José do Carmo Sendim, public domain'
  },
  fortress: {
    src: 'Assets/history/fortress.jpg',
    file: 'Malacca 1630.jpg',
    caption: 'Plan of the Portuguese fortress of Melaka, 1635', credit: 'António Bocarro, public domain'
  },
  dutchView: {
    src: 'Assets/history/dutchView.jpg',
    file: 'AMH-6772-KB View of Malacca.jpg',
    caption: 'Dutch engraving of Melaka seen from the sea, after 1680', credit: 'Aart Dircksz Oossaan, public domain'
  },
  penang1818: {
    src: 'Assets/history/penang1818.jpg',
    file: 'Penang Museum historical painting P182b.jpg',
    caption: 'Penang, then called Prince of Wales’s Island, painted in 1818', credit: 'Capt. Robert Smith, public domain'
  },
  lightStatue: {
    src: 'Assets/history/lightStatue.jpg',
    file: 'Francis Light Statue - panoramio.jpg',
    caption: 'Statue of Francis Light in George Town',
    credit: 'Alexey Komarov, CC BY 3.0, shown in black and white'
  },
  raffles: {
    src: 'Assets/history/raffles.jpg',
    file: 'George Francis Joseph - Sir Thomas Stamford Bingley Raffles.jpg',
    caption: 'Stamford Raffles, 1817', credit: 'George Francis Joseph, public domain'
  },
  bungaMas: {
    src: 'Assets/history/bungaMas.jpg',
    file: 'Bunga mas to siam, muzium negara.jpg',
    caption: 'A bunga mas, the golden tree sent to Siam, in Muzium Negara',
    credit: 'Chainwit., CC BY-SA 4.0, shown in black and white'
  },
  brooke: {
    src: 'Assets/history/brooke.jpg',
    file: 'Sir James Brooke (1847) by Francis Grant.jpg',
    caption: 'James Brooke, 1847', credit: 'Francis Grant, public domain'
  },
  perakRiver: {
    src: 'Assets/history/perakRiver.jpg',
    file: 'Blue-jackets and marines poling the British expedition up the Perak river, 1876.jpg',
    caption: 'British sailors and marines going up the Perak River, drawn in the 1870s', credit: 'C. R., public domain'
  },
  kl1884: {
    src: 'Assets/history/kl1884.jpg',
    file: 'Panorama of Kuala Lumpur ca. 1884.jpg',
    caption: 'Kuala Lumpur around 1884', credit: 'G.R. Lambert & Co., public domain'
  },
  yapAhLoy: {
    src: 'Assets/history/yapAhLoy.jpg',
    file: 'Yap Ah Loy.jpg',
    caption: 'Yap Ah Loy, the Kapitan who built up Kuala Lumpur', credit: 'Unknown author, public domain'
  },
  matSalleh: {
    src: 'Assets/history/matSalleh.jpg',
    file: 'MatSalleh-Photo.jpg',
    caption: 'Said to be the only photo of Mat Salleh, who is marked with an X', credit: 'Unknown photographer, public domain'
  },
  northBorneoMap: {
    src: 'Assets/history/northBorneoMap.jpg',
    file: 'A map of British North Borneo.jpg', colour: true,
    caption: 'Map of British North Borneo, 1888', credit: 'Edward Stanford Ltd., public domain'
  },
  nsRulers: {
    src: 'Assets/history/nsRulers.jpg',
    file: 'KITLV - 7823 - Lambert & Co., G.R. - Singapore - The Rajas of Negeri Sembilan and their retinue - circa 1900.tif',
    caption: 'Rulers of Negeri Sembilan and their followers, around 1900', credit: 'G.R. Lambert & Co., KITLV, public domain'
  },
  kedahSultan: {
    src: 'Assets/history/kedahSultan.jpg',
    file: 'KITLV - 7249 - Lambert & Co., G.R. - Singapore - The Sultan of Kedah - circa 1890.tif',
    caption: 'Sultan Abdul Hamid Halim of Kedah, around 1890', credit: 'G.R. Lambert & Co., KITLV, public domain'
  },
  malayaMap: {
    src: 'Assets/history/malayaMap.png',
    file: 'British Malaya circa 1922 en.svg', colour: true,
    caption: 'British Malaya around 1922: Straits Settlements, Federated and Unfederated Malay States',
    credit: 'Lilauid, CC BY-SA 4.0'
  },
  klTroops: {
    src: 'Assets/history/klTroops.jpg',
    file: 'Japanese troops mopping up in Kuala Lumpur.jpg',
    caption: 'Japanese troops in Kuala Lumpur, January 1942', credit: 'Imperial War Museums (HU 2776), public domain'
  },
  surrender: {
    src: 'Assets/history/surrender.jpg',
    file: 'Surrender Singapore.jpg',
    caption: 'British officers on their way to surrender Singapore, 15 February 1942',
    credit: 'Imperial War Museums (HU 2781), public domain'
  },
  bachok: {
    src: 'Assets/history/bachok.jpg',
    file: 'Bachok Beach.jpg',
    caption: 'Bachok beach near Kota Bharu in July 1941, five months before the landings', credit: 'E. Cooke-Russell, public domain'
  },
  thaiMap: {
    src: 'Assets/history/thaiMap.png',
    file: 'Thailand in 1943 Japanese Map Detail WWII.png', colour: true, width: 500,
    caption: 'Japanese map of Thailand in 1943', credit: 'Unknown mapmaker, public domain'
  },
  jesselton: {
    src: 'Assets/history/jesselton.jpg',
    file: 'Jesselton revolt Kwok comrades.jpg',
    caption: 'Some of the leaders of the 1943 Jesselton revolt', credit: 'Sabah Archives, public domain'
  },
  unionProtest: {
    src: 'Assets/history/unionProtest.png',
    file: 'Malayan Union protest.png',
    caption: 'Protest against the Malayan Union', credit: 'Unknown photographer, public domain'
  },
  rosliDhoby: {
    src: 'Assets/history/rosliDhoby.jpg',
    file: 'Rosli Dhoby.jpg',
    caption: 'Rosli Dhoby', credit: 'Unknown author, public domain'
  },
  merdeka: {
    src: 'Assets/history/merdeka.jpg',
    file: 'Pengisytiharan Kemerdekaan Tanah Melayu 1957.jpg',
    caption: 'The declaration of independence, 31 August 1957', credit: 'Government of Malaya, public domain'
  },
  malaysiaDay: {
    src: 'Assets/history/malaysiaDay.jpg',
    file: 'Malaysia Day in Singapore 1963.jpg',
    caption: 'Malaysia Day in Singapore, 16 September 1963',
    credit: 'Don Christie, CC BY-SA 4.0, shown in black and white'
  },
  proclamation: {
    src: 'Assets/history/proclamation.jpg',
    file: 'Proclamation Malaysia English version.jpg',
    caption: 'The Proclamation of Malaysia in English', credit: 'Perdana Leadership Foundation Library, public domain'
  }
};

// id: the part of the YouTube link after "v="
const VIDEOS = {
  fullHistory:   { id: 'ARiSn1v2000', title: 'The ENTIRE History of Malaysia in 15 Minutes', by: 'The FULL History', length: '15:14' },
  toppled:       { id: 'dtrSqo0Giqg', title: 'How 1000 Portuguese Soldiers Toppled the Richest Empire in Southeast Asia', by: 'Odd Compass', length: '13:35' },
  fallMalacca:   { id: 'YMOrA-q3X3s', title: 'The Fall of Malacca: How Colonialism Started in Southeast Asia', by: 'Kirby Araullo', length: '19:26' },
  dutch:         { id: 'jtBeeiZEvEE', title: 'Dutch History in Malaysia', by: 'Global Gibbon', length: '7:58' },
  belanda:       { id: 'DNSQ0wMBrWw', title: '446 Tahun Malaysia Dijajah - Part 2: Penjajahan Belanda', by: 'story smile', length: '5:26', note: 'In Malay' },
  melaka1930s:   { id: 'MnKcQXq41wg', title: 'Malacca, Malaysia, 1930s', by: 'Huntley Film Archives', length: '1:04', note: 'Old film' },
  penangKrono:   { id: '9DIDhlXeRdQ', title: 'Kronologi Pendudukan British di Pulau Pinang', by: 'Easy Sejarah', length: '3:15', note: 'In Malay' },
  lightTown:     { id: '0-ThUAuDVlY', title: 'Francis Light & The Founding of George Town, Penang', by: 'Colonial Archive', length: '6:55', note: 'From an old British book' },
  penang1930s:   { id: 'sSn6ynTPFk4', title: 'Penang, Malaysia, 1930s', by: 'Huntley Film Archives', length: '1:23', note: 'Old film' },
  raffles:       { id: 'ID67utDx7rw', title: '1819 - Raffles Journey to Find a New Trading Base', by: 'Singapore Bicentennial', length: '2:00' },
  beforeRaffles: { id: '_PC7pM3DJYQ', title: 'A Thriving Singapore Before Stamford Raffles', by: 'CNA Insider', length: '4:07' },
  kualaKedah:    { id: 'x6daXZ2bc9k', title: 'The Whisper War: The Fall of Kuala Kedah, 1839', by: 'Sabri Zain’s Malayan Chronicles', length: '12:54' },
  perangKedah:   { id: 'aKReSg1qlxM', title: '#DuniaGelapSejarah: Perang Kedah Siam', by: 'Mohd Herman Roslan MHR', length: '4:14', note: 'In Malay' },
  sarawakShort:  { id: 'Q0I0mRXU-5A', title: 'The Kingdom of Sarawak on Borneo – A Short History', by: 'History Hustle', length: '3:22' },
  centenary:     { id: 'v5EWAyQd9jE', title: 'Sarawak Centenary', by: 'British Movietone', length: '2:04', note: 'Newsreel, 1941' },
  pangkor:       { id: 'cjuoITPEyHk', title: 'Perjanjian Pangkor dan Campur Tangan British', by: 'Oh Like That!', length: '3:16' },
  birch:         { id: 'Fi4tjQBWNLg', title: 'Death on the Perak River', by: 'Sabri Zain’s Malayan Chronicles', length: '32:55' },
  klBattle:      { id: 'TxKxc5Dvl84', title: 'The Battle for Kuala Lumpur (1870–1873)', by: 'Sabri Zain’s Malayan Chronicles', length: '40:03' },
  sungeiUjong:   { id: 'Rl0UZBoh7VI', title: 'The Sungei Ujong War, 1875', by: 'Sabri Zain’s Malayan Chronicles', length: '1:00:37' },
  matSalleh:     { id: 'mXSNSzLe_4Q', title: 'Mat Salleh', by: 'Toodia TiVi', length: '1:28', note: 'In Malay' },
  roadSabah:     { id: 'sLRjcVgzpCc', title: 'Sabah and North Borneo, clip from Road to Nationhood', by: 'James Chin', length: '11:38' },
  tookSabah:     { id: 'im_8Gh7BRmk', title: 'How The British Took Sabah!', by: 'Kirby Araullo', length: '20:45' },
  bahaman:       { id: '21Q1-XMZCro', title: 'Perjuangan Dato Bahaman', by: 'Studions Production', length: '14:35', note: 'In Malay' },
  fourProvinces: { id: 'HCJrlBroyz8', title: 'Why Thailand Gave Four Provinces to Britain (1909)', by: 'Far East Archive', length: '1:14' },
  siamSerah:     { id: 'RaSfEhGEmSc', title: 'Kenapa Siam serah Kelantan, Terengganu, Kedah, Perlis kpd British?', by: 'Rihlah Ardi', length: '7:30', note: 'In Malay' },
  britishMalaya: { id: 'nncOcrKpT8E', title: 'British In Malaya', by: 'Sudirman Hj. Rosli', length: '7:13' },
  kl1920s:       { id: '9IY6z4OmkGw', title: 'Views Of Kuala Lumpur (1920–1929)', by: 'British Pathé', length: '10:55', note: 'Old film' },
  invasion:      { id: 'JtDTVB3_gfo', title: 'The First Battle In The Pacific - The Invasion of Malaya 1941 Animated', by: 'Historigraph', length: '13:00' },
  fallSingapore: { id: '7WNGKKl_gc0', title: 'Fall of Singapore Documentary', by: 'DVA Anzac Portal', length: '24:08' },
  campaign:      { id: 'mBKCuHBS-R8', title: 'Malaya Campaign FULL DOCUMENTARY', by: 'Kings and Generals', length: '1:30:11' },
  becameThai:    { id: 'E3s3YvvXXvg', title: 'Malaya Fell in 70 Days in 1942, Then 29% of It Became Thai', by: 'Pin The Past', length: '0:57' },
  occupation:    { id: 'GK_wbked57s', title: 'Life in Malaya under Japanese Occupation, 1941–45', by: 'Penang Heritage Trust', length: '29:16', note: 'Historian’s talk' },
  sandakan:      { id: '5Rri8GblvS4', title: 'Sandakan: March to Oblivion - Episode 1', by: 'War Stories with Mark Felton', length: '31:48', note: 'Upsetting content' },
  reoccupied:    { id: 'MCLjVjWFjxk', title: 'Penang Reoccupied (1945)', by: 'British Pathé', length: '2:28', note: 'Newsreel' },
  malayanUnion:  { id: '0kVVts8AE88', title: 'Malayan Union 1946–1948: Reaksi Orang Melayu dan Sikap British', by: 'Galeri Diraja Tuanku Ja’afar', length: '1:06:22', note: 'Talk in Malay' },
  ceremony:      { id: '9rVfUxVCveo', title: 'Proclamation Of Independence Ceremony - Kuala Lumpur (1957)', by: 'British Pathé', length: '2:15', note: 'Newsreel' },
  merdekaFilm:   { id: 'XmjCOYNtUo8', title: 'Retrospektif: Merdeka for Malaya (1958)', by: 'FINAS Malaysia', length: '34:43', note: 'Official film' },
  pemasyhuran:   { id: 'fratW3FIW54', title: 'Pemasyhuran Malaysia', by: 'Berita RTM', length: '1:09', note: 'The Tunku’s announcement' },
  kelahiran:     { id: 'XpQhDjt1e6s', title: 'Retrospektif: Kelahiran Malaysia (1963)', by: 'FINAS Malaysia', length: '37:17', note: 'Official film' },
  ma63:          { id: 'ubGUbIGRYe8', title: 'CNA’s Malaysia Agreement 1963 (MA63) documentary', by: 'uploaded by James Chin', length: '46:23' }
};

// ---------- By date ----------
const TOPICS = {
  1500: {
    title: 'The Melaka Sultanate',
    text: 'Melaka controlled the narrow strait that ships used between India and China, and grew rich on the trade.',
    pictures: ['melakaMap'], videos: ['fullHistory'],
    read: ['Malacca Sultanate', 'History of Malaysia']
  },
  1511: {
    title: 'Portuguese Melaka',
    text: 'Afonso de Albuquerque took the city, and the Portuguese built the A Famosa fortress to hold it.',
    pictures: ['capture1511', 'fortress'], videos: ['toppled', 'fallMalacca'],
    read: ['Capture of Malacca (1511)', 'Afonso de Albuquerque', 'A Famosa']
  },
  1641: {
    title: 'Dutch Melaka',
    text: 'The Dutch East India Company and Johor besieged the city from August 1640 until the Portuguese surrendered on 14 January 1641.',
    pictures: ['dutchView'], videos: ['dutch', 'belanda', 'melaka1930s'],
    read: ['Siege of Malacca (1640–1641)', 'Dutch Malacca', 'Johor Sultanate']
  },
  1786: {
    title: 'The British in Penang',
    text: 'Francis Light took the island for the East India Company. The Sultan of Kedah expected protection from Siam in return, which never came.',
    pictures: ['penang1818', 'lightStatue'], videos: ['penangKrono', 'lightTown', 'penang1930s'],
    read: ['Francis Light', 'Fort Cornwallis', 'Penang']
  },
  1819: {
    title: 'Raffles in Singapore',
    text: 'Raffles opened a trading post in Singapore. In 1824 Britain and the Netherlands split the region between them, which also gave Melaka to Britain.',
    pictures: ['raffles'], videos: ['raffles', 'beforeRaffles'],
    read: ['1819 Singapore Treaty', 'Stamford Raffles', 'Anglo-Dutch Treaty of 1824']
  },
  1821: {
    title: 'Siam invades Kedah',
    text: 'Northern states sent Siam golden trees, the bunga mas. In 1821 Siam invaded Kedah, and its sultan went into exile.',
    pictures: ['bungaMas'], videos: ['kualaKedah', 'perangKedah'],
    read: ['Siamese invasion of Kedah', 'Bunga mas', 'Kedah Sultanate', 'Burney Treaty']
  },
  1841: {
    title: 'The Brooke Rajahs in Sarawak',
    text: 'James Brooke, an Englishman, was given Sarawak for helping to end a revolt. His family ruled for about a century.',
    pictures: ['brooke'], videos: ['sarawakShort', 'centenary'],
    read: ['James Brooke', 'Raj of Sarawak', 'Rentap']
  },
  1874: {
    title: 'The Pangkor Treaty',
    text: 'Perak had to accept a British Resident. The first one, J.W.W. Birch, was killed in 1875, and the Perak War followed.',
    pictures: ['perakRiver', 'kl1884', 'yapAhLoy'], videos: ['pangkor', 'birch', 'klBattle', 'sungeiUjong'],
    read: ['Pangkor Treaty of 1874', 'James W. W. Birch', 'Perak War', 'Klang War', 'Yap Ah Loy']
  },
  1881: {
    title: 'A British company runs North Borneo',
    text: 'The company ran Sabah for profit. Mat Salleh led the best-known revolt against it.',
    pictures: ['matSalleh', 'northBorneoMap'], videos: ['matSalleh', 'roadSabah', 'tookSabah'],
    read: ['North Borneo Chartered Company', 'North Borneo', 'Mat Salleh Rebellion']
  },
  1888: {
    title: 'Pahang and Negeri Sembilan',
    text: 'Pahang chiefs fought British control from 1891 to 1895. In Negeri Sembilan, smaller states joined under British protection.',
    pictures: ['nsRulers'], videos: ['bahaman'],
    read: ['Pahang Uprising', 'Mat Kilau', 'Negeri Sembilan']
  },
  1909: {
    title: 'Siam hands four states to Britain',
    text: 'Siam signed over Kedah, Perlis, Kelantan and Terengganu. Local revolts followed, including Tok Janggut’s in Kelantan in 1915.',
    pictures: ['kedahSultan', 'malayaMap'], videos: ['fourProvinces', 'siamSerah', 'britishMalaya', 'kl1920s'],
    read: ['Anglo-Siamese Treaty of 1909', 'Tok Janggut', 'Haji Abdul Rahman Limbong', 'British Malaya']
  },
  1941: {
    title: 'The Japanese invasion',
    text: 'Japan landed at Kota Bharu shortly after midnight on 8 December 1941, before the attack on Pearl Harbor. Singapore fell on 15 February 1942.',
    pictures: ['bachok', 'klTroops', 'surrender'], videos: ['invasion', 'fallSingapore', 'campaign'],
    read: ['Battle of Kota Bharu', 'Malayan campaign', 'Fall of Singapore']
  },
  1943: {
    title: 'Life under occupation',
    text: 'In 1943 Japan gave Kedah, Perlis, Kelantan and Terengganu to Thailand. In Sabah, rebels rose in Jesselton, and the Sandakan death marches killed almost all the prisoners there.',
    pictures: ['thaiMap', 'jesselton'], videos: ['becameThai', 'occupation', 'sandakan'],
    read: ['Japanese occupation of Malaya', 'Japanese occupation of British Borneo', 'Si Rat Malai', 'Jesselton revolt', 'Sandakan death marches']
  },
  1945: {
    title: 'After the war',
    text: 'The Malayan Union plan cut the power of the Malay rulers. Protests ended it in 1948. In Sarawak, Rosli Dhoby was hanged for killing the British governor.',
    pictures: ['unionProtest', 'rosliDhoby'], videos: ['reoccupied', 'malayanUnion'],
    read: ['British Military Administration (Malaya)', 'Malayan Union', 'Rosli Dhoby', 'Malayan Emergency']
  },
  1957: {
    title: 'Merdeka',
    text: 'Malaya became independent on 31 August 1957.',
    pictures: ['merdeka'], videos: ['ceremony', 'merdekaFilm'],
    read: ['Malayan Declaration of Independence', 'Tunku Abdul Rahman', 'Independence Stadium (Malaysia)']
  },
  1963: {
    title: 'Malaysia is formed',
    text: 'Malaya, Singapore, Sabah and Sarawak became Malaysia on 16 September 1963.',
    pictures: ['malaysiaDay', 'proclamation'], videos: ['pemasyhuran', 'kelahiran', 'ma63'],
    read: ['Malaysia Agreement', 'Proclamation of Malaysia', 'Malaysia Day']
  }
};

// ---------- By state ----------
// Sets that several states share
const TREATY_VIDEOS = ['fourProvinces', 'siamSerah'];
const INVASION = {
  pictures: ['klTroops'], videos: ['invasion', 'occupation'],
  read: ['Malayan campaign', 'Japanese occupation of Malaya']
};
const THAI_YEARS = {
  pictures: ['thaiMap'], videos: ['becameThai', 'occupation'],
  read: ['Si Rat Malai', 'Japanese occupation of Malaya']
};
const AFTER_WAR = {
  pictures: ['unionProtest'], videos: ['malayanUnion'],
  read: ['British Military Administration (Malaya)', 'Malayan Union', 'Federation of Malaya', 'Malayan Emergency']
};

// The year is the start of the period in data.js
const STATE_TOPICS = {
  perlis: {
    1500: { pictures: ['bungaMas'], videos: [], read: ['Perlis', 'Kedah Sultanate', 'Bunga mas'] },
    1821: { pictures: ['bungaMas'], videos: ['kualaKedah', 'perangKedah'], read: ['Siamese invasion of Kedah', 'Perlis'] },
    1843: { pictures: ['bungaMas'], videos: ['perangKedah'], read: ['Perlis', 'Bunga mas'] },
    1909: { pictures: ['malayaMap'], videos: TREATY_VIDEOS, read: ['Anglo-Siamese Treaty of 1909', 'Perlis', 'Unfederated Malay States'] },
    1941: INVASION, 1943: THAI_YEARS, 1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  kedah: {
    1500: { pictures: ['bungaMas'], videos: [], read: ['Kedah Sultanate', 'Bunga mas'] },
    1821: { pictures: ['bungaMas'], videos: ['kualaKedah', 'perangKedah'], read: ['Siamese invasion of Kedah', 'Burney Treaty', 'Kedah Sultanate'] },
    1842: { pictures: ['kedahSultan', 'bungaMas'], videos: ['perangKedah'], read: ['Kedah Sultanate', 'Bunga mas'] },
    1909: { pictures: ['kedahSultan', 'malayaMap'], videos: TREATY_VIDEOS, read: ['Anglo-Siamese Treaty of 1909', 'Unfederated Malay States'] },
    1941: INVASION, 1943: THAI_YEARS, 1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  penang: {
    1500: { pictures: [], videos: [], read: ['Penang', 'Kedah Sultanate'] },
    1786: { pictures: ['penang1818', 'lightStatue'], videos: ['penangKrono', 'lightTown', 'penang1930s'], read: ['Francis Light', 'Fort Cornwallis', 'Penang', 'Straits Settlements'] },
    1941: INVASION,
    1945: { pictures: ['unionProtest'], videos: ['reoccupied', 'malayanUnion'], read: AFTER_WAR.read },
    1957: TOPICS[1957]
  },
  perak: {
    1500: { pictures: ['melakaMap'], videos: [], read: ['Sultan of Perak', 'Malacca Sultanate'] },
    1874: { pictures: ['perakRiver', 'malayaMap'], videos: ['pangkor', 'birch'], read: ['Pangkor Treaty of 1874', 'James W. W. Birch', 'Perak War', 'Federated Malay States'] },
    1941: INVASION, 1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  kelantan: {
    1500: { pictures: ['bungaMas'], videos: [], read: ['Kelantan', 'Bunga mas'] },
    1903: { pictures: ['bungaMas'], videos: TREATY_VIDEOS, read: ['Kelantan', 'Anglo-Siamese Treaty of 1909'] },
    1909: { pictures: ['malayaMap'], videos: TREATY_VIDEOS, read: ['Anglo-Siamese Treaty of 1909', 'Tok Janggut', 'Unfederated Malay States'] },
    1941: { pictures: ['bachok'], videos: ['invasion', 'campaign'], read: ['Battle of Kota Bharu', 'Malayan campaign'] },
    1943: THAI_YEARS, 1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  terengganu: {
    1500: { pictures: ['bungaMas'], videos: [], read: ['Terengganu', 'Bunga mas'] },
    1909: { pictures: ['malayaMap'], videos: TREATY_VIDEOS, read: ['Anglo-Siamese Treaty of 1909', 'Terengganu'] },
    1919: { pictures: ['malayaMap'], videos: ['britishMalaya'], read: ['Haji Abdul Rahman Limbong', 'Unfederated Malay States', 'Terengganu'] },
    1941: INVASION, 1943: THAI_YEARS, 1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  pahang: {
    1500: { pictures: ['melakaMap'], videos: [], read: ['Old Pahang kingdom', 'Pahang Sultanate'] },
    1888: { pictures: ['malayaMap'], videos: ['bahaman'], read: ['Pahang Uprising', 'Mat Kilau', 'Federated Malay States'] },
    1942: INVASION, 1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  selangor: {
    1500: { pictures: ['melakaMap'], videos: ['klBattle'], read: ['Selangor', 'Klang War'] },
    1874: { pictures: ['kl1884', 'yapAhLoy', 'malayaMap'], videos: ['klBattle', 'kl1920s'], read: ['Klang War', 'Yap Ah Loy', 'Federated Malay States'] },
    1942: INVASION, 1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  ns: {
    1500: { pictures: ['melakaMap'], videos: [], read: ['Negeri Sembilan'] },
    1874: { pictures: ['nsRulers'], videos: ['sungeiUjong'], read: ['Negeri Sembilan', 'Perak War'] },
    1895: { pictures: ['nsRulers', 'malayaMap'], videos: ['britishMalaya'], read: ['Negeri Sembilan', 'Federated Malay States'] },
    1942: INVASION, 1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  melaka: {
    1500: TOPICS[1500], 1511: TOPICS[1511], 1641: TOPICS[1641],
    1795: { pictures: ['dutchView'], videos: ['dutch'], read: ['Kew Letters', 'Dutch Malacca'] },
    1818: { pictures: ['dutchView'], videos: ['dutch', 'belanda'], read: ['Dutch Malacca', 'Anglo-Dutch Treaty of 1824'] },
    1825: { pictures: ['malayaMap'], videos: ['melaka1930s', 'britishMalaya'], read: ['Anglo-Dutch Treaty of 1824', 'Naning War', 'Straits Settlements'] },
    1942: INVASION, 1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  johor: {
    1500: { pictures: ['melakaMap'], videos: [], read: ['Johor Sultanate', 'Malacca Sultanate'] },
    1885: { pictures: [], videos: ['britishMalaya'], read: ['Abu Bakar of Johor', 'Johor'] },
    1914: { pictures: ['malayaMap'], videos: ['britishMalaya'], read: ['Johor', 'Unfederated Malay States'] },
    1942: { pictures: ['klTroops'], videos: ['invasion', 'campaign'], read: ['Battle of Muar', 'Malayan campaign', 'Japanese occupation of Malaya'] },
    1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  singapore: {
    1500: { pictures: ['melakaMap'], videos: ['beforeRaffles'], read: ['Kingdom of Singapura', 'Johor Sultanate'] },
    1819: { pictures: ['raffles', 'malayaMap'], videos: ['raffles', 'beforeRaffles'], read: ['1819 Singapore Treaty', 'Stamford Raffles', 'Anglo-Dutch Treaty of 1824', 'Straits Settlements'] },
    1942: { pictures: ['surrender'], videos: ['fallSingapore', 'campaign'], read: ['Fall of Singapore', 'Japanese occupation of Singapore'] },
    1945: { pictures: [], videos: [], read: ['Colony of Singapore', 'Malayan Emergency'] },
    1963: { pictures: ['malaysiaDay', 'proclamation'], videos: ['pemasyhuran', 'kelahiran', 'ma63'], read: ['Malaysia Agreement', 'State of Singapore (Malaysia)'] }
  },
  sarawak: {
    1500: { pictures: [], videos: ['sarawakShort'], read: ['Sultanate of Brunei (1368–1888)'] },
    1841: TOPICS[1841],
    1941: { pictures: [], videos: [], read: ['Japanese occupation of British Borneo'] },
    1945: { pictures: ['rosliDhoby'], videos: ['sarawakShort'], read: ['Rosli Dhoby', 'Crown Colony of Sarawak'] },
    1963: TOPICS[1963]
  },
  sabah: {
    1500: { pictures: [], videos: ['tookSabah'], read: ['Sultanate of Brunei (1368–1888)', 'Sultanate of Sulu'] },
    1881: TOPICS[1881],
    1942: { pictures: ['jesselton'], videos: ['sandakan'], read: ['Jesselton revolt', 'Sandakan death marches', 'Japanese occupation of British Borneo'] },
    1945: { pictures: ['northBorneoMap'], videos: ['roadSabah'], read: ['Crown Colony of North Borneo', 'North Borneo'] },
    1963: TOPICS[1963]
  }
};

// Where a picture loads from, and its page on Wikimedia Commons
function pictureUrl(p) {
  return p.src ||
    `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(p.file)}?width=${p.width || 960}`;
}

function picturePage(p) {
  return `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(p.file.replace(/ /g, '_'))}`;
}
