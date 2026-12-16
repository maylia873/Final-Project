/* =========================================================
   RECORDED NARRATION, BY STATE AND ERA
   ERA_VOICES[state][year]: the clip that plays when a state is clicked while
   the period starting in that year is on the map. Each subtitle has the second
   it starts. A period with no clip here uses the state's own voice in data.js.
   ========================================================= */

// One narration shared by every state once it is independent
const INDEPENDENCE = {
  voice: 'Assets/voice/independence.mp3',
  subtitles: [
    [0.00, "For more than four hundred years, the flags over this land kept changing."],
    [5.10, "First came the Portuguese, and then the Dutch."],
    [8.46, "The British followed, then the Japanese, and then the British once more."],
    [13.36, "They came for spice, for tin, for rubber and for oil."],
    [17.40, "Sultans were sent into exile."],
    [19.64, "Treaties were signed in distant cities,"],
    [22.04, "and whole states were handed from one power to another."],
    [25.68, "But the people never stopped resisting."],
    [28.41, "Dol Said fought in Naning."],
    [30.61, "Mat Kilau fought in the jungles of Pahang."],
    [33.48, "Rentap fought in Sarawak, and Mat Salleh in Sabah."],
    [37.25, "They did not all know each other’s names."],
    [39.61, "But they wanted the same thing."],
    [41.86, "After the war, that wish could no longer be ignored."],
    [45.49, "At midnight, as the thirty-first of August 1957 began,"],
    [49.88, "the British flag came down in Kuala Lumpur."],
    [52.94, "That morning, in a stadium full of people,"],
    [55.81, "Tunku Abdul Rahman raised his hand, and seven times he cried out one word."],
    [61.32, "Merdeka!"],
    [62.61, "Independence."],
    [64.23, "From Perlis in the north to Johor in the south,"],
    [67.07, "eleven states were now one free nation, Malaya."],
    [71.40, "Across the sea, others were still waiting."],
    [74.29, "On the sixteenth of September 1963,"],
    [77.21, "Sabah, Sarawak and Singapore joined with Malaya,"],
    [80.44, "and together they became Malaysia."],
    [82.88, "Two years later, Singapore left to walk its own path."],
    [86.60, "Many kingdoms."],
    [87.82, "Many peoples."],
    [89.02, "Many battles, won and lost."],
    [91.58, "And at last, one nation, telling its own story."]
  ]
};
INDEPENDENCE.title = 'Independence';
INDEPENDENCE.finale = true;   // shown in the middle of the screen, over a darkened map

// The film that plays from "Merdeka!" onwards (film.js). Times are in seconds.
INDEPENDENCE.film = {
  id: 'XmjCOYNtUo8',          // the part of the YouTube link after "v="
  start: 724,                 // where the film starts: just before Tunku's first shout (12:04)
  soundUntil: 742.5,          // the crowd's shouts end here, and the film's own narrator begins
  at: 60.1,                   // when in the narration to start it: just before "Merdeka!" at 61.3
  caption: 'Tunku Abdul Rahman and the crowd shout “Merdeka!”, 31 August 1957',
  credit: 'Merdeka for Malaya (1958), FINAS Malaysia'
};

