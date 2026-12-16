/* =========================================================
   PICTURES, VIDEOS AND READING
   Shown under the story panel by explore.js.

   - PICTURES and VIDEOS: every item once, each with a short name
   - TOPICS: what to show for a date (the latest topic up to the year on screen)
   - STATE_TOPICS: what to show when a state is open, by the year its period starts
   "read" lists Wikipedia article titles exactly as Wikipedia spells them.

   The full list with links is in reports/Pictures and videos by date.md
   ========================================================= */

// src: the picture itself, saved in Assets/history or loaded from Wikimedia.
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
  },

  // ---------- For one state in one period ----------
  perlisHills: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/a/a2/Limestone_formations_in_Perlis.jpg',
    file: 'Limestone formations in Perlis.jpg',
    caption: 'Limestone hills in Perlis, once the northern edge of Kedah',
    credit: 'Nicolai Bangsgaard, CC BY 2.0, shown in black and white'
  },
  rama2: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/King_Rama_II_of_Siam_%28Naphalai%29_Portrait.jpg/960px-King_Rama_II_of_Siam_%28Naphalai%29_Portrait.jpg',
    file: 'King Rama II of Siam (Naphalai) Portrait.jpg',
    caption: 'King Rama II of Siam, whose army invaded Kedah in 1821',
    credit: 'Unknown painter, public domain'
  },
  rama3: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/King_Rama_III_of_Siam_%28Nangklao%29_Portrait_2.jpg/960px-King_Rama_III_of_Siam_%28Nangklao%29_Portrait_2.jpg',
    file: 'King Rama III of Siam (Nangklao) Portrait 2.jpg',
    caption: 'King Rama III of Siam, who ruled when Perlis was split from Kedah',
    credit: 'Unknown painter, public domain'
  },
  alwiMosque: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Masjid_Syed_Alwi.JPG/960px-Masjid_Syed_Alwi.JPG',
    file: 'Masjid Syed Alwi.JPG',
    caption: 'Alwi Mosque in Kangar, built in 1931–33 while Perlis was under Britain',
    credit: 'Jensennbj, CC BY-SA 4.0, shown in black and white'
  },
  yamashita: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Tomoyuki_yamashita_malaya.png/960px-Tomoyuki_yamashita_malaya.png',
    file: 'Tomoyuki yamashita malaya.png',
    caption: 'General Yamashita Tomoyuki, who led the Japanese invasion of Malaya, December 1941',
    credit: 'Unknown photographer, public domain'
  },
  fourStatesMap: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/c/cd/Sirat_Malai_and_Malaya.png',
    file: 'Sirat Malai and Malaya.png', colour: true,
    caption: 'The four states under Thai rule from 1943 to 1945, in red',
    credit: 'Shoshui, CC BY-SA 3.0'
  },
  perlisRaja: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/e/ed/CO_1069-504-18_%287893276430%29.jpg',
    file: 'CO 1069-504-18 (7893276430).jpg',
    caption: 'The Raja of Perlis signs the Federation of Malaya Agreement, 21 January 1948',
    credit: 'The National Archives UK (CO 1069/504), no known restrictions'
  },
  perlisStamp: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/7/7c/Stamp_of_Perlis_-_1957_-_Colnect_709701_-_Ricefield.jpeg',
    file: 'Stamp of Perlis - 1957 - Colnect 709701 - Ricefield.jpeg', colour: true,
    caption: 'Stamp of Perlis showing a rice field, 1957',
    credit: 'Post of Perlis, public domain'
  },
  bujang: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Bujang_valley.jpg/960px-Bujang_valley.jpg',
    file: 'Bujang valley.jpg',
    caption: 'Ruins of an ancient temple in the Bujang Valley, a trading centre in Kedah long before the sultanate',
    credit: 'Imhadi, public domain'
  },
  kualaKedahFort: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Kuala_Kedah.jpg/960px-Kuala_Kedah.jpg',
    file: 'Kuala Kedah.jpg',
    caption: 'The old fort at Kuala Kedah, guarding the river that the Siamese fleet sailed into in 1821',
    credit: 'Marufish, CC BY-SA 2.0, shown in black and white'
  },
  zahirMosque: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Masjid_zahir%2C_alor_setar.jpg/960px-Masjid_zahir%2C_alor_setar.jpg',
    file: 'Masjid zahir, alor setar.jpg',
    caption: 'Zahir Mosque in Alor Setar, built in 1912',
    credit: 'Ecoblueprint, CC BY 2.0, shown in black and white'
  },
  blenheims: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Bristol_Blenheims_62_Squadron_Singapore_Feb_1941.jpg/960px-Bristol_Blenheims_62_Squadron_Singapore_Feb_1941.jpg',
    file: 'Bristol Blenheims 62 Squadron Singapore Feb 1941.jpg',
    caption: 'British bombers in February 1941, before flying north to their new base at Alor Setar',
    credit: 'British Government, public domain'
  },
  badlishah: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/0/0c/Stamp_of_Kedah_-_1950_-_Colnect_473048_-_Sultan_Tengku_Badlishah.jpeg',
    file: 'Stamp of Kedah - 1950 - Colnect 473048 - Sultan Tengku Badlishah.jpeg', colour: true,
    caption: 'Sultan Badlishah on a stamp of Kedah, 1950',
    credit: 'Post of Kedah, public domain'
  },
  kedahStamp: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/9/9d/Stamp_of_Kedah_-_1957_-_Colnect_398952_-_Copra_-_Sultan_Tengku_Badlishah.jpeg',
    file: 'Stamp of Kedah - 1957 - Colnect 398952 - Copra - Sultan Tengku Badlishah.jpeg', colour: true,
    caption: 'Stamp of Kedah, 1957, the year Malaya became independent',
    credit: 'Post of Kedah, public domain'
  },
  straitMap: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/AMH-5526-NA_Map_of_Sumatra_and_the_Malacca_Straits.jpg/960px-AMH-5526-NA_Map_of_Sumatra_and_the_Malacca_Straits.jpg',
    file: 'AMH-5526-NA Map of Sumatra and the Malacca Straits.jpg', colour: true,
    caption: 'Dutch chart of the Strait of Melaka, 1700s',
    credit: 'Unknown mapmaker, public domain'
  },
  beachStreet: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/KITLV_-_80026_-_Kleingrothe%2C_C.J._-_Medan_-_Beach_Street_in_Penang_-_circa_1910.tif/lossy-page1-960px-KITLV_-_80026_-_Kleingrothe%2C_C.J._-_Medan_-_Beach_Street_in_Penang_-_circa_1910.tif.jpg',
    file: 'KITLV - 80026 - Kleingrothe, C.J. - Medan - Beach Street in Penang - circa 1910.tif',
    caption: 'Beach Street in George Town, around 1910',
    credit: 'C.J. Kleingrothe, KITLV, public domain'
  },
  penangRuins: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/eb/Aftermath_of_the_bombing_of_Penang%2C_1942_05.jpg/960px-Aftermath_of_the_bombing_of_Penang%2C_1942_05.jpg',
    file: 'Aftermath of the bombing of Penang, 1942 05.jpg',
    caption: 'George Town in ruins after the Japanese bombing of December 1941',
    credit: 'James Tait, public domain'
  },
  penangBombs: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/5/5e/Japanese_bombing_of_Penang.jpg',
    file: 'Japanese bombing of Penang.jpg',
    caption: 'Penang seen from a Japanese bomber, 11 December 1941',
    credit: 'Unknown photographer, public domain'
  },
  royalMarines: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Royal_Marines_marching_after_British_re-occupied_Penang%2C_3_September_1945.png/960px-Royal_Marines_marching_after_British_re-occupied_Penang%2C_3_September_1945.png',
    file: 'Royal Marines marching after British re-occupied Penang, 3 September 1945.png',
    caption: 'Royal Marines march through Penang as the British return, 3 September 1945',
    credit: 'Lt C. Trusler, CC0'
  },
  penangStamp: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/6/63/Stamp_of_Penang_-_1957_-_Colnect_533857_-_Copra.jpeg',
    file: 'Stamp of Penang - 1957 - Colnect 533857 - Copra.jpeg', colour: true,
    caption: 'Stamp of Penang with Queen Elizabeth II, 1957, the year British rule ended',
    credit: 'Post of Penang, public domain'
  },
  dutchFort: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Dutch_Fort_Pulau_Pangkor_2007_024_pano.jpg/960px-Dutch_Fort_Pulau_Pangkor_2007_024_pano.jpg',
    file: 'Dutch Fort Pulau Pangkor 2007 024 pano.jpg',
    caption: 'Ruins of the Dutch tin fort on Pangkor Island',
    credit: 'Gryffindor, public domain'
  },
  birch: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/a/a0/JWWbirch.jpg',
    file: 'JWWbirch.jpg',
    caption: 'J.W.W. Birch, the first British Resident of Perak, killed in 1875',
    credit: 'Unknown photographer, public domain'
  },
  tinMine: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/KITLV_-_79980_-_Kleingrothe%2C_C.J._-_Medan_-_Tin_mine_at_Tronoh_in_Ipoh%2C_Malaysia_-_circa_1910.tif/lossy-page1-960px-KITLV_-_79980_-_Kleingrothe%2C_C.J._-_Medan_-_Tin_mine_at_Tronoh_in_Ipoh%2C_Malaysia_-_circa_1910.tif.jpg',
    file: 'KITLV - 79980 - Kleingrothe, C.J. - Medan - Tin mine at Tronoh in Ipoh, Malaysia - circa 1910.tif',
    caption: 'Tin mine at Tronoh, near Ipoh, around 1910',
    credit: 'C.J. Kleingrothe, KITLV, public domain'
  },
  mailTrain: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/KITLV_-_80001_-_Kleingrothe%2C_C.J._-_Medan_-_Mail_train_at_the_pass_of_Padang_Rengas_near_Taiping_-_circa_1910.tif/lossy-page1-960px-KITLV_-_80001_-_Kleingrothe%2C_C.J._-_Medan_-_Mail_train_at_the_pass_of_Padang_Rengas_near_Taiping_-_circa_1910.tif.jpg',
    file: 'KITLV - 80001 - Kleingrothe, C.J. - Medan - Mail train at the pass of Padang Rengas near Taiping - circa 1910.tif',
    caption: 'Mail train near Taiping, around 1910',
    credit: 'C.J. Kleingrothe, KITLV, public domain'
  },
  kamparTanks: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/f/f1/Japanese_Type_97_Te-Ke_tanks_during_the_Battle_of_Kampar%2C_1941.jpg',
    file: 'Japanese Type 97 Te-Ke tanks during the Battle of Kampar, 1941.jpg',
    caption: 'Japanese tanks and bicycle troops at Kampar, in the last days of 1941',
    credit: 'Unknown photographer, public domain'
  },
  burnedBus: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/1/12/Burned_bus_during_the_Malayan_Emergency.jpg',
    file: 'Burned bus during the Malayan Emergency.jpg',
    caption: 'A bus burnt in an attack during the Malayan Emergency',
    credit: 'British official photographer, public domain'
  },
  perakSultan: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/8/8d/CO_1069-504-16_%287893276618%29.jpg',
    file: 'CO 1069-504-16 (7893276618).jpg',
    caption: 'The Sultan of Perak signs the Federation of Malaya Agreement, 21 January 1948',
    credit: 'The National Archives UK (CO 1069/504), no known restrictions'
  },
  perakStamp: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/c/c8/Stamp_of_Perak_-_1957_-_Colnect_710076_-_Government_offices.jpeg',
    file: 'Stamp of Perak - 1957 - Colnect 710076 - Government offices.jpeg', colour: true,
    caption: 'Stamp of Perak, 1957, the year Malaya became independent',
    credit: 'Post of Perak, public domain'
  },
  istanaJahar: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Istana_Jahar%2C_Kota_Bharu.jpg/960px-Istana_Jahar%2C_Kota_Bharu.jpg',
    file: 'Istana Jahar, Kota Bharu.jpg',
    caption: 'Istana Jahar, an old royal palace in Kota Bharu, now a museum',
    credit: 'Comelote, CC BY-SA 4.0, shown in black and white'
  },
  siameseTheatre: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/5/54/CO_1069-494-22_%287888239192%29.jpg',
    file: 'CO 1069-494-22 (7888239192).jpg',
    caption: 'A Siamese theatre group at Kuala Lebir, Kelantan, July 1909',
    credit: 'The National Archives UK (CO 1069/494), no known restrictions'
  },
  kelantanRaja: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/CO_1069-495-03_%287892729340%29.jpg/960px-CO_1069-495-03_%287892729340%29.jpg',
    file: 'CO 1069-495-03 (7892729340).jpg',
    caption: 'The Raja of Kelantan, 1909–1910',
    credit: 'The National Archives UK (CO 1069/495), no known restrictions'
  },
  kelantanCouncil: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e1/CO_1069-494-08_%287888232062%29.jpg/960px-CO_1069-494-08_%287888232062%29.jpg',
    file: 'CO 1069-494-08 (7888232062).jpg',
    caption: 'The State Council of Kelantan in July 1909, as Britain took over from Siam',
    credit: 'The National Archives UK (CO 1069/494), no known restrictions'
  },
  zeros: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/e/ed/A6M2s_at_Kota_Bharu_airfield_c1942.jpg',
    file: 'A6M2s at Kota Bharu airfield c1942.jpg',
    caption: 'Japanese Zero fighters at Kota Bharu airfield, around 1942',
    credit: 'Unknown photographer, public domain'
  },
  thaiStamp: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/Stamp_Malaya_Kelantan_Thai_occ_1943_4c.jpg/960px-Stamp_Malaya_Kelantan_Thai_occ_1943_4c.jpg',
    file: 'Stamp Malaya Kelantan Thai occ 1943 4c.jpg', colour: true,
    caption: 'Stamp used in Kelantan under Thai rule, 1943',
    credit: 'Thai Government, public domain'
  },
  kuborPolice: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/0/0f/Pengkalan_Kubor_Police_Station.jpg',
    file: 'Pengkalan Kubor Police Station.jpg',
    caption: 'Police on watch at Pengkalan Kubor, on Kelantan’s border with Thailand, 22 July 1950',
    credit: 'Haywood Magee, public domain'
  },
  kelantanStamp: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/1/13/Stamp_of_Kelantan_-_1957_-_Colnect_710072_-_Government_offices.jpeg',
    file: 'Stamp of Kelantan - 1957 - Colnect 710072 - Government offices.jpeg', colour: true,
    caption: 'Stamp of Kelantan, 1957, the year Malaya became independent',
    credit: 'Post of Kelantan, public domain'
  },
  maoKun: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/e/e7/Mao_Kun_map_-_Songkla%2C_Langkasuka%2C_Kelantan%2C_Trengganu.png',
    file: 'Mao Kun map - Songkla, Langkasuka, Kelantan, Trengganu.png', colour: true,
    caption: 'Terengganu and Kelantan on an old Chinese sea chart, printed in the 1600s',
    credit: 'Mao Yuanyi, public domain'
  },
  terengganuSultan: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/CO_1069-494-32_%287888242216%29.jpg/960px-CO_1069-494-32_%287888242216%29.jpg',
    file: 'CO 1069-494-32 (7888242216).jpg',
    caption: 'Sultan Zainal Abidin III of Terengganu with the British governor, July 1909',
    credit: 'The National Archives UK (CO 1069/494), no known restrictions'
  },
  rajaMuda: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/1/11/CO_1069-494-28_%287888236498%29.jpg',
    file: 'CO 1069-494-28 (7888236498).jpg',
    caption: 'The Raja Muda (crown prince) of Terengganu, photographed in July 1909',
    credit: 'The National Archives UK (CO 1069/494), no known restrictions'
  },
  taniYutaka: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Tani_Yutaka_seated%2C_in_Malay_dress.webp',
    file: 'Tani Yutaka seated, in Malay dress.webp',
    caption: 'Tani Yutaka, a Japanese man raised in Kuala Terengganu and known as Harimau, the Tiger',
    credit: 'Unknown photographer, public domain'
  },
  phibun: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/01%E0%B8%88%E0%B8%AD%E0%B8%A1%E0%B8%9E%E0%B8%A5%E0%B8%9B.%E0%B8%81%E0%B8%B1%E0%B8%9A%E0%B8%8A%E0%B8%B2%E0%B8%A7%E0%B8%99%E0%B8%B2.jpg/960px-01%E0%B8%88%E0%B8%AD%E0%B8%A1%E0%B8%9E%E0%B8%A5%E0%B8%9B.%E0%B8%81%E0%B8%B1%E0%B8%9A%E0%B8%8A%E0%B8%B2%E0%B8%A7%E0%B8%99%E0%B8%B2.jpg',
    file: '01จอมพลป.กับชาวนา.jpg',
    caption: 'Field Marshal Phibun, Thailand’s wartime leader, with farmers, September 1942',
    credit: 'Thai Government, public domain'
  },
  terengganuSign: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/3/33/CO_1069-504-14_%287893276778%29.jpg',
    file: 'CO 1069-504-14 (7893276778).jpg',
    caption: 'The Sultan of Terengganu signs the Federation of Malaya Agreement, 21 January 1948',
    credit: 'The National Archives UK (CO 1069/504), no known restrictions'
  },
  batuBersurat: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Penyerahan_Batu_Bersurat_Terengganu.jpg/960px-Penyerahan_Batu_Bersurat_Terengganu.jpg',
    file: 'Penyerahan Batu Bersurat Terengganu.jpg',
    caption: 'The Terengganu Inscription Stone, over 600 years old, is returned to the state in 1991',
    credit: 'Faiz Ariffin, CC BY-SA 4.0, shown in black and white'
  },
  pahangRiver: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/KITLV_-_79973_-_Kleingrothe%2C_C.J._-_Medan_-_Sungai_Pahang_%28Pahang_River%29_at_Kuala_Lipis_-_circa_1910.tif/lossy-page1-960px-KITLV_-_79973_-_Kleingrothe%2C_C.J._-_Medan_-_Sungai_Pahang_%28Pahang_River%29_at_Kuala_Lipis_-_circa_1910.tif.jpg',
    file: 'KITLV - 79973 - Kleingrothe, C.J. - Medan - Sungai Pahang (Pahang River) at Kuala Lipis - circa 1910.tif',
    caption: 'The Pahang River, long the main road into the state, photographed around 1910',
    credit: 'C.J. Kleingrothe, KITLV, public domain'
  },
  pahangSultan: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/CO_1069-505-01_%287893293906%29.jpg/960px-CO_1069-505-01_%287893293906%29.jpg',
    file: 'CO 1069-505-01 (7893293906).jpg',
    caption: 'The Sultan of Pahang and his attendants, 1897',
    credit: 'The National Archives UK (CO 1069/505), no known restrictions'
  },
  raubGold: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/KITLV_-_79970_-_Kleingrothe%2C_C.J._-_Medan_-_Main_shaft_of_the_Raub_Gold_Mining_Company%2C_Pahang_-_circa_1910.tif/lossy-page1-960px-KITLV_-_79970_-_Kleingrothe%2C_C.J._-_Medan_-_Main_shaft_of_the_Raub_Gold_Mining_Company%2C_Pahang_-_circa_1910.tif.jpg',
    file: 'KITLV - 79970 - Kleingrothe, C.J. - Medan - Main shaft of the Raub Gold Mining Company, Pahang - circa 1910.tif',
    caption: 'Gold mine at Raub, Pahang, around 1910',
    credit: 'C.J. Kleingrothe, KITLV, public domain'
  },
  princeOfWales: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/The_Sinking_of_HMS_Prince_of_Wales_by_Japanese_Aircraft_Off_Malaya%2C_December_1941_HU2675.jpg/960px-The_Sinking_of_HMS_Prince_of_Wales_by_Japanese_Aircraft_Off_Malaya%2C_December_1941_HU2675.jpg',
    file: 'The Sinking of HMS Prince of Wales by Japanese Aircraft Off Malaya, December 1941 HU2675.jpg',
    caption: 'The crew of HMS Prince of Wales leave the sinking ship off Pahang, 10 December 1941',
    credit: 'Lt Cmdr Cartwright, Imperial War Museums (HU 2675), public domain'
  },
  pahang1945: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/8/84/CO_1069-501-4_%287892977412%29.jpg',
    file: 'CO 1069-501-4 (7892977412).jpg',
    caption: 'The Sultan of Pahang, 2 November 1945',
    credit: 'The National Archives UK (CO 1069/501), no known restrictions'
  },
  pekanMuseum: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Sultan_abu_bakar_museum%2C_pekan.jpg/960px-Sultan_abu_bakar_museum%2C_pekan.jpg',
    file: 'Sultan abu bakar museum, pekan.jpg',
    caption: 'The Sultan Abu Bakar Museum in Pekan, Pahang’s royal town',
    credit: 'Fikku fiq, CC BY-SA 4.0, shown in black and white'
  },
  captainChina: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/f/f2/CO_1069-484-136_%287886264158%29.jpg',
    file: 'CO 1069-484-136 (7886264158).jpg',
    caption: 'A Kapitan Cina and his fighting men at Klang, June 1874',
    credit: 'The National Archives UK (CO 1069/484), no known restrictions'
  },
  selangorRiver: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/8/86/7886256806_0a17ba7334_o_Selangor.jpg',
    file: '7886256806 0a17ba7334 o Selangor.jpg',
    caption: 'The mouth of the Selangor River, June 1874',
    credit: 'The National Archives UK (CO 1069/484), public domain'
  },
  klOffices: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7d/KITLV_-_3652_-_Lambert_%26_Co.%2C_G.R._-_Singapore_-_Governmental_Office_at_Kuala_Lumpur_in_Selangor_-_circa_1900.tif/lossy-page1-960px-KITLV_-_3652_-_Lambert_%26_Co.%2C_G.R._-_Singapore_-_Governmental_Office_at_Kuala_Lumpur_in_Selangor_-_circa_1900.tif.jpg',
    file: 'KITLV - 3652 - Lambert & Co., G.R. - Singapore - Governmental Office at Kuala Lumpur in Selangor - circa 1900.tif',
    caption: 'The government offices in Kuala Lumpur, around 1900',
    credit: 'G.R. Lambert & Co., KITLV, public domain'
  },
  selangorSign: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/3/38/Creation_in_1948_of_the_Federation_of_Malaya_%287888168060%29.jpg',
    file: 'Creation in 1948 of the Federation of Malaya (7888168060).jpg',
    caption: 'The Sultan of Selangor signs the agreement creating the Federation of Malaya, 1948',
    credit: 'The National Archives UK (CO 1069/493), no known restrictions'
  },
  seriMenanti: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Istana_Lama_Seri_Menanti_February_1964.jpg/960px-Istana_Lama_Seri_Menanti_February_1964.jpg',
    file: 'Istana Lama Seri Menanti February 1964.jpg',
    caption: 'The old wooden palace at Seri Menanti, in Minangkabau style, photographed in 1964',
    credit: 'Don Christie, CC BY-SA 4.0, shown in black and white'
  },
  undangHall: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Balai_Undang_Luak_Sungai_Ujong.jpg/960px-Balai_Undang_Luak_Sungai_Ujong.jpg',
    file: 'Balai Undang Luak Sungai Ujong.jpg',
    caption: 'The official home of the Undang, the ruling chief of Sungai Ujong, today',
    credit: 'Zahirul Nukman, CC BY-SA 4.0, shown in black and white'
  },
  nsChiefs: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/97/CO_1069-505-05_%287893293422%29.jpg/960px-CO_1069-505-05_%287893293422%29.jpg',
    file: 'CO 1069-505-05 (7893293422).jpg',
    caption: 'Chiefs of Negeri Sembilan, 1897',
    credit: 'The National Archives UK (CO 1069/505), no known restrictions'
  },
  seremban: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f2/KITLV_-_79932_-_Kleingrothe%2C_C.J._-_Medan_-_Seremban_-_circa_1910.tif/lossy-page1-960px-KITLV_-_79932_-_Kleingrothe%2C_C.J._-_Medan_-_Seremban_-_circa_1910.tif.jpg',
    file: 'KITLV - 79932 - Kleingrothe, C.J. - Medan - Seremban - circa 1910.tif',
    caption: 'Seremban, the state capital, around 1910',
    credit: 'C.J. Kleingrothe, KITLV, public domain'
  },
  tankette: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/e/ef/Japanese_tank_Gemas.jpg',
    file: 'Japanese tank Gemas.jpg',
    caption: 'A Japanese tankette hidden under leaves near Gemas, 17 January 1942',
    credit: 'Australian War Memorial, public domain'
  },
  gemencheh: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/7/70/GemenchehBridge.jpg',
    file: 'GemenchehBridge.jpg',
    caption: 'The road at Gemencheh Bridge, where Australian troops ambushed the Japanese, photographed in 1945',
    credit: 'Australian War Memorial, public domain'
  },
  nsSign: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/e/e6/CO_1069-504-12_%287893276980%29.jpg',
    file: 'CO 1069-504-12 (7893276980).jpg',
    caption: 'The ruler of Negeri Sembilan signs the Federation of Malaya Agreement, 21 January 1948',
    credit: 'The National Archives UK (CO 1069/504), no known restrictions'
  },
  nsMosque: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Negeri_Sembilan_State_Mosque.JPG/960px-Negeri_Sembilan_State_Mosque.JPG',
    file: 'Negeri Sembilan State Mosque.JPG',
    caption: 'The state mosque in Seremban today',
    credit: 'Chongkian, CC BY-SA 3.0, shown in black and white'
  },
  portaSantiago: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/KITLV_-_101099_-_Kleingrothe%2C_C.J._-_Medan_-_Porta_de_Santiago_of_the_destroyed_fortress_A_Famosa_at_Malacca_%28Melaka%29_in_Malaysia_-_circa_1905.tif/lossy-page1-960px-KITLV_-_101099_-_Kleingrothe%2C_C.J._-_Medan_-_Porta_de_Santiago_of_the_destroyed_fortress_A_Famosa_at_Malacca_%28Melaka%29_in_Malaysia_-_circa_1905.tif.jpg',
    file: 'KITLV - 101099 - Kleingrothe, C.J. - Medan - Porta de Santiago of the destroyed fortress A Famosa at Malacca (Melaka) in Malaysia - circa 1905.tif',
    caption: 'The Porta de Santiago, the last gate of A Famosa, around 1905',
    credit: 'C.J. Kleingrothe, KITLV, public domain'
  },
  stPauls: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/KITLV_-_111826_-_Lambert_%26_Co.%2C_G.R._-_Singapore_-_Old_Portuguese_church_Nossa_Senhora_do_Oiteiro_at_Malacca_%28Melaka%29_-_circa_1895.tif/lossy-page1-960px-KITLV_-_111826_-_Lambert_%26_Co.%2C_G.R._-_Singapore_-_Old_Portuguese_church_Nossa_Senhora_do_Oiteiro_at_Malacca_%28Melaka%29_-_circa_1895.tif.jpg',
    file: 'KITLV - 111826 - Lambert & Co., G.R. - Singapore - Old Portuguese church Nossa Senhora do Oiteiro at Malacca (Melaka) - circa 1895.tif',
    caption: 'Ruins of the old Portuguese church on Melaka’s hill, around 1895',
    credit: 'G.R. Lambert & Co., KITLV, public domain'
  },
  stadthuys: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/67/View_of_Stadt_House%2C_Malacca_%287886237232%29.jpg/960px-View_of_Stadt_House%2C_Malacca_%287886237232%29.jpg',
    file: 'View of Stadt House, Malacca (7886237232).jpg',
    caption: 'The Stadthuys, the Dutch town hall of Melaka, photographed between 1860 and 1900',
    credit: 'The National Archives UK (CO 1069/484), no known restrictions'
  },
  farquhar: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/f/f9/Portrait_of_William_Farquhar_%28c._1830%29.jpg',
    file: 'Portrait of William Farquhar (c. 1830).jpg',
    caption: 'William Farquhar, British Resident of Melaka, painted around 1830',
    credit: 'Unknown painter, public domain'
  },
  dutchChurch: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/KITLV_-_101100_-_Kleingrothe%2C_C.J._-_Medan_-_Dutch_Reformed_Church_%28left%29_and_the_Stadt_Huys_%28center_behind_the_tree%29_at_Malacca_%28Melaka%29_in_Malaysia_-_circa_1905.tif/lossy-page1-960px-thumbnail.tif.jpg',
    file: 'KITLV - 101100 - Kleingrothe, C.J. - Medan - Dutch Reformed Church (left) and the Stadt Huys (center behind the tree) at Malacca (Melaka) in Malaysia - circa 1905.tif',
    caption: 'The Dutch church and Stadthuys beside the Melaka River, around 1905',
    credit: 'C.J. Kleingrothe, KITLV, public domain'
  },
  landingPlace: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Landing-place_at_Malacca%2C_1833-39.jpg/960px-Landing-place_at_Malacca%2C_1833-39.jpg',
    file: 'Landing-place at Malacca, 1833-39.jpg',
    caption: 'The landing place at Melaka, from a French voyage in the 1830s',
    credit: 'Unknown artist, public domain'
  },
  melakaStrand: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/f/f3/The_Strand%2C_Malacca_%287886234434%29.jpg',
    file: 'The Strand, Malacca (7886234434).jpg',
    caption: 'The seafront at Melaka, between 1860 and 1900',
    credit: 'The National Archives UK (CO 1069/484), no known restrictions'
  },
  melaka1930s: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/CO_1069-500-011_%287892856442%29.jpg/960px-CO_1069-500-011_%287892856442%29.jpg',
    file: 'CO 1069-500-011 (7892856442).jpg',
    caption: 'Melaka in the 1930s, a few years before the Japanese came',
    credit: 'The National Archives UK (CO 1069/500), no known restrictions'
  },
  padangPahlawan: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Padang_Pahlawan.jpg/960px-Padang_Pahlawan.jpg',
    file: 'Padang Pahlawan.jpg',
    caption: 'The field in Melaka where Tunku Abdul Rahman announced in February 1956 that independence was coming',
    credit: 'Cocktailmania, CC BY-SA 4.0, shown in black and white'
  },
  christChurch: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Firstchurchmelaka.JPG/960px-Firstchurchmelaka.JPG',
    file: 'Firstchurchmelaka.JPG',
    caption: 'Christ Church in Melaka today, built by the Dutch in 1753',
    credit: 'T0lk, public domain'
  },
  matelief: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/AMH-6471-KB_Battle_near_Malacca_waged_by_Cornelis_Matelief%2C_1606.jpg/960px-AMH-6471-KB_Battle_near_Malacca_waged_by_Cornelis_Matelief%2C_1606.jpg',
    file: 'AMH-6471-KB Battle near Malacca waged by Cornelis Matelief, 1606.jpg',
    caption: 'The Dutch attack on Portuguese Melaka in 1606. Johor was their ally.',
    credit: 'Unknown engraver, 1614, public domain'
  },
  abuBakar: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Dato%27_Temenggung_Abu_Bakar_Seri_Maharaja_Johor.jpg/960px-Dato%27_Temenggung_Abu_Bakar_Seri_Maharaja_Johor.jpg',
    file: 'Dato\' Temenggung Abu Bakar Seri Maharaja Johor.jpg',
    caption: 'Abu Bakar of Johor in the early 1860s, before he became sultan',
    credit: 'John Thomson, CC0'
  },
  johorPalace: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/KITLV_-_91758_-_Lambert_%26_Co.%2C_G.R._-_Singapore_-_Palace_of_the_Sultan_of_Johor_in_the_Straits_Settlements_-_circa_1890.tif/lossy-page1-960px-KITLV_-_91758_-_Lambert_%26_Co.%2C_G.R._-_Singapore_-_Palace_of_the_Sultan_of_Johor_in_the_Straits_Settlements_-_circa_1890.tif.jpg',
    file: 'KITLV - 91758 - Lambert & Co., G.R. - Singapore - Palace of the Sultan of Johor in the Straits Settlements - circa 1890.tif',
    caption: 'The palace of the Sultan of Johor, around 1890',
    credit: 'G.R. Lambert & Co., KITLV, public domain'
  },
  sultanIbrahim: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Jeanette_MacDonald%2C_Sultan_Ibrahim_of_Johor%2C_Sultana_of_Johor_and_Louis_B_Mayer%2C_1934.jpg/960px-Jeanette_MacDonald%2C_Sultan_Ibrahim_of_Johor%2C_Sultana_of_Johor_and_Louis_B_Mayer%2C_1934.jpg',
    file: 'Jeanette MacDonald, Sultan Ibrahim of Johor, Sultana of Johor and Louis B Mayer, 1934.jpg',
    caption: 'Sultan Ibrahim of Johor (second from left) visiting a Hollywood film studio, 1934',
    credit: 'Los Angeles Times, CC BY 4.0'
  },
  bakri: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Australian_2-pdr_anti-tank_gun_in_action_at_Bakri_on_the_Muar-Parit_Sulong_Road.jpg/960px-Australian_2-pdr_anti-tank_gun_in_action_at_Bakri_on_the_Muar-Parit_Sulong_Road.jpg',
    file: 'Australian 2-pdr anti-tank gun in action at Bakri on the Muar-Parit Sulong Road.jpg',
    caption: 'Australian gunners fire on Japanese tanks at Bakri, near Muar, 18 January 1942',
    credit: 'Australian War Memorial, public domain'
  },
  jbTroops: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/b/b9/Japanese_troops_final_stages_to_conquest_Singapore%2C_Johore_Bahru_%28AWM_127900%29.JPG',
    file: 'Japanese troops final stages to conquest Singapore, Johore Bahru (AWM 127900).JPG',
    caption: 'Japanese troops in Johor Bahru, 31 January 1942',
    credit: 'Australian War Memorial, public domain'
  },
  onnJaafar: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/9/90/CO_1069-504-06_%287893277526%29.jpg',
    file: 'CO 1069-504-06 (7893277526).jpg',
    caption: 'Dato’ Onn Jaafar, founder of UMNO, unpacks the Federation agreements, 1948',
    credit: 'The National Archives UK (CO 1069/504), no known restrictions'
  },
  jawiProclamation: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Pemasyhuran_Kemerdekaan_Malaya_1957.jpeg/960px-Pemasyhuran_Kemerdekaan_Malaya_1957.jpeg',
    file: 'Pemasyhuran Kemerdekaan Malaya 1957.jpeg',
    caption: 'The 1957 Proclamation of Independence, written in Jawi',
    credit: 'Photo by Orhanghazi, CC BY-SA 4.0, shown in black and white'
  },
  eredia: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/f/f6/Map_of_Singapura_by_Godinho_de_Er%C3%A9dia_1604.jpg',
    file: 'Map of Singapura by Godinho de Erédia 1604.jpg', colour: true,
    caption: 'Map of Singapura by Godinho de Erédia, 1604',
    credit: 'Manuel Godinho de Erédia, public domain'
  },
  harbour1846: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Atlas_pittoresque_pl_134.jpg/960px-Atlas_pittoresque_pl_134.jpg',
    file: 'Atlas pittoresque pl 134.jpg',
    caption: 'The harbour and town of Singapore, printed in 1846',
    credit: 'Adolphe Jean-Baptiste Bayot, public domain'
  },
  rejoicing: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Japanese_Soldiers_rejoicing_at_the_fall_of_Singapore%2C_1942.jpg/960px-Japanese_Soldiers_rejoicing_at_the_fall_of_Singapore%2C_1942.jpg',
    file: 'Japanese Soldiers rejoicing at the fall of Singapore, 1942.jpg',
    caption: 'Japanese soldiers cheer after the fall of Singapore, 16 February 1942',
    credit: 'Asahi Shimbun, public domain'
  },
  surrender1945: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/c/c8/Japanese_Surrender_at_Singapore%2C_12_September_1945_A30492.jpg',
    file: 'Japanese Surrender at Singapore, 12 September 1945 A30492.jpg',
    caption: 'Lord Mountbatten reads the surrender terms to Japanese officers in Singapore, 12 September 1945',
    credit: 'Lt C. Trusler, Imperial War Museums (A 30492), public domain'
  },
  brunei1844: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Brunei_October_1844.jpg/960px-Brunei_October_1844.jpg',
    file: 'Brunei October 1844.jpg',
    caption: 'Brunei in 1844, capital of the sultanate that claimed Sarawak’s coast',
    credit: 'Frank Marryat, public domain'
  },
  kuching1844: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Kuching_1844.jpg/960px-Kuching_1844.jpg',
    file: 'Kuching 1844.jpg',
    caption: 'Kuching in 1844, three years after James Brooke arrived as Rajah',
    credit: 'Frank Marryat, public domain'
  },
  charlesBrooke: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Charles_Brooke%2C_Rajah_of_Sarawak.jpg/960px-Charles_Brooke%2C_Rajah_of_Sarawak.jpg',
    file: 'Charles Brooke, Rajah of Sarawak.jpg',
    caption: 'Charles Brooke, the second White Rajah',
    credit: 'Alexander Bassano, CC BY 4.0'
  },
  lutong: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/5/59/Fire_at_Lutong_oil_refinery%2C_Sarawak.jpg',
    file: 'Fire at Lutong oil refinery, Sarawak.jpg',
    caption: 'The oil refinery at Lutong, burnt by the Brooke government so Japan could not use it, 1941',
    credit: 'Unknown photographer, public domain'
  },
  kuchingSurrender: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/3/3f/The_unconditional_surrender_ceremony_of_the_Japanese_to_the_Australian_forces_in_Kuching%2C_Sarawak.jpg',
    file: 'The unconditional surrender ceremony of the Japanese to the Australian forces in Kuching, Sarawak.jpg',
    caption: 'The Japanese commander surrenders to Australian forces at Kuching, 11 September 1945',
    credit: 'Australian War Memorial, public domain'
  },
  antiCession: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/e/ef/Sarawak_anti-cession_demonstration.JPG',
    file: 'Sarawak anti-cession demonstration.JPG',
    caption: 'Protest against handing Sarawak to Britain, late 1940s',
    credit: 'Unknown photographer, public domain'
  },
  leaders1953: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Robert_Gordon_Aikman_with_local_Sarawak_leaders%2C_1953.png/960px-Robert_Gordon_Aikman_with_local_Sarawak_leaders%2C_1953.png',
    file: 'Robert Gordon Aikman with local Sarawak leaders, 1953.png',
    caption: 'Sarawak leaders Abang Openg and Jugah anak Barieng with a British official, 1953',
    credit: 'Nathoid, CC0'
  },
  ningkan: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/4/46/Sarawak_during_the_formation_of_Malaysia_%2816_September_1963%29.jpg',
    file: 'Sarawak during the formation of Malaysia (16 September 1963).jpg',
    caption: 'Stephen Kalong Ningkan, Sarawak’s first chief minister, declares the formation of Malaysia, 16 September 1963',
    credit: 'Unknown photographer, public domain'
  },
  concession: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Concession_of_Sabah_%28Sulu%29_1878.jpg/960px-Concession_of_Sabah_%28Sulu%29_1878.jpg',
    file: 'Concession of Sabah (Sulu) 1878.jpg',
    caption: 'The 1878 agreement in which the Sultan of Sulu gave up his lands in North Borneo',
    credit: 'Public domain'
  },
  iranun: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/9/95/Iranun_pirate.png',
    file: 'Iranun pirate.png',
    caption: 'An Iranun warrior from Tempasuk, in today’s Sabah, drawn around 1845',
    credit: 'Frank Marryat, public domain'
  },
  jesselton1911: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/81/Jesselton%2C_circa_1911.JPG/960px-Jesselton%2C_circa_1911.JPG',
    file: 'Jesselton, circa 1911.JPG',
    caption: 'Jesselton, now Kota Kinabalu, and its railway around 1911',
    credit: 'Unknown photographer, public domain'
  },
  sandakanCamp: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/3/3d/Awm_120461_sandakan.jpg',
    file: 'Awm 120461 sandakan.jpg',
    caption: 'What was left of the Sandakan prisoner of war camp, 24 October 1945',
    credit: 'F.A.C. Burke, Australian War Memorial, public domain'
  },
  jesseltonBomb: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Jesselton_Bomb_Damage_%28AWM_121376%29.jpg',
    file: 'Jesselton Bomb Damage (AWM 121376).jpg',
    caption: 'Jesselton after the bombing, 6 October 1945',
    credit: 'F.A.C. Burke, Australian War Memorial, public domain'
  },
  tunkuJesselton: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9e/Tunku_Abdul_Rahman_Jesselton_Airport.jpg/960px-Tunku_Abdul_Rahman_Jesselton_Airport.jpg',
    file: 'Tunku Abdul Rahman Jesselton Airport.jpg',
    caption: 'Tunku Abdul Rahman visits Jesselton during the talks on forming Malaysia, November 1962',
    credit: 'North Borneo Information Department, public domain'
  },
  mustapha: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Datu_Mustapha_Datu_Harun.png/960px-Datu_Mustapha_Datu_Harun.png',
    file: 'Datu Mustapha Datu Harun.png',
    caption: 'Mustapha Harun, Sabah’s first head of state, 1963',
    credit: 'Unknown photographer, CC0'
  },
  stephens: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/d/da/Tun_Fuad_Stephens.jpg',
    file: 'Tun Fuad Stephens.jpg',
    caption: 'Donald Stephens, Sabah’s first chief minister',
    credit: 'Unknown photographer, public domain'
  },
  briggs: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Briggs%27_Plan_civilians_-_IWM_GOV_3821.png/960px-Briggs%27_Plan_civilians_-_IWM_GOV_3821.png',
    file: 'Briggs\' Plan civilians - IWM GOV 3821.png',
    caption: 'People moved by the government during the Emergency, meeting in their new village, 1950',
    credit: 'Malayan Department of Information, public domain'
  },
  bananaMoney: {
    src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Ten_dollar_note_issued_by_the_Japanese_Government_during_the_occupation_of_Malaya%2C_North_Borneo%2C_Sarawak_and_Brunei_%281942%2C_obverse%29.jpg/960px-Ten_dollar_note_issued_by_the_Japanese_Government_during_the_occupation_of_Malaya%2C_North_Borneo%2C_Sarawak_and_Brunei_%281942%2C_obverse%29.jpg',
    file: 'Ten dollar note issued by the Japanese Government during the occupation of Malaya, North Borneo, Sarawak and Brunei (1942, obverse).jpg', colour: true,
    caption: 'Japanese wartime “banana money”, named after the banana plant on the note',
    credit: 'Scan by Jacklee, public domain'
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
    pictures: ['thaiMap', 'jesselton', 'bananaMoney'], videos: ['becameThai', 'occupation', 'sandakan'],
    read: ['Japanese occupation of Malaya', 'Japanese occupation of British Borneo', 'Si Rat Malai', 'Jesselton revolt', 'Sandakan death marches']
  },
  1945: {
    title: 'After the war',
    text: 'The Malayan Union plan cut the power of the Malay rulers. Protests ended it in 1948. In Sarawak, Rosli Dhoby was hanged for killing the British governor.',
    pictures: ['unionProtest', 'rosliDhoby', 'briggs'], videos: ['reoccupied', 'malayanUnion'],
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
  videos: ['invasion', 'occupation'],
  read: ['Malayan campaign', 'Japanese occupation of Malaya']
};
const THAI_YEARS = {
  videos: ['becameThai', 'occupation'],
  read: ['Si Rat Malai', 'Japanese occupation of Malaya']
};
const AFTER_WAR = {
  videos: ['malayanUnion'],
  read: ['British Military Administration (Malaya)', 'Malayan Union', 'Federation of Malaya', 'Malayan Emergency']
};

