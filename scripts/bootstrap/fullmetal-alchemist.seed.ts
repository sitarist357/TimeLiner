// Fullmetal Alchemist seed, generated from research on 2026-11-27 (see DATA_NOTES).
import type { SeedTitle } from './seed-kit.ts';

export const SEED: SeedTitle[] = [
 {
  "id": "fma-manga",
  "title": "Fullmetal Alchemist",
  "type": "comic",
  "wiki": "Fullmetal Alchemist",
  "continuity": "fma-manga",
  "studio": "hiromu-arakawa",
  "platform": "monthly-sho-nen-gangan",
  "chars": [],
  "notes": "27 volumes, chapters 1-108, plus gaiden (see the volumes file). A later one-chapter prequel, 'The Journey Begins' (FMA Wiki, Story Arcs/Manga), is not a numbered chapter and is not included.",
  "units": [
   {
    "key": "",
    "rank": 1,
    "label": "Manga",
    "iu": {
     "y": 1914,
     "y2": 1915,
     "label": "Spring 1914 to spring 1915",
     "precision": "range",
     "confidence": "stated",
     "note": "Spring of 1914 | Ed and Al uncover Father Cornello's scheme at Reole (Chapter 1) ... Spring of 1915 | The battle between the homunculi (Chapter 85) /Ed and Al regain their bodies (Chapter 107) FMA Wiki (Timeline/Manga, titled 'Timeline (Manga / 2009 Anime)'), Amestrian calendar: the main story runs from spring 1914 (Chapter 1) to spring 1915 (Chapter 107). The same table also gives 1917 for 'Edward Elric and Winry Rockbell Marry (Offical GuideBook)', which is outside the main story and not used for the range.",
     "src": [
      "https://fma.fandom.com/wiki/Timeline/Manga?oldid=77660"
     ]
    },
    "rel": {
     "date": "2001-07-12",
     "end": "2010-06-11",
     "src": "Fullmetal Alchemist",
     "note": "Wikipedia: Fullmetal Alchemist ... was serialized in Square Enix's shōnen manga anthology magazine Monthly Shōnen Gangan between July 2001 and June 2010; the publisher later collected the individual chapters in 27 tankōbon volumes. (Infobox: first = July 12, 2001; last = June 11, 2010)"
    }
   }
  ]
 },
 {
  "id": "fma-brotherhood",
  "title": "Fullmetal Alchemist: Brotherhood",
  "type": "animated-series",
  "wiki": "Fullmetal Alchemist: Brotherhood",
  "continuity": "fma-manga",
  "studio": "bones",
  "platform": "mbs",
  "chars": [],
  "notes": "One 64-episode season. Studio per Wikipedia (Bones).",
  "links": [
   {
    "to": "fma-manga",
    "kind": "adapts",
    "note": "Faithful adaptation of the whole manga."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 2,
    "label": "Season 1",
    "episodes": 64,
    "iu": {
     "y": 1914,
     "y2": 1915,
     "label": "Spring 1914 to spring 1915",
     "precision": "range",
     "confidence": "stated",
     "note": "The FMA Wiki page 'Timeline (Manga / 2009 Anime)' gives \"Spring of 1914 | Ed and Al uncover Father Cornello's scheme at Reole (Chapter 1)\" and \"Spring of 1915 | The battle between the homunculi (Chapter 85) /Ed and Al regain their bodies (Chapter 107)\". Brotherhood is the faithful adaptation of the manga, so the manga timeline applies (the FMA Wiki's single timeline page is shared by manga and the 2009 anime). Amestrian calendar.",
     "src": [
      "https://fma.fandom.com/wiki/Timeline/Manga?oldid=77660"
     ]
    },
    "rel": {
     "date": "2009-04-05",
     "end": "2010-07-04",
     "src": "Fullmetal Alchemist: Brotherhood",
     "note": "Wikipedia: The anime series premiered on April 5, 2009, on MBS and TBS's Sunday 5:30 p.m. JST anime timeblock ... It ran for a total of 64 episodes on MBS, TBS, and its JNN affiliates from April 2009 to July 2010. (Episode 64 air date 2010-07-04 per the List of Fullmetal Alchemist: Brotherhood episodes.)"
    }
   }
  ]
 },
 {
  "id": "fma-sacred-star-of-milos",
  "title": "Fullmetal Alchemist: The Sacred Star of Milos",
  "type": "animated-film",
  "wiki": "Fullmetal Alchemist: The Sacred Star of Milos",
  "continuity": "fma-manga",
  "studio": "bones",
  "platform": "theatrical",
  "chars": [],
  "notes": "Wikipedia gives two Film date entries (Tokyo premiere 2011-05-02, Japan 2011-07-02); the prose says it premiered July 2, 2011.",
  "links": [
   {
    "to": "fma-brotherhood",
    "kind": "spinoff",
    "note": "Original story set during Brotherhood."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 3,
    "label": "Film",
    "iu": {
     "y": 1914,
     "y2": 1915,
     "label": "During Brotherhood (1914-1915)",
     "precision": "range",
     "confidence": "disputed",
     "note": "\"This likely places the events of the film somewhere around episode 21 of Brotherhood. Alphonse has learned to transmute with only his hands, but Mustang's subordinates have not yet been split up\" (Wikipedia). FMA Wiki: \"The film is technically non-canon, as it does not fit into the Brotherhood timeline ... the movie takes place around episode 20 of Brotherhood\". No source gives a year. It is set within Brotherhood's story (Wikipedia: 'set during the second anime's storyline'), whose span is 1914-1915 (FMA Wiki timeline), so the range is the series span, not a precise year. Wikipedia says around episode 21, the FMA Wiki around episode 20, and the FMA Wiki calls it technically non-canon; hence disputed. Placed in the manga continuity because the sources set it during Brotherhood.",
     "src": [
      "https://fma.fandom.com/wiki/The_Sacred_Star_of_Milos?oldid=78096"
     ]
    },
    "rel": {
     "date": "2011-07-02",
     "end": null,
     "src": "Fullmetal Alchemist: The Sacred Star of Milos",
     "note": "Wikipedia: The film premiered on July 2, 2011. (Infobox: Film date 2011-5-2 Tokyo; 2011-7-2 Japan.)"
    }
   }
  ]
 },
 {
  "id": "fma-2003-anime",
  "title": "Fullmetal Alchemist (2003)",
  "type": "animated-series",
  "wiki": "Fullmetal Alchemist (TV series)",
  "continuity": "fma-2003",
  "studio": "bones",
  "platform": "mbs",
  "chars": [],
  "notes": "51 episodes (Wikipedia infobox num_episodes = 51).",
  "links": [
   {
    "to": "fma-manga",
    "kind": "adapts",
    "note": "Loose adaptation that goes its own way after the first dozen or so episodes; separate continuity."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 4,
    "label": "Season 1",
    "episodes": 51,
    "iu": {
     "y": 1914,
     "y2": 1915,
     "label": "1914-1915 (disputed)",
     "precision": "range",
     "confidence": "disputed",
     "note": "Complete Book: Story Side timeline (FMA Wiki, Timeline/2003 Anime): 1914 \"Ed and Al uncover Father Cornello's scheme at Reole\"; 1915 \"Mustang fights and kills King Bradley\", \"Ed and Al sacrifice themselves to bring the other back\". Conqueror of Shamballa Absolute Cinema Guide table on the same page: Amestris 1914 \"Maes Hughes is murdered by Envy\", \"King Bradley is killed\", \"Ed, Hohenheim, and Envy go through the Gate\". Two timelines on the FMA Wiki page disagree: the Complete Book spreads the story over 1914 and 1915 (with epilogue 1916 and 1921), the film guide puts Hughes's death, Bradley's death and the Gate crossing in Amestris 1914. Marked disputed; the range is the wider reading. Amestrian calendar.",
     "src": [
      "https://fma.fandom.com/wiki/Timeline/2003_Anime?oldid=77990"
     ]
    },
    "rel": {
     "date": "2003-10-04",
     "end": "2004-10-02",
     "src": "Fullmetal Alchemist (TV series)",
     "note": "Wikipedia: the series aired in Japan on MBS and TBS from October 4, 2003, to October 2, 2004. (51 episodes)"
    }
   }
  ]
 },
 {
  "id": "fma-conqueror-of-shamballa",
  "title": "Fullmetal Alchemist the Movie: Conqueror of Shamballa",
  "type": "animated-film",
  "wiki": "Fullmetal Alchemist the Movie: Conqueror of Shamballa",
  "continuity": "fma-2003",
  "studio": "bones",
  "platform": "theatrical",
  "chars": [],
  "notes": "Fan-wiki page for the film: https://fma.fandom.com/wiki/Conqueror_of_Shamballa?oldid=78393.",
  "links": [
   {
    "to": "fma-2003-anime",
    "kind": "sequel",
    "note": "Sequel and conclusion to the 2003 series."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 5,
    "label": "Film",
    "iu": {
     "y": 1917,
     "y2": 1917,
     "label": "1917 (Earth 1923)",
     "precision": "year",
     "confidence": "stated",
     "note": "FMA Wiki (Timeline/2003 Anime, Conqueror of Shamballa Absolute Cinema Guide table): Year (Earth) 1923, Year (Amestris) 1917: \"Armored soldiers appear through the Gate in Reole\", \"Armored soldiers appear through the Gate in Central\"; Earth: \"November: The Munich Putsch occurs\". FMA Wiki film page: \"The film is set two years after the series and takes place mainly in 1923 Germany\". Amestrian year 1917 corresponds to Earth 1923 (the film is mostly set in Munich). The FMA Wiki film page's 'two years after the series' fits the Complete Book's 1915 end (1915 + 2 = 1917), though not the 1914 reading.",
     "src": [
      "https://fma.fandom.com/wiki/Timeline/2003_Anime?oldid=77990"
     ]
    },
    "rel": {
     "date": "2005-07-23",
     "end": null,
     "src": "Fullmetal Alchemist the Movie: Conqueror of Shamballa",
     "note": "Wikipedia: The film premiered in Japan on July 23, 2005."
    }
   }
  ]
 },
 {
  "id": "fma-live-action-2017",
  "title": "Fullmetal Alchemist (2017 film)",
  "type": "film",
  "wiki": "Fullmetal Alchemist (film)",
  "continuity": "fma-live-action",
  "studio": "square-enix",
  "platform": "theatrical",
  "chars": [],
  "notes": "Distributor from the Fullmetal Alchemist (film) infobox (Warner Bros. Pictures in Japan, Netflix internationally). The 2017 film has the article; the 2022 films are described in its Sequels section. Studio shown is the 2017 film's infobox studio (Square Enix, OXYBOT); the 2022 films' studios are not given in the cached sources.",
  "links": [
   {
    "to": "fma-manga",
    "kind": "adapts",
    "note": "Live-action adaptation of the manga's first four volumes."
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 6,
    "label": "Film",
    "iu": {
     "label": "Covers the first four volumes",
     "precision": "relative",
     "confidence": "inferred",
     "note": "It was released in Japan by Warner Bros. Pictures on 1 December 2017. ... covering the first four volumes of the original storyline. No source gives an in-world year; ordered by release.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Fullmetal_Alchemist_%28film%29&oldid=1374270492"
     ]
    },
    "rel": {
     "date": "2017-12-01",
     "end": null,
     "src": "Fullmetal Alchemist (film)",
     "note": "Wikipedia: It was released in Japan by Warner Bros. Pictures on 1 December 2017. ... covering the first four volumes of the original storyline."
    }
   }
  ]
 },
 {
  "id": "fma-live-action-revenge-of-scar",
  "title": "Fullmetal Alchemist: The Revenge of Scar",
  "type": "film",
  "wiki": "Fullmetal Alchemist (film)",
  "continuity": "fma-live-action",
  "studio": "square-enix",
  "platform": "theatrical",
  "chars": [],
  "notes": "Distributor from the Fullmetal Alchemist (film) infobox (Warner Bros. Pictures in Japan, Netflix internationally). The 2017 film has the article; the 2022 films are described in its Sequels section. Studio shown is the 2017 film's infobox studio (Square Enix, OXYBOT); the 2022 films' studios are not given in the cached sources.",
  "links": [
   {
    "to": "fma-live-action-2017",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 7,
    "label": "Film",
    "iu": {
     "label": "After the 2017 film",
     "precision": "relative",
     "confidence": "inferred",
     "note": "In early March 2022, it was announced that two sequels would be released during the year ... They were released on 20 May and 24 June respectively. No source gives an in-world year; ordered by release.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Fullmetal_Alchemist_%28film%29&oldid=1374270492"
     ]
    },
    "rel": {
     "date": "2022-05-20",
     "end": null,
     "src": "Fullmetal Alchemist (film)",
     "note": "Wikipedia: In early March 2022, it was announced that two sequels would be released during the year ... They were released on 20 May and 24 June respectively."
    }
   }
  ]
 },
 {
  "id": "fma-live-action-final-alchemy",
  "title": "Fullmetal Alchemist: The Final Alchemy",
  "type": "film",
  "wiki": "Fullmetal Alchemist (film)",
  "continuity": "fma-live-action",
  "studio": "square-enix",
  "platform": "theatrical",
  "chars": [],
  "notes": "Distributor from the Fullmetal Alchemist (film) infobox (Warner Bros. Pictures in Japan, Netflix internationally). The 2017 film has the article; the 2022 films are described in its Sequels section. Title variants: the Wikipedia article text says 'The Final Alchemy', its infobox says 'The Last Transmutation', and the FMA Wiki page is 'Final Transmutation'; the prose title is used. Studio shown is the 2017 film's infobox studio (Square Enix, OXYBOT); the 2022 films' studios are not given in the cached sources.",
  "links": [
   {
    "to": "fma-live-action-revenge-of-scar",
    "kind": "sequel",
    "note": ""
   }
  ],
  "units": [
   {
    "key": "",
    "rank": 8,
    "label": "Film",
    "iu": {
     "label": "After The Revenge of Scar",
     "precision": "relative",
     "confidence": "inferred",
     "note": "In early March 2022, it was announced that two sequels would be released during the year ... They were released on 20 May and 24 June respectively. No source gives an in-world year; ordered by release.",
     "src": [
      "https://en.wikipedia.org/w/index.php?title=Fullmetal_Alchemist_%28film%29&oldid=1374270492"
     ]
    },
    "rel": {
     "date": "2022-06-24",
     "end": null,
     "src": "Fullmetal Alchemist (film)",
     "note": "Wikipedia: In early March 2022, it was announced that two sequels would be released during the year ... They were released on 20 May and 24 June respectively."
    }
   }
  ]
 }
];