const ERA_VOICES = {
  perlis: {
    1821: {
      voice: 'Assets/voice/perlis-1821.mp3',
      subtitles: [
        [0.00, "In 1821, a Siamese army swept into Kedah, and Perlis fell with it."],
        [6.32, "Siam set about breaking the old kingdom apart, and Perlis was split away from Kedah."]
      ]
    },
    1843: {
      voice: 'Assets/voice/perlis-1843.mp3',
      subtitles: [
        [0.00, "In 1843, Syed Hussain Jamalullail was installed as the first Raja of Perlis."],
        [7.36, "The new state had a ruler of its own, but he answered to Siam."]
      ]
    },
    1909: {
      voice: 'Assets/voice/perlis-1909.mp3',
      subtitles: [
        [0.00, "In 1909, a treaty signed in Bangkok passed Perlis from Siam to Britain."],
        [6.72, "Its ruler was not asked."],
        [9.21, "The border drawn that year still divides Malaysia and Thailand."]
      ]
    },
    1941: {
      voice: 'Assets/voice/perlis-1941.mp3',
      subtitles: [
        [0.00, "In December 1941, Japanese troops crossed from Thailand and swept through Perlis."],
        [6.62, "The small state was among the first in Malaya to be overrun."]
      ]
    },
    1943: {
      voice: 'Assets/voice/perlis-1943.mp3',
      subtitles: [
        [0.00, "In 1943, Japan rewarded its ally, Thailand, with four Malay states."],
        [6.35, "Perlis was one of them."],
        [8.07, "After more than thirty years, it was back under Bangkok."]
      ]
    },
    1945: {
      voice: 'Assets/voice/perlis-1945.mp3',
      subtitles: [
        [0.00, "When Japan surrendered in 1945, Thai rule ended too, and the British came back."],
        [6.69, "In 1948, Perlis joined the new Federation of Malaya."]
      ]
    }
  },
  kedah: {
    1821: {
      voice: 'Assets/voice/kedah-1821.mp3',
      subtitles: [
        [0.00, "In November 1821, Siam invaded."],
        [4.07, "The Sultan fled into exile, and Kedah came under direct Siamese rule."],
        [9.79, "For two decades its people resisted,"],
        [12.52, "until fighting and diplomacy opened the way for his return."]
      ]
    },
    1842: {
      voice: 'Assets/voice/kedah-1842.mp3',
      subtitles: [
        [0.00, "In 1842, the Sultan came home at last."],
        [4.19, "But the Kedah he returned to was smaller, and he ruled it as Siam’s vassal."],
        [9.41, "It would stay that way for more than sixty years."]
      ]
    },
    1909: {
      voice: 'Assets/voice/kedah-1909.mp3',
      subtitles: [
        [0.00, "In 1909, Siam signed Kedah over to Britain, without asking its Sultan."],
        [6.59, "The British, who had failed to protect Kedah a century before, now controlled it."]
      ]
    },
    1941: {
      voice: 'Assets/voice/kedah-1941.mp3',
      subtitles: [
        [0.00, "In December 1941, the Japanese broke through the British lines at Jitra in just a few days."],
        [7.10, "On the fourteenth, Alor Setar fell."],
        [10.03, "The road south lay open."]
      ]
    },
    1943: {
      voice: 'Assets/voice/kedah-1943.mp3',
      subtitles: [
        [0.00, "In October 1943, Japan handed Kedah to Thailand."],
        [4.99, "The kingdom that had fought so long to be free of Siam found itself under Bangkok once more."]
      ]
    },
    1945: {
      voice: 'Assets/voice/kedah-1945.mp3',
      subtitles: [
        [0.00, "In 1945, the British returned to Kedah."],
        [3.96, "But something had changed."],
        [6.13, "When Britain tried to strip the Malay rulers of their power in 1946,"],
        [10.98, "protests spread across Malaya, and the plan was dropped."]
      ]
    }
  },
  penang: {
    1500: {
      voice: 'Assets/voice/penang-1500.mp3',
      subtitles: [
        [0.00, "Before the British arrived, Penang was a quiet island belonging to the Sultan of Kedah."],
        [5.71, "Nobody yet guessed that it would become Britain’s first foothold in the Malay world."]
      ]
    },
    1941: {
      voice: 'Assets/voice/penang-1941.mp3',
      subtitles: [
        [0.00, "In December 1941, Japanese planes bombed George Town."],
        [5.39, "The British slipped away, leaving the people of Penang behind."],
        [9.65, "Days later, Japan took the island."]
      ]
    },
    1945: {
      voice: 'Assets/voice/penang-1945.mp3',
      subtitles: [
        [0.00, "In September 1945, the British returned to Penang."],
        [4.68, "The island lost its place as a Straits Settlement,"],
        [7.47, "and in 1948 it became part of the Federation of Malaya."]
      ]
    }
  },
  perak: {
    1500: {
      voice: 'Assets/voice/perak-1500.mp3',
      subtitles: [
        [0.00, "Perak’s wealth was always tin."],
        [2.86, "The Dutch built a fort on Pangkor island in 1670 to control it,"],
        [7.34, "and the Malays destroyed it twenty years later."],
        [10.48, "In 1848, Long Jaafar struck tin in Larut."],
        [15.02, "With the riches came war, and the British were watching."]
      ]
    },
    1874: {
      voice: 'Assets/voice/perak-1874.mp3',
      subtitles: [
        [0.00, "In January 1874, the Pangkor Treaty forced Perak to accept a British Resident."],
        [7.25, "The first, J.W.W. Birch, was killed at Pasir Salak within two years,"],
        [12.94, "on the orders of Dato’ Maharaja Lela."],
        [15.79, "But the British stayed."]
      ]
    },
    1941: {
      voice: 'Assets/voice/perak-1941.mp3',
      subtitles: [
        [0.00, "Ipoh fell to Japan the day after Christmas, 1941."],
        [4.53, "At Kampar, British and Indian troops held on for days, then had to retreat."],
        [10.23, "Japan now controlled Perak, and all its tin."]
      ]
    },
    1945: {
      voice: 'Assets/voice/perak-1945.mp3',
      subtitles: [
        [0.00, "The British returned in 1945, but peace did not last."],
        [5.11, "In June 1948, three planters were shot dead at Sungai Siput."],
        [10.04, "It set off the Malayan Emergency, a twelve year war against communist fighters."]
      ]
    }
  },
  kelantan: {
    1903: {
      voice: 'Assets/voice/kelantan-1903.mp3',
      subtitles: [
        [0.00, "In 1903, an adviser appointed by Siam took up his post in Kelantan."],
        [5.79, "The state that had always ruled itself now had someone else’s man at court."],
        [11.11, "Six years later, Siam gave it away."]
      ]
    },
    1909: {
      voice: 'Assets/voice/kelantan-1909.mp3',
      subtitles: [
        [0.00, "In 1909, Siam handed Kelantan to Britain, and British advisers took charge."],
        [6.43, "Their new taxes and rules caused anger."],
        [9.61, "In 1915, an old fighter named Tok Janggut led a revolt, and was killed."]
      ]
    },
    1941: {
      voice: 'Assets/voice/kelantan-1941.mp3',
      subtitles: [
        [0.00, "Just after midnight on 8 December 1941, Japanese troops landed on the beaches of Kota Bharu."],
        [7.53, "The Pacific war had begun, and Kelantan was one of the first places to feel it."]
      ]
    },
    1943: {
      voice: 'Assets/voice/kelantan-1943.mp3',
      subtitles: [
        [0.00, "In 1943, Japan gave Kelantan to Thailand."],
        [4.44, "One occupier had replaced another, and once again, nobody asked the people."]
      ]
    },
    1945: {
      voice: 'Assets/voice/kelantan-1945.mp3',
      subtitles: [
        [0.00, "In 1945, the Thais left and the British returned."],
        [4.85, "Kelantan’s people had lived under three flags in four years."],
        [9.27, "Now they wanted their own."]
      ]
    }
  },
  terengganu: {
    1909: {
      voice: 'Assets/voice/terengganu-1909.mp3',
      subtitles: [
        [0.00, "In 1909, Siam signed Terengganu over to Britain."],
        [4.60, "But Terengganu insisted it had never been Siam’s to give."],
        [8.57, "For ten years, it accepted only a British agent, and kept ruling itself."]
      ]
    },
    1919: {
      voice: 'Assets/voice/terengganu-1919.mp3',
      subtitles: [
        [0.00, "In 1919, J.L. Humphreys became Terengganu’s first British Adviser."],
        [6.08, "The last Malay state to hold out had given way."],
        [9.62, "But in 1928, its farmers rose up against British land and tax rules."]
      ]
    },
    1941: {
      voice: 'Assets/voice/terengganu-1941.mp3',
      subtitles: [
        [0.00, "In December 1941, Japanese forces moved down the east coast from Kelantan."],
        [6.17, "Terengganu was soon under occupation, and the British were gone."]
      ]
    },
    1943: {
      voice: 'Assets/voice/terengganu-1943.mp3',
      subtitles: [
        [0.00, "Terengganu had always said it was never Siam’s."],
        [3.70, "In 1943, Japan gave it to Thailand anyway."],
        [7.55, "It would last less than two years."]
      ]
    },
    1945: {
      voice: 'Assets/voice/terengganu-1945.mp3',
      subtitles: [
        [0.00, "In 1945, Terengganu passed back to the British."],
        [4.14, "Three years later it joined the Federation of Malaya,"],
        [7.36, "one step closer to ruling itself again."]
      ]
    }
  },
  pahang: {
    1500: {
      voice: 'Assets/voice/pahang-1500.mp3',
      subtitles: [
        [0.00, "For centuries, Pahang was tied to its powerful neighbours,"],
        [3.90, "as part of the realm of Johor until 1861."],
        [7.83, "As other states fell under British control, Pahang held out longer than most."]
      ]
    },
    1888: {
      voice: 'Assets/voice/pahang-1888.mp3',
      subtitles: [
        [0.00, "In 1888, a British subject named Goh Hui was murdered near the palace."],
        [6.11, "Under pressure, Sultan Ahmad accepted a Resident."],
        [9.83, "Dato’ Bahaman, Tok Gajah and young Mat Kilau took to the jungle and fought,"],
        [14.96, "until they were driven out in 1895."]
      ]
    },
    1942: {
      voice: 'Assets/voice/pahang-1942.mp3',
      subtitles: [
        [0.00, "Off the coast of Pahang, in December 1941, Japanese planes sank two great British warships."],
        [7.99, "Within weeks Kuantan had fallen, and by early 1942, Japan held the state."]
      ]
    },
    1945: {
      voice: 'Assets/voice/pahang-1945.mp3',
      subtitles: [
        [0.00, "The British returned in 1945, and soon faced a new war in Pahang’s jungles."],
        [6.82, "In 1951, communist fighters ambushed and killed the British High Commissioner,"],
        [12.39, "on the road to Fraser’s Hill."]
      ]
    }
  },
  selangor: {
    1500: {
      voice: 'Assets/voice/selangor-1500.mp3',
      subtitles: [
        [0.00, "Malay chiefs ruled this coast until Bugis nobles made Selangor a sultanate in 1766."],
        [7.28, "Then came the tin rush."],
        [9.49, "Thousands of Chinese miners arrived,"],
        [11.91, "and rival princes fought over the riches in the Klang War."],
        [15.55, "Kuala Lumpur burned, and Yap Ah Loy rebuilt it."]
      ]
    },
    1874: {
      voice: 'Assets/voice/selangor-1874.mp3',
      subtitles: [
        [0.00, "After the Klang War, Britain sent a Resident to advise the Sultan."],
        [4.85, "In truth, the Resident ruled."],
        [7.80, "Tin built a railway town out of Kuala Lumpur,"],
        [10.59, "and it became capital of the Federated Malay States."]
      ]
    },
    1942: {
      voice: 'Assets/voice/selangor-1942.mp3',
      subtitles: [
        [0.00, "On 11 January 1942, the Japanese entered Kuala Lumpur."],
        [5.71, "The British had already left."],
        [7.75, "The capital of the Federated Malay States had fallen without a fight."]
      ]
    },
    1945: {
      voice: 'Assets/voice/selangor-1945.mp3',
      subtitles: [
        [0.00, "In 1945, the British were back in Kuala Lumpur."],
        [4.35, "The next year, Malays gathered in the city to oppose the Malayan Union."],
        [9.27, "Their protest worked."],
        [10.75, "In 1948, it was replaced by the Federation of Malaya."]
      ]
    }
  },
  ns: {
    1500: {
      voice: 'Assets/voice/negeri-sembilan-1500.mp3',
      subtitles: [
        [0.00, "Negeri Sembilan means the nine states."],
        [3.49, "They were settled by the Minangkabau, who crossed the sea from Sumatra."],
        [7.65, "With them came Adat Perpatih, a custom that passes family lines through the mother."],
        [13.15, "It still lives on today."]
      ]
    },
    1874: {
      voice: 'Assets/voice/negeri-sembilan-1874.mp3',
      subtitles: [
        [0.00, "In 1874, two chiefs fought over the tin of Sungai Ujong."],
        [5.39, "Britain backed one of them, and sent in a Resident."],
        [8.70, "Then, one by one, the neighbouring chiefdoms came under British control."]
      ]
    },
    1895: {
      voice: 'Assets/voice/negeri-sembilan-1895.mp3',
      subtitles: [
        [0.00, "In 1895, the chiefdoms were joined into one state, under British protection."],
        [6.17, "The nine states were now a single Negeri Sembilan, with a British Resident."]
      ]
    },
    1942: {
      voice: 'Assets/voice/negeri-sembilan-1942.mp3',
      subtitles: [
        [0.00, "In January 1942, Japan reached Negeri Sembilan."],
        [4.89, "Near Gemas, Australian troops set an ambush and struck hard."],
        [9.71, "But they could not stop the advance."]
      ]
    },
    1945: {
      voice: 'Assets/voice/negeri-sembilan-1945.mp3',
      subtitles: [
        [0.00, "In 1945, the British returned to Negeri Sembilan."],
        [4.50, "After a failed Malayan Union, it joined the Federation of Malaya in 1948."]
      ]
    }
  },
  melaka: {
    1500: {
      voice: 'Assets/voice/melaka-1500.mp3',
      subtitles: [
        [0.00, "In 1500, Melaka was at its height."],
        [3.37, "Its sultans controlled the narrow strait between Sumatra and the peninsula,"],
        [7.91, "and ships from China, India and Arabia all met in its harbour."],
        [12.68, "It was a prize, and Europe had noticed."]
      ]
    },
    1795: {
      voice: 'Assets/voice/melaka-1795.mp3',
      subtitles: [
        [0.00, "In 1795, with Europe at war, Britain took over Melaka from the Dutch,"],
        [5.83, "to keep it out of French hands."],
        [8.17, "It was only meant to be for a while."]
      ]
    },
    1818: {
      voice: 'Assets/voice/melaka-1818.mp3',
      subtitles: [
        [0.00, "With Napoleon beaten, Britain gave Melaka back to the Dutch in 1818."],
        [5.69, "It did not last."],
        [7.39, "In 1824, the two powers struck a bargain, and Melaka was traded for Bencoolen, in Sumatra."]
      ]
    },
    1825: {
      voice: 'Assets/voice/melaka-1825.mp3',
      subtitles: [
        [0.00, "In 1825, Melaka became British for good."],
        [4.27, "When taxes reached the inland district of Naning, its chief, Dol Said, refused to pay."],
        [10.67, "He beat back the first British force in 1831."],
        [14.54, "It took a second, larger one to defeat him."]
      ]
    },
    1942: {
      voice: 'Assets/voice/melaka-1942.mp3',
      subtitles: [
        [0.00, "In January 1942, Melaka changed hands yet again."],
        [4.84, "First Portuguese, then Dutch, then British."],
        [8.45, "Now, it was Japanese."]
      ]
    },
    1945: {
      voice: 'Assets/voice/melaka-1945.mp3',
      subtitles: [
        [0.00, "The British returned to Melaka in 1945, for the last time."],
        [5.17, "And in 1956, it was here that Tunku Abdul Rahman came to announce the news."],
        [11.31, "A date for independence had been set."]
      ]
    }
  },
  johor: {
    1500: {
      voice: 'Assets/voice/johor-1500.mp3',
      subtitles: [
        [0.00, "When the Portuguese took Melaka, its royal family founded a new kingdom, Johor."],
        [6.15, "For a century it fought both Portugal and Aceh."],
        [10.22, "In 1641, it helped the Dutch take Melaka."],
        [14.46, "Later, Sultan Abu Bakar made it rich on gambier and pepper."]
      ]
    },
    1885: {
      voice: 'Assets/voice/johor-1885.mp3',
      subtitles: [
        [0.00, "In 1885, Johor made a bargain."],
        [3.72, "Britain would control its dealings with the world,"],
        [6.57, "and the Sultan would keep control at home."],
        [9.52, "While its neighbours took orders from British Residents, Johor ran itself."]
      ]
    },
    1914: {
      voice: 'Assets/voice/johor-1914.mp3',
      subtitles: [
        [0.00, "By 1914, Johor was the last state still holding the British at arm’s length."],
        [6.31, "That May, the Sultan was made to accept a British General Adviser,"],
        [10.59, "and Johor’s independence was over."]
      ]
    },
    1942: {
      voice: 'Assets/voice/johor-1942.mp3',
      subtitles: [
        [0.00, "Johor was Britain’s last stand on the peninsula."],
        [3.76, "Muar fell in mid January 1942."],
        [7.28, "On the thirty-first, the last British troops crossed to Singapore and blew a hole in the causeway behind them."]
      ]
    },
    1945: {
      voice: 'Assets/voice/johor-1945.mp3',
      subtitles: [
        [0.00, "When the British returned, they tried to take power from the Malay rulers."],
        [4.76, "Dato’ Onn Jaafar led the resistance, and in 1946,"],
        [9.22, "a new party, UMNO, was founded in Johor Bahru."]
      ]
    }
  },
  singapore: {
    1500: {
      voice: 'Assets/voice/singapore-1500.mp3',
      subtitles: [
        [0.00, "Long before the skyscrapers, Singapore was a small island on the edge of other kingdoms."],
        [6.34, "It belonged first to Melaka, and then to the sultans of Johor and Riau."]
      ]
    },
    1819: {
      voice: 'Assets/voice/singapore-1819.mp3',
      subtitles: [
        [0.00, "In 1819, Stamford Raffles found Johor’s royal family divided over the throne."],
        [6.50, "He recognised Tengku Hussein as sultan, and in return, won a trading post."],
        [11.95, "By 1824 the whole island was British, and by 1832, capital of the Straits Settlements."]
      ]
    },
    1942: {
      voice: 'Assets/voice/singapore-1942.mp3',
      subtitles: [
        [0.00, "Britain called Singapore a fortress."],
        [3.10, "On 15 February 1942, it surrendered."],
        [7.32, "Japan renamed it Syonan, and in the weeks that followed,"],
        [11.24, "thousands of Chinese civilians were rounded up and killed."]
      ]
    },
    1945: {
      voice: 'Assets/voice/singapore-1945.mp3',
      subtitles: [
        [0.00, "The British returned in September 1945, but faith in them was broken."],
        [6.08, "In 1946, Singapore became a colony on its own, apart from Malaya."],
        [11.48, "By 1959, it was governing itself."]
      ]
    }
  },
  sarawak: {
    1500: {
      voice: 'Assets/voice/sarawak-1500.mp3',
      subtitles: [
        [0.00, "In 1500, Sarawak was part of the Brunei Sultanate."],
        [4.50, "But Brunei’s power was strongest on the coast."],
        [7.82, "Deep inland, along the rivers, the Dayak peoples largely ruled themselves."]
      ]
    },
    1841: {
      voice: 'Assets/voice/sarawak-1841.mp3',
      subtitles: [
        [0.00, "In 1841, James Brooke was given the Kuching area for helping Brunei end a revolt."],
        [6.57, "His family ruled for a hundred years as the White Rajahs, pushing their borders outward."],
        [12.90, "Rentap and Sharif Masahor fought them."],
        [16.06, "In 1910, oil was struck at Miri."]
      ]
    },
    1941: {
      voice: 'Assets/voice/sarawak-1941.mp3',
      subtitles: [
        [0.00, "In December 1941, Japan came for the oil."],
        [4.53, "Its troops landed at Miri, then took Kuching on Christmas Eve."],
        [8.93, "After a hundred years, the rule of the White Rajahs was broken."]
      ]
    },
    1945: {
      voice: 'Assets/voice/sarawak-1945.mp3',
      subtitles: [
        [0.00, "In 1946, the last White Rajah gave Sarawak to Britain."],
        [5.15, "Many refused to accept it."],
        [7.37, "In 1949, Rosli Dhobi stabbed the British governor, Duncan Stewart, who later died."],
        [14.21, "Still, the British stayed."]
      ]
    }
  },
  sabah: {
    1500: {
      voice: 'Assets/voice/sabah-1500.mp3',
      subtitles: [
        [0.00, "Two sultans claimed the land we now call Sabah."],
        [3.41, "One ruled from Brunei, the other from Sulu."],
        [6.85, "In 1877 and 1878, both signed deals with foreign businessmen,"],
        [12.70, "and the land’s future was no longer theirs to decide."]
      ]
    },
    1881: {
      voice: 'Assets/voice/sabah-1881.mp3',
      subtitles: [
        [0.00, "In 1881, Sabah was handed not to a king, but to a company."],
        [5.79, "The British North Borneo Company ruled for profit, and taxed its people."],
        [11.41, "Mat Salleh fought back until he was killed in 1900."],
        [15.91, "In 1915, the Murut rose at Rundum."]
      ]
    },
    1942: {
      voice: 'Assets/voice/sabah-1942.mp3',
      subtitles: [
        [0.00, "In January 1942, the Governor surrendered at Sandakan."],
        [4.91, "A revolt in Jesselton, led by Albert Kwok, was crushed in 1943."],
        [10.52, "Prisoners of war were marched from Sandakan through the jungle."],
        [14.36, "Only six survived."]
      ]
    },
    1945: {
      voice: 'Assets/voice/sabah-1945.mp3',
      subtitles: [
        [0.00, "The war left Sabah’s towns in ruins."],
        [3.15, "In 1946, the company that had ruled for sixty years handed the land to Britain,"],
        [9.57, "and it became a Crown colony."]
      ]
    }
  }
};