// Videos and reading. The year is the start of the period in data.js
const STATE_TOPICS = {
  perlis: {
    1500: { videos: [], read: ['Perlis', 'Kedah Sultanate', 'Bunga mas'] },
    1821: { videos: ['kualaKedah', 'perangKedah'], read: ['Siamese invasion of Kedah', 'Perlis'] },
    1843: { videos: ['perangKedah'], read: ['Perlis', 'Bunga mas'] },
    1909: { videos: TREATY_VIDEOS, read: ['Anglo-Siamese Treaty of 1909', 'Perlis', 'Unfederated Malay States'] },
    1941: INVASION, 1943: THAI_YEARS, 1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  kedah: {
    1500: { videos: [], read: ['Kedah Sultanate', 'Bunga mas'] },
    1821: { videos: ['kualaKedah', 'perangKedah'], read: ['Siamese invasion of Kedah', 'Burney Treaty', 'Kedah Sultanate'] },
    1842: { videos: ['perangKedah'], read: ['Kedah Sultanate', 'Bunga mas'] },
    1909: { videos: TREATY_VIDEOS, read: ['Anglo-Siamese Treaty of 1909', 'Unfederated Malay States'] },
    1941: INVASION, 1943: THAI_YEARS, 1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  penang: {
    1500: { videos: [], read: ['Penang', 'Kedah Sultanate'] },
    1786: { videos: ['penangKrono', 'lightTown', 'penang1930s'], read: ['Francis Light', 'Fort Cornwallis', 'Penang', 'Straits Settlements'] },
    1941: INVASION,
    1945: { videos: ['reoccupied', 'malayanUnion'], read: AFTER_WAR.read },
    1957: TOPICS[1957]
  },
  perak: {
    1500: { videos: [], read: ['Sultan of Perak', 'Malacca Sultanate'] },
    1874: { videos: ['pangkor', 'birch'], read: ['Pangkor Treaty of 1874', 'James W. W. Birch', 'Perak War', 'Federated Malay States'] },
    1941: INVASION, 1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  kelantan: {
    1500: { videos: [], read: ['Kelantan', 'Bunga mas'] },
    1903: { videos: TREATY_VIDEOS, read: ['Kelantan', 'Anglo-Siamese Treaty of 1909'] },
    1909: { videos: TREATY_VIDEOS, read: ['Anglo-Siamese Treaty of 1909', 'Tok Janggut', 'Unfederated Malay States'] },
    1941: { videos: ['invasion', 'campaign'], read: ['Battle of Kota Bharu', 'Malayan campaign'] },
    1943: THAI_YEARS, 1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  terengganu: {
    1500: { videos: [], read: ['Terengganu', 'Bunga mas'] },
    1909: { videos: TREATY_VIDEOS, read: ['Anglo-Siamese Treaty of 1909', 'Terengganu'] },
    1919: { videos: ['britishMalaya'], read: ['Haji Abdul Rahman Limbong', 'Unfederated Malay States', 'Terengganu'] },
    1941: INVASION, 1943: THAI_YEARS, 1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  pahang: {
    1500: { videos: [], read: ['Old Pahang kingdom', 'Pahang Sultanate'] },
    1888: { videos: ['bahaman'], read: ['Pahang Uprising', 'Mat Kilau', 'Federated Malay States'] },
    1942: INVASION, 1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  selangor: {
    1500: { videos: ['klBattle'], read: ['Selangor', 'Klang War'] },
    1874: { videos: ['klBattle', 'kl1920s'], read: ['Klang War', 'Yap Ah Loy', 'Federated Malay States'] },
    1942: INVASION, 1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  ns: {
    1500: { videos: [], read: ['Negeri Sembilan'] },
    1874: { videos: ['sungeiUjong'], read: ['Negeri Sembilan', 'Perak War'] },
    1895: { videos: ['britishMalaya'], read: ['Negeri Sembilan', 'Federated Malay States'] },
    1942: INVASION, 1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  melaka: {
    1500: TOPICS[1500], 1511: TOPICS[1511], 1641: TOPICS[1641],
    1795: { videos: ['dutch'], read: ['Kew Letters', 'Dutch Malacca'] },
    1818: { videos: ['dutch', 'belanda'], read: ['Dutch Malacca', 'Anglo-Dutch Treaty of 1824'] },
    1825: { videos: ['melaka1930s', 'britishMalaya'], read: ['Anglo-Dutch Treaty of 1824', 'Naning War', 'Straits Settlements'] },
    1942: INVASION, 1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  johor: {
    1500: { videos: [], read: ['Johor Sultanate', 'Malacca Sultanate'] },
    1885: { videos: ['britishMalaya'], read: ['Abu Bakar of Johor', 'Johor'] },
    1914: { videos: ['britishMalaya'], read: ['Johor', 'Unfederated Malay States'] },
    1942: { videos: ['invasion', 'campaign'], read: ['Battle of Muar', 'Malayan campaign', 'Japanese occupation of Malaya'] },
    1945: AFTER_WAR, 1957: TOPICS[1957]
  },
  singapore: {
    1500: { videos: ['beforeRaffles'], read: ['Kingdom of Singapura', 'Johor Sultanate'] },
    1819: { videos: ['raffles', 'beforeRaffles'], read: ['1819 Singapore Treaty', 'Stamford Raffles', 'Anglo-Dutch Treaty of 1824', 'Straits Settlements'] },
    1942: { videos: ['fallSingapore', 'campaign'], read: ['Fall of Singapore', 'Japanese occupation of Singapore'] },
    1945: { videos: [], read: ['Colony of Singapore', 'Malayan Emergency'] },
    1963: { videos: ['pemasyhuran', 'kelahiran', 'ma63'], read: ['Malaysia Agreement', 'State of Singapore (Malaysia)'] }
  },
  sarawak: {
    1500: { videos: ['sarawakShort'], read: ['Sultanate of Brunei (1368–1888)'] },
    1841: TOPICS[1841],
    1941: { videos: [], read: ['Japanese occupation of British Borneo'] },
    1945: { videos: ['sarawakShort'], read: ['Rosli Dhoby', 'Crown Colony of Sarawak'] },
    1963: TOPICS[1963]
  },
  sabah: {
    1500: { videos: ['tookSabah'], read: ['Sultanate of Brunei (1368–1888)', 'Sultanate of Sulu'] },
    1881: TOPICS[1881],
    1942: { videos: ['sandakan'], read: ['Jesselton revolt', 'Sandakan death marches', 'Japanese occupation of British Borneo'] },
    1945: { videos: ['roadSabah'], read: ['Crown Colony of North Borneo', 'North Borneo'] },
    1963: TOPICS[1963]
  }
};

// Pictures. Each one is used for a single state and period, so they don't repeat.
const STATE_PICTURES = {
  perlis: {
    1500: ['perlisHills'], 1821: ['rama2'], 1843: ['rama3'], 1909: ['alwiMosque'],
    1941: ['yamashita'], 1943: ['fourStatesMap'], 1945: ['perlisRaja'], 1957: ['perlisStamp']
  },
  kedah: {
    1500: ['bujang'], 1821: ['kualaKedahFort'], 1842: ['kedahSultan'], 1909: ['zahirMosque'],
    1941: ['blenheims'], 1943: ['thaiMap'], 1945: ['badlishah'], 1957: ['kedahStamp']
  },
  penang: {
    1500: ['straitMap'], 1786: ['penang1818', 'lightStatue', 'beachStreet'],
    1941: ['penangRuins', 'penangBombs'], 1945: ['royalMarines'], 1957: ['penangStamp']
  },
  perak: {
    1500: ['dutchFort'], 1874: ['perakRiver', 'birch', 'tinMine', 'mailTrain'],
    1941: ['kamparTanks'], 1945: ['burnedBus', 'perakSultan'], 1957: ['perakStamp']
  },
  kelantan: {
    1500: ['istanaJahar'], 1903: ['siameseTheatre'], 1909: ['kelantanRaja', 'kelantanCouncil'],
    1941: ['bachok', 'zeros'], 1943: ['thaiStamp'], 1945: ['kuborPolice'], 1957: ['kelantanStamp']
  },
  terengganu: {
    1500: ['bungaMas', 'maoKun'], 1909: ['terengganuSultan'], 1919: ['rajaMuda'],
    1941: ['taniYutaka'], 1943: ['phibun'], 1945: ['terengganuSign'], 1957: ['batuBersurat']
  },
  pahang: {
    1500: ['pahangRiver'], 1888: ['pahangSultan', 'raubGold'], 1942: ['princeOfWales'],
    1945: ['pahang1945'], 1957: ['pekanMuseum']
  },
  selangor: {
    1500: ['captainChina', 'selangorRiver'], 1874: ['kl1884', 'yapAhLoy', 'klOffices'],
    1942: ['klTroops'], 1945: ['selangorSign', 'unionProtest'], 1957: ['merdeka']
  },
  ns: {
    1500: ['seriMenanti'], 1874: ['undangHall'], 1895: ['nsChiefs', 'nsRulers', 'seremban'],
    1942: ['tankette', 'gemencheh'], 1945: ['nsSign'], 1957: ['nsMosque']
  },
  melaka: {
    1500: ['melakaMap'], 1511: ['capture1511', 'fortress', 'portaSantiago', 'stPauls'],
    1641: ['dutchView', 'stadthuys'], 1795: ['farquhar'], 1818: ['dutchChurch'],
    1825: ['landingPlace', 'melakaStrand'], 1942: ['melaka1930s'], 1945: ['padangPahlawan'], 1957: ['christChurch']
  },
  johor: {
    1500: ['matelief'], 1885: ['abuBakar', 'johorPalace'], 1914: ['sultanIbrahim'],
    1942: ['bakri', 'jbTroops'], 1945: ['onnJaafar'], 1957: ['jawiProclamation']
  },
  singapore: {
    1500: ['eredia'], 1819: ['raffles', 'harbour1846'], 1942: ['surrender', 'rejoicing'],
    1945: ['surrender1945'], 1963: ['malaysiaDay']
  },
  sarawak: {
    1500: ['brunei1844'], 1841: ['brooke', 'kuching1844', 'charlesBrooke'], 1941: ['lutong', 'kuchingSurrender'],
    1945: ['antiCession', 'rosliDhoby', 'leaders1953'], 1963: ['ningkan']
  },
  sabah: {
    1500: ['concession', 'iranun'], 1881: ['matSalleh', 'northBorneoMap', 'jesselton1911'],
    1942: ['jesselton', 'sandakanCamp'], 1945: ['jesseltonBomb', 'tunkuJesselton'], 1963: ['mustapha', 'stephens']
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
