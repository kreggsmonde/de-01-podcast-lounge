// Daily Video History Log & Topic Registry
const PODCAST_HISTORY = [
  {
    "episode": 1,
    "topic": "The Art of Unhurried Mornings",
    "date": "2026-10-15T08:09:53.953606",
    "duration_sec": 75.28,
    "duration_min": 1.25,
    "video_file": "podcast_ep1_20261015_080823.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 2,
    "topic": "Finding Quiet in the Everyday: Cultivating Inner Peace",
    "date": "2026-10-15T08:49:32.789771",
    "duration_sec": 1121.69,
    "duration_min": 18.69,
    "video_file": "podcast_ep2_20261015_083217.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 3,
    "topic": "Die Kunst des achtsamen Atmens: Ein stiller Anker im Alltag",
    "date": "2026-10-17T11:52:43.068324",
    "duration_sec": 1350.96,
    "duration_min": 22.52,
    "video_file": "podcast_ep3_20261017_113811.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 4,
    "topic": "Die stille Kraft der Worte: Bewusst wählen, tiefer fühlen",
    "date": "2026-10-18T05:33:19.224643",
    "duration_sec": 1453.87,
    "duration_min": 24.23,
    "video_file": "podcast_ep4_20261018_051415.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 5,
    "topic": "Die sanfte Kunst des Loslassens: Raum schaffen für Neues",
    "date": "2026-10-19T05:43:27.178869",
    "duration_sec": 1288.82,
    "duration_min": 21.48,
    "video_file": "podcast_ep5_20261019_052544.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 6,
    "topic": "Die sanfte Melodie des Seins: Im Einklang mit dem Moment leben",
    "date": "2026-10-20T05:49:11.649465",
    "duration_sec": 1234.73,
    "duration_min": 20.58,
    "video_file": "podcast_ep6_20261020_052748.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 7,
    "topic": "Das leise Summen der Gedanken: Innere Klänge wahrnehmen und gestalten",
    "date": "2026-10-21T05:46:15.940459",
    "duration_sec": 1196.57,
    "duration_min": 19.94,
    "video_file": "podcast_ep7_20261021_052535.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 8,
    "topic": "Das leise Flüstern der Natur: Achtsamkeit im Freien neu entdecken",
    "date": "2026-10-22T05:48:38.613903",
    "duration_sec": 1318.56,
    "duration_min": 21.98,
    "video_file": "podcast_ep8_20261022_053142.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 9,
    "topic": "Das leise Echo der Stille: Gedanken sanft ordnen und Klarheit finden",
    "date": "2026-10-23T05:50:00.877565",
    "duration_sec": 1260.48,
    "duration_min": 21.01,
    "video_file": "podcast_ep9_20261023_052946.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 10,
    "topic": "Das leise Licht der Dankbarkeit: Momente der Fülle im Alltäglichen entdecken",
    "date": "2026-10-24T05:20:45.693627",
    "duration_sec": 1159.01,
    "duration_min": 19.32,
    "video_file": "podcast_ep10_20261024_050848.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 11,
    "topic": "Das leise Glühen des Selbstmitgefühls: Sanft zu dir selbst sein im Alltag",
    "date": "2026-10-25T05:42:08.607076",
    "duration_sec": 1304.3,
    "duration_min": 21.74,
    "video_file": "podcast_ep11_20261025_052455.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 12,
    "topic": "Das leise Fließen der Zeit: Momente bewusst genießen und Hektik entfliehen",
    "date": "2026-10-26T05:43:08.726545",
    "duration_sec": 1268.06,
    "duration_min": 21.13,
    "video_file": "podcast_ep12_20261026_052928.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 13,
    "topic": "Die sanfte Kunst des Zuhörens: Die Welt mit offenen Ohren empfangen",
    "date": "2026-10-27T06:08:20.041326",
    "duration_sec": 1325.69,
    "duration_min": 22.09,
    "video_file": "podcast_ep13_20261027_054534.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 14,
    "topic": "Das leise Leuchten des Augenblicks: Kleine Freuden im stillen Sein finden",
    "date": "2026-10-29T06:50:22.467667",
    "duration_sec": 1134.86,
    "duration_min": 18.91,
    "video_file": "podcast_ep14_20261029_063441.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 15,
    "topic": "Das leise Rauschen der Gedankenpausen: Raum schaffen für innere Ruhe",
    "date": "2026-10-30T06:48:39.148683",
    "duration_sec": 1110.53,
    "duration_min": 18.51,
    "video_file": "podcast_ep15_20261030_063438.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 16,
    "topic": "Das leise Lied der Langsamkeit: Den Wert des langsamen Gehens entdecken",
    "date": "2026-10-31T06:39:37.873829",
    "duration_sec": 1115.59,
    "duration_min": 18.59,
    "video_file": "podcast_ep16_20261031_062318.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 17,
    "topic": "Das leise Kichern des Glücks: Freude in den kleinen Dingen finden",
    "date": "2026-11-01T07:09:16.255124",
    "duration_sec": 1230.38,
    "duration_min": 20.51,
    "video_file": "podcast_ep17_20261101_065648.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 18,
    "topic": "Das leise Flüstern der Intuition: Den inneren Kompass sanft erspüren",
    "date": "2026-11-02T07:12:39.429659",
    "duration_sec": 1181.49,
    "duration_min": 19.69,
    "video_file": "podcast_ep18_20261102_065632.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 19,
    "topic": "Das leise Tanzen der Gedanken: Mit Anmut durch innere Landschaften gleiten",
    "date": "2026-11-03T07:36:25.012348",
    "duration_sec": 1137.14,
    "duration_min": 18.95,
    "video_file": "podcast_ep19_20261103_071923.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 20,
    "topic": "Das leise Weben der Träume: Innere Welten sanft erkunden",
    "date": "2026-11-04T07:14:08.011963",
    "duration_sec": 1202.93,
    "duration_min": 20.05,
    "video_file": "podcast_ep20_20261104_070157.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 21,
    "topic": "Das leise Murmeln der Natur: Den Klang der Stille in Geräuschen finden",
    "date": "2026-11-05T07:44:04.020411",
    "duration_sec": 1189.75,
    "duration_min": 19.83,
    "video_file": "podcast_ep21_20261105_072853.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 22,
    "topic": "Das leise Summen des Herzens: Den eigenen Rhythmus finden und ehren",
    "date": "2026-11-06T07:44:39.066217",
    "duration_sec": 1132.68,
    "duration_min": 18.88,
    "video_file": "podcast_ep22_20261106_072728.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 23,
    "topic": "Das leise Leuchten der Selbstakzeptanz: Dich selbst annehmen, genau so, wie du bist",
    "date": "2026-11-07T06:58:45.099063",
    "duration_sec": 1209.58,
    "duration_min": 20.16,
    "video_file": "podcast_ep23_20261107_064014.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 24,
    "topic": "Das leise Atmen der Erde: Erdung im Hier und Jetzt finden",
    "date": "2026-11-08T07:02:17.765555",
    "duration_sec": 1153.17,
    "duration_min": 19.22,
    "video_file": "podcast_ep24_20261108_064558.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 25,
    "topic": "Das leise Pulsieren des Lebens: Im sanften Rhythmus des Alltags ankommen",
    "date": "2026-11-09T07:33:46.995056",
    "duration_sec": 1060.32,
    "duration_min": 17.67,
    "video_file": "podcast_ep25_20261109_071759.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 26,
    "topic": "Das leise Schwingen der Gefühle: Sanfter Umgang mit inneren Wellen",
    "date": "2026-11-10T08:14:14.589799",
    "duration_sec": 1248.1,
    "duration_min": 20.8,
    "video_file": "podcast_ep26_20261110_075447.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 27,
    "topic": "Das leise Glitzern der Zufälle: Die Magie des Unerwarteten entdecken",
    "date": "2026-11-11T07:35:59.574624",
    "duration_sec": 1183.3,
    "duration_min": 19.72,
    "video_file": "podcast_ep27_20261111_071808.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 28,
    "topic": "Das leise Flüstern der Morgenröte: Den Tag sanft begrüßen",
    "date": "2026-11-12T08:06:40.464005",
    "duration_sec": 1142.21,
    "duration_min": 19.04,
    "video_file": "podcast_ep28_20261112_074830.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 29,
    "topic": "Das leise Schimmern der kleinen Momente: Glück im Alltäglichen finden",
    "date": "2026-11-13T07:45:07.500966",
    "duration_sec": 1227.82,
    "duration_min": 20.46,
    "video_file": "podcast_ep29_20261113_072608.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 30,
    "topic": "Das leise Echo der Erinnerung: Schätze der Vergangenheit sanft bergen",
    "date": "2026-11-14T07:21:43.538317",
    "duration_sec": 1185.79,
    "duration_min": 19.76,
    "video_file": "podcast_ep30_20261114_070713.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 31,
    "topic": "Das leise Einweben von Pausen: Die Kunst des Innehaltens im geschäftigen Tag",
    "date": "2026-11-15T07:33:15.297157",
    "duration_sec": 1222.25,
    "duration_min": 20.37,
    "video_file": "podcast_ep31_20261115_071839.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 32,
    "topic": "Das leise Flüstern der Morgenröte: Den Tag sanft begrüßen und mit innerer Ruhe beginnen",
    "date": "2026-11-16T07:39:03.992640",
    "duration_sec": 1182.82,
    "duration_min": 19.71,
    "video_file": "podcast_ep32_20261116_072343.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 33,
    "topic": "Das leise Rascheln der Blätter: Gedanken sanft sortieren im Herbstwind",
    "date": "2026-11-17T08:51:41.035213",
    "duration_sec": 1256.26,
    "duration_min": 20.94,
    "video_file": "podcast_ep33_20261117_083614.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 34,
    "topic": "Das leise Summen der Selbstfürsorge: Energie tanken im sanften Rhythmus",
    "date": "2026-11-18T08:16:27.246950",
    "duration_sec": 1246.2,
    "duration_min": 20.77,
    "video_file": "podcast_ep34_20261118_080006.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 35,
    "topic": "Das leise Summen der Selbstakzeptanz: Dich selbst annehmen, genau so, wie du bist",
    "date": "2026-11-19T08:19:40.875137",
    "duration_sec": 1141.03,
    "duration_min": 19.02,
    "video_file": "podcast_ep35_20261119_080226.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 36,
    "topic": "Das leise Wiegen der Gelassenheit: Sanfte Akzeptanz für unperfekte Momente",
    "date": "2026-11-20T08:07:06.692595",
    "duration_sec": 1187.16,
    "duration_min": 19.79,
    "video_file": "podcast_ep36_20261120_075218.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 37,
    "topic": "Das leise Glitzern der Geduld: Raum für das Ungeformte schaffen",
    "date": "2026-11-21T08:04:53.842399",
    "duration_sec": 1199.59,
    "duration_min": 19.99,
    "video_file": "podcast_ep37_20261121_074702.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 38,
    "topic": "Das leise Summen des Augenblicks: Die Kunst, im Hier und Jetzt zu verweilen",
    "date": "2026-11-22T07:53:02.468044",
    "duration_sec": 1238.33,
    "duration_min": 20.64,
    "video_file": "podcast_ep38_20261122_073400.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 39,
    "topic": "Das leise Nachklingen der Worte: Achtsam sprechen und zuhören für tiefere Verbindungen",
    "date": "2026-11-23T08:39:14.286370",
    "duration_sec": 1356.0,
    "duration_min": 22.6,
    "video_file": "podcast_ep39_20261123_082124.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 40,
    "topic": "Das leise Entfalten der Kreativität: Den eigenen inneren Schaffensfluss sanft entdecken",
    "date": "2026-11-24T10:49:16.527294",
    "duration_sec": 1245.72,
    "duration_min": 20.76,
    "video_file": "podcast_ep40_20261124_103005.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 41,
    "topic": "Das leise Flüstern der Vorfreude: Die Schönheit des Wartens entdecken",
    "date": "2026-11-25T09:37:01.093098",
    "duration_sec": 1223.23,
    "duration_min": 20.39,
    "video_file": "podcast_ep41_20261125_091838.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 42,
    "topic": "Das leise Wandern der Gedankenpfade: Orientierung im inneren Labyrinth finden",
    "date": "2026-11-26T09:12:56.628992",
    "duration_sec": 1179.96,
    "duration_min": 19.67,
    "video_file": "podcast_ep42_20261126_085740.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 43,
    "topic": "Das leise Echo der Stille: Innere Resonanz im Alltagsrauschen finden",
    "date": "2026-11-27T09:28:53.603646",
    "duration_sec": 1298.76,
    "duration_min": 21.65,
    "video_file": "podcast_ep43_20261127_091041.mp4",
    "platform": "Facebook"
  },
  {
    "episode": 44,
    "topic": "Das leise Wiegen des Loslassens: Sanftigkeit im Wandel finden",
    "date": "2026-11-28T08:45:35.770142",
    "duration_sec": 1233.21,
    "duration_min": 20.55,
    "video_file": "podcast_ep44_20261128_083124.mp4",
    "platform": "None"
  },
  {
    "episode": 45,
    "topic": "Das leise Fließen der Zeit: Den Moment als Geschenk begreifen",
    "date": "2026-11-29T08:19:37.859763",
    "duration_sec": 1250.02,
    "duration_min": 20.83,
    "video_file": "podcast_ep45_20261129_080025.mp4",
    "platform": "None"
  },
  {
    "episode": 46,
    "topic": "Das leise Summen der Zufriedenheit: Den inneren Reichtum entdecken",
    "date": "2026-11-30T09:20:53.900181",
    "duration_sec": 1212.67,
    "duration_min": 20.21,
    "video_file": "podcast_ep46_20261130_090912.mp4",
    "platform": "None"
  },
  {
    "episode": 47,
    "topic": "Das leise Leuchten der Dankbarkeit: Den Wert des Gegebenen sanft erkennen",
    "date": "2026-12-01T17:03:31.806753",
    "duration_sec": 1225.22,
    "duration_min": 20.42,
    "video_file": "podcast_ep47_20261201_164455.mp4",
    "platform": "None"
  },
  {
    "episode": 48,
    "topic": "Das leise Lauschen der Stille: Den inneren Raum für Klarheit entdecken",
    "date": "2026-12-02T22:24:15.262394",
    "duration_sec": 1221.74,
    "duration_min": 20.36,
    "video_file": "podcast_ep48_20261202_220910.mp4",
    "platform": "None"
  },
  {
    "episode": 49,
    "topic": "How to Stop Translating in Your Head",
    "date": "2026-12-04T01:48:33.375296",
    "duration_sec": 1405.13,
    "duration_min": 23.42,
    "video_file": "podcast_ep49_20261204_013316.mp4",
    "platform": "None"
  },
  {
    "episode": 50,
    "topic": "Das leise Glühen der Selbstmitgefühls: Freundschaft mit dir selbst schließen",
    "date": "2026-12-05T08:47:18.431858",
    "duration_sec": 1221.77,
    "duration_min": 20.36,
    "video_file": "podcast_ep50_20261205_083300.mp4",
    "platform": "None"
  },
  {
    "episode": 51,
    "topic": "Das leise Weben des Moments: Die Kunst, im Hier und Jetzt anzukommen und zu bleiben",
    "date": "2026-12-06T08:33:32.220989",
    "duration_sec": 1202.21,
    "duration_min": 20.04,
    "video_file": "podcast_ep51_20261206_081907.mp4",
    "platform": "None"
  },
  {
    "episode": 52,
    "topic": "Das leise Summen der inneren Wahrheit: Deinem Bauchgefühl lauschen lernen",
    "date": "2026-12-07T09:21:36.050163",
    "duration_sec": 1228.82,
    "duration_min": 20.48,
    "video_file": "podcast_ep52_20261207_090723.mp4",
    "platform": "None"
  },
  {
    "episode": 53,
    "topic": "Das leise Glitzern der Neugier: Den Geist für Neues öffnen",
    "date": "2026-12-08T11:38:23.671523",
    "duration_sec": 1130.59,
    "duration_min": 18.84,
    "video_file": "podcast_ep53_20261208_112444.mp4",
    "platform": "None"
  },
  {
    "episode": 54,
    "topic": "Das leise Einatmen der Ruhe: Den inneren Kompass neu kalibrieren",
    "date": "2026-12-09T12:23:48.914942",
    "duration_sec": 1261.87,
    "duration_min": 21.03,
    "video_file": "podcast_ep54_20261209_120500.mp4",
    "platform": "None"
  },
  {
    "episode": 55,
    "topic": "Das leise Leuchten der Selbstermutigung: Deine innere Stimme sanft stärken",
    "date": "2026-12-10T15:24:02.745150",
    "duration_sec": 1157.69,
    "duration_min": 19.29,
    "video_file": "podcast_ep55_20261210_150613.mp4",
    "platform": "None"
  },
  {
    "episode": 56,
    "topic": "Das leise Flüstern der Natur: Innere Einkehr im Rhythmus der Jahreszeiten",
    "date": "2026-12-11T16:31:08.660130",
    "duration_sec": 1225.3,
    "duration_min": 20.42,
    "video_file": "podcast_ep56_20261211_161603.mp4",
    "platform": "None"
  },
  {
    "episode": 57,
    "topic": "Das leise Glühen der Inspiration: Den Funken des Neuen sanft entfachen",
    "date": "2026-12-12T15:20:26.115397",
    "duration_sec": 1253.64,
    "duration_min": 20.89,
    "video_file": "podcast_ep57_20261212_150834.mp4",
    "platform": "None"
  },
  {
    "episode": 58,
    "topic": "Das leise Atmen des Wandels: Sanft durch Übergänge gleiten",
    "date": "2026-12-13T14:11:02.474535",
    "duration_sec": 1228.1,
    "duration_min": 20.47,
    "video_file": "podcast_ep58_20261213_135700.mp4",
    "platform": "None"
  },
  {
    "episode": 59,
    "topic": "Das leise Flüstern der Erdung: Festen Stand im Hier und Jetzt finden",
    "date": "2026-12-14T15:14:29.442009",
    "duration_sec": 1327.87,
    "duration_min": 22.13,
    "video_file": "podcast_ep59_20261214_145826.mp4",
    "platform": "None"
  },
  {
    "episode": 60,
    "topic": "Das leise Murmeln der Möglichkeiten: Den eigenen Weg sanft erkunden",
    "date": "2026-12-15T20:11:26.716631",
    "duration_sec": 1265.23,
    "duration_min": 21.09,
    "video_file": "podcast_ep60_20261215_195311.mp4",
    "platform": "None"
  },
  {
    "episode": 61,
    "topic": "Das leise Glühen der Selbstliebe: Dein innerer Anker im Sturm",
    "date": "2026-12-16T12:12:04.501535",
    "duration_sec": 1157.88,
    "duration_min": 19.3,
    "video_file": "podcast_ep61_20261216_115815.mp4",
    "platform": "None"
  },
  {
    "episode": 62,
    "topic": "Das leise Summen der Dankbarkeit im Kleinen: Freude in alltäglichen Momenten entdecken",
    "date": "2026-12-17T06:57:37.426229",
    "duration_sec": 1209.19,
    "duration_min": 20.15,
    "video_file": "podcast_ep62_20261217_064312.mp4",
    "platform": "None"
  },
  {
    "episode": 63,
    "topic": "Das leise Flüstern der Selbstreflexion: Den inneren Dialog liebevoll gestalten",
    "date": "2026-12-18T06:16:58.318305",
    "duration_sec": 1252.32,
    "duration_min": 20.87,
    "video_file": "podcast_ep63_20261218_055853.mp4",
    "platform": "None"
  },
  {
    "episode": 64,
    "topic": "Das leise Summen der Achtsamkeit im Alltag: Kleine Inseln der Ruhe schaffen",
    "date": "2026-12-19T05:59:06.310188",
    "duration_sec": 1286.23,
    "duration_min": 21.44,
    "video_file": "podcast_ep64_20261219_054727.mp4",
    "platform": "None"
  },
  {
    "episode": 65,
    "topic": "Finding Solace in Solitude",
    "date": "2026-12-20T05:59:59.368176",
    "duration_sec": 1404.65,
    "duration_min": 23.41,
    "video_file": "podcast_ep65_20261220_054522.mp4",
    "platform": "None"
  },
  {
    "episode": 66,
    "topic": "The Language of Kindness",
    "date": "2026-12-21T06:46:10.119805",
    "duration_sec": 1403.81,
    "duration_min": 23.4,
    "video_file": "podcast_ep66_20261221_063134.mp4",
    "platform": "None"
  },
  {
    "episode": 67,
    "topic": "Das leise Lauschen der Stille: Den inneren Kompass für Klarheit finden",
    "date": "2026-12-22T07:28:35.835736",
    "duration_sec": 1209.43,
    "duration_min": 20.16,
    "video_file": "podcast_ep67_20261222_070732.mp4",
    "platform": "None"
  },
  {
    "episode": 68,
    "topic": "Das leise Flüstern der Akzeptanz: Sanft den gegenwärtigen Moment umarmen",
    "date": "2026-12-23T06:58:15.780491",
    "duration_sec": 1197.38,
    "duration_min": 19.96,
    "video_file": "podcast_ep68_20261223_064024.mp4",
    "platform": "None"
  },
  {
    "episode": 69,
    "topic": "Das leise Glühen der inneren Zufriedenheit: Die Kunst, im Unperfekten das Gute zu sehen",
    "date": "2026-12-24T07:15:28.390017",
    "duration_sec": 1259.97,
    "duration_min": 21.0,
    "video_file": "podcast_ep69_20261224_065720.mp4",
    "platform": "None"
  },
  {
    "episode": 70,
    "topic": "Das leise Lächeln des Ankommens: Sanft im eigenen Leben Wurzeln schlagen",
    "date": "2026-12-25T07:22:25.036753",
    "duration_sec": 1276.8,
    "duration_min": 21.28,
    "video_file": "podcast_ep70_20261225_070816.mp4",
    "platform": "None"
  },
  {
    "episode": 71,
    "topic": "Das leise Weben des Friedens: Deine innere Oase im Hier und Jetzt erschaffen",
    "date": "2026-12-26T07:04:42.489766",
    "duration_sec": 1253.57,
    "duration_min": 20.89,
    "video_file": "podcast_ep71_20261226_064929.mp4",
    "platform": "None"
  }
];
if (typeof module !== 'undefined' && module.exports) { module.exports = PODCAST_HISTORY; }
if (typeof window !== 'undefined') { window.PODCAST_HISTORY = PODCAST_HISTORY; }