// Give each state its clips (clips set in data.js, like Melaka 1511, stay)
STATES.forEach(state => {
  const last = state.periods[state.periods.length - 1];
  state.eras = { ...ERA_VOICES[state.id], ...(last[1] === 'independent' && { [last[0]]: INDEPENDENCE }), ...state.eras };
});

// Dates on the slider that a recording also fits
function voiceMoment(moment, clip) {
  if (!moment || !clip) return;
  const { voice, subtitles, finale, film } = clip;
  Object.assign(moment, { voice, subtitles, finale, film, narration: subtitles.map(s => s[1]) });
}
const momentIn = y => KEY_MOMENTS.find(m => m.year === y);
voiceMoment(START_MOMENT, ERA_VOICES.melaka[1500]);
voiceMoment(momentIn(1786), STATES.find(s => s.id === 'penang'));
voiceMoment(momentIn(1841), ERA_VOICES.sarawak[1841]);
voiceMoment(momentIn(1874), ERA_VOICES.perak[1874]);
voiceMoment(momentIn(1881), ERA_VOICES.sabah[1881]);
voiceMoment(momentIn(1941), ERA_VOICES.kelantan[1941]);
voiceMoment(momentIn(1957), INDEPENDENCE);
voiceMoment(momentIn(1963), INDEPENDENCE);
