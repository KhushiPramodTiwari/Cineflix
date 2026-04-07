// ─────────────────────────────────────────────────────────────
// REAL TMDB IMAGE CDN  — no API key needed, direct public CDN
// Base: https://image.tmdb.org/t/p/
// w500  = landscape card thumb
// w342  = portrait (top 10)
// w1280 = hero backdrop
// ─────────────────────────────────────────────────────────────
const T = 'https://image.tmdb.org/t/p/';

const SHOWS = [
  { title:'Stranger Things', match:97, year:2025, ep:'5 Seasons', prog:72, rating:'TV-14', genres:'Supernatural, Mystery, Horror',
    cast:'Millie Bobby Brown, Finn Wolfhard, Winona Ryder', creators:'The Duffer Brothers',
    desc:'When a young boy vanishes, a small town uncovers a mystery involving secret experiments and one strange little girl.',
    tags:['Supernatural','80s Nostalgia','Mystery','Sci-Fi'],
    img:  'https://m.media-amazon.com/images/M/MV5BMDZkYmVhNjMtNWU4MC00MDQxLWE3MjYtZGMzZWI1ZjhlOWJmXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_FMjpg_UX1000_.jpg',
imgP: 'https://m.media-amazon.com/images/M/MV5BMDZkYmVhNjMtNWU4MC00MDQxLWE3MjYtZGMzZWI1ZjhlOWJmXkEyXkFqcGdeQXVyMTkxNjUyNQ@@._V1_FMjpg_UX1000_.jpg',
hero: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1920&q=95'},

  { title:'Wednesday', match:98, year:2023, ep:'2 Seasons', prog:45, rating:'TV-14', genres:'Comedy, Fantasy, Mystery',
    cast:'Jenna Ortega, Emma Myers, Percy Hynes White', creators:'Alfred Gough & Miles Millar',
    desc:'Wednesday Addams hones her psychic ability and solves the supernatural mystery that affected her family 25 years ago.',
    tags:['Dark Comedy','Supernatural','Teen Drama','Mystery'],
    img:  'https://m.media-amazon.com/images/M/MV5BM2ZmMjEyZmYtOTRkOS00MzczLWI1MWMtZmNiMWY5MGI5NjQ3XkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_FMjpg_UX1000_.jpg',
imgP: 'https://m.media-amazon.com/images/M/MV5BM2ZmMjEyZmYtOTRkOS00MzczLWI1MWMtZmNiMWY5MGI5NjQ3XkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_FMjpg_UX1000_.jpg',
hero: 'https://i.ytimg.com/vi/Di310WS1MXg/maxresdefault.jpg' },

  { title:'Squid Game', match:96, year:2024, ep:'2 Seasons', prog:88, rating:'TV-MA', genres:'Survival, Thriller, Drama',
    cast:'Lee Jung-jae, Park Hae-soo, HoYeon Jung', creators:'Hwang Dong-hyuk',
    desc:'Hundreds of cash-strapped contestants accept a strange invitation to compete in children\'s games with deadly consequences.',
    tags:['Survival','Korean Drama','Thriller','Dark'],
    img: T+'w500/dDlEmu3EZ0Pgg93K2svNXtUrjhy.jpg',
    imgP:T+'w342/dDlEmu3EZ0Pgg93K2svNXtUrjhy.jpg',
    hero:T+'w1280/qw3J9cNeLioOLoR68WX7z79aCdK.jpg' },

  { title:'Money Heist', match:95, year:2021, ep:'5 Parts', prog:0, rating:'TV-MA', genres:'Action, Crime, Thriller',
    cast:'Álvaro Morte, Itziar Ituño, Úrsula Corberó', creators:'Álex Pina',
    desc:'An enigmatic professor recruits eight thieves to print billions of euros in the Royal Mint of Spain.',
    tags:['Heist','Spanish Drama','Action','Crime'],
   img:  'https://m.media-amazon.com/images/M/MV5BM2ZmMjEyZmYtOTRkOS00MzczLWI1MWMtZmNiMWY5MGI5NjQ3XkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_FMjpg_UX1000_.jpg',
imgP: 'https://m.media-amazon.com/images/M/MV5BM2ZmMjEyZmYtOTRkOS00MzczLWI1MWMtZmNiMWY5MGI5NjQ3XkEyXkFqcGdeQXVyMTUzMTg2ODkz._V1_FMjpg_UX1000_.jpg',
hero: 'C:\Users\Admin\Desktop\raiseit\intership\MH.JPG'},

  { title:'The Crown', match:94, year:2023, ep:'6 Seasons', prog:0, rating:'TV-MA', genres:'Drama, History',
    cast:'Imelda Staunton, Jonathan Pryce, Dominic West', creators:'Peter Morgan',
    desc:'Follows the political rivalries and romance of Queen Elizabeth II\'s reign and the events that shaped the 20th century.',
    tags:['Royal Family','British History','Political Drama'],
    img: T+'w500/AnsSKB9HKkFGxTIo5WUOAO5mIxL.jpg',
    imgP:T+'w342/AnsSKB9HKkFGxTIo5WUOAO5mIxL.jpg',
    hero:T+'w1280/veypsZQTFCZGfGGDOnhPqvBvI7M.jpg' },

  { title:'Dark', match:92, year:2020, ep:'3 Seasons', prog:0, rating:'TV-MA', genres:'Sci-Fi, Mystery, Thriller',
    cast:'Louis Hofmann, Oliver Masucci, Karoline Eichhorn', creators:'Baran bo Odar & Jantje Friese',
    desc:'A family saga set in a German town where disappearances expose sinister secrets and time travel across generations.',
    tags:['Time Travel','German Thriller','Mind-Bending'],
    img: T+'w500/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg',
    imgP:T+'w342/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg',
    hero:T+'w1280/AvWNpqYlQJFmttNqTaINhFXjMQq.jpg' },

  { title:'Ozark', match:91, year:2022, ep:'4 Seasons', prog:30, rating:'TV-MA', genres:'Crime, Drama, Thriller',
    cast:'Jason Bateman, Laura Linney, Sofia Hublitz', creators:'Bill Dubuque & Mark Williams',
    desc:'A financial advisor drags his family to the Ozarks, where he must launder money to appease a drug boss.',
    tags:['Crime Drama','Drug Cartel','Family Thriller'],
    img: T+'w500/pCGyPEkNjlSbsEToTRuXT3QbhEG.jpg',
    imgP:T+'w342/pCGyPEkNjlSbsEToTRuXT3QbhEG.jpg',
    hero:T+'w1280/lPsD10PP4rgUGiGR4CCXA6iY0QQ.jpg' },

  { title:'Mindhunter', match:93, year:2019, ep:'2 Seasons', prog:15, rating:'TV-MA', genres:'Crime, Drama, Thriller',
    cast:'Jonathan Groff, Holt McCallany, Anna Torv', creators:'Joe Penhall',
    desc:'Two FBI agents expand criminal science by delving into the psychology of murder and secrets of every serial killer.',
    tags:['True Crime','FBI','Psychology','Serial Killers'],
    img: T+'w500/e0RE0ATdlYmJEfHLJDLKPZM3GvC.jpg',
    imgP:T+'w342/e0RE0ATdlYmJEfHLJDLKPZM3GvC.jpg',
    hero:T+'w1280/aSieb52TV1qbWBwlq9Ip6GNLuXU.jpg' },

  { title:'Lupin', match:89, year:2024, ep:'3 Parts', prog:60, rating:'TV-MA', genres:'Action, Crime, Mystery',
    cast:'Omar Sy, Ludivine Sagnier, Clotilde Hesme', creators:'George Kay & François Uzan',
    desc:'Inspired by Arsène Lupin, thief Assane Diop sets out to avenge his father\'s imprisonment by a wealthy family.',
    tags:['Heist','French Drama','Clever Protagonist'],
    img: T+'w500/sgxAfSQuJjNovCLFnJNH8CtWWpg.jpg',
    imgP:T+'w342/sgxAfSQuJjNovCLFnJNH8CtWWpg.jpg',
    hero:T+'w1280/4bYaHB50sSFT4bpEkWVZyGwNIDg.jpg' },

  { title:'The Witcher', match:87, year:2023, ep:'3 Seasons', prog:0, rating:'TV-MA', genres:'Action, Adventure, Fantasy',
    cast:'Henry Cavill, Freya Allan, Anya Chalotra', creators:'Lauren Schmidt Hissrich',
    desc:'Geralt of Rivia, a mutated monster-hunter for hire, journeys toward his destiny in a turbulent world.',
    tags:['Fantasy','Swords & Sorcery','Epic'],
    img: T+'w500/7vjaCdMw15FEbXyLQTVa04URsPm.jpg',
    imgP:T+'w342/7vjaCdMw15FEbXyLQTVa04URsPm.jpg',
    hero:T+'w1280/jBJCX9WHcABnkPzUdBJRInDgHQr.jpg' },

  { title:'Narcos', match:90, year:2017, ep:'3 Seasons', prog:0, rating:'TV-MA', genres:'Biography, Crime, Drama',
    cast:'Wagner Moura, Boyd Holbrook, Pedro Pascal', creators:'Chris Brancato & Carlo Bernard',
    desc:'A chronicled look at the criminal exploits of Colombian drug lord Pablo Escobar during the 1970s and 80s.',
    tags:['Drug Cartel','Colombia','True Story'],
    img: T+'w500/rTmal9fDbwh5F0waol2hq35U4ah.jpg',
    imgP:T+'w342/rTmal9fDbwh5F0waol2hq35U4ah.jpg',
    hero:T+'w1280/o1kNXEsv1bdbJFJl72DXPXeunpN.jpg' },

  { title:'Bridgerton', match:88, year:2023, ep:'3 Seasons', prog:20, rating:'TV-MA', genres:'Drama, Romance, History',
    cast:'Nicola Coughlan, Luke Newton, Adjoa Andoh', creators:'Shonda Rhimes',
    desc:'Set in Regency-era London, the Bridgerton siblings navigate love, marriage and scandalous society gossip.',
    tags:['Regency','Romance','Period Drama'],
    img: T+'w500/luoKpgVwi1E5nQsi7W0UuKHu2Rq.jpg',
    imgP:T+'w342/luoKpgVwi1E5nQsi7W0UuKHu2Rq.jpg',
    hero:T+'w1280/9IbnFbWlTKSPjrHUuHXFhPaD13G.jpg' },
];

const MOVIES = [
  { title:'The Gray Man', match:85, year:2022, ep:'Movie', prog:0, rating:'PG-13', genres:'Action, Thriller',
    cast:'Ryan Gosling, Chris Evans, Ana de Armas', creators:'Anthony & Joe Russo',
    desc:'When the CIA\'s most skilled operative becomes a target, deadly assassins from around the world are hired to eliminate him.',
    tags:['Action','Spy','Thriller'],
    img: T+'w500/gH2EBSBiW4xFvFhBVK3HvfdFYoq.jpg',
    imgP:T+'w342/gH2EBSBiW4xFvFhBVK3HvfdFYoq.jpg',
    hero:T+'w1280/9KojsOiOLBqFtQFl1acO2VXEX42.jpg' },

  { title:'Glass Onion', match:91, year:2022, ep:'Movie', prog:0, rating:'PG-13', genres:'Comedy, Mystery',
    cast:'Daniel Craig, Edward Norton, Janelle Monáe', creators:'Rian Johnson',
    desc:'Detective Benoit Blanc travels to Greece to peel back the layers of a mystery surrounding a tech billionaire.',
    tags:['Whodunit','Mystery','Comedy'],
    img: T+'w500/vOpnCc4XoMDn9sMgFjGPbBe23rj.jpg',
    imgP:T+'w342/vOpnCc4XoMDn9sMgFjGPbBe23rj.jpg',
    hero:T+'w1280/tcKBclNqUiCEqKBFCGYSMZECpVx.jpg' },

  { title:'Extraction', match:88, year:2023, ep:'Movie', prog:55, rating:'TV-MA', genres:'Action, Thriller',
    cast:'Chris Hemsworth, Rudhraksh Jaiswal, Randeep Hooda', creators:'Sam Hargrave',
    desc:'A fearless black market mercenary embarks on the most deadly extraction of his career to rescue a kidnapped child.',
    tags:['Action','Intense'],
    img: T+'w500/f1ZMHnABaRyNH3kMgGv1S1WIoAP.jpg',
    imgP:T+'w342/f1ZMHnABaRyNH3kMgGv1S1WIoAP.jpg',
    hero:T+'w1280/rqbCbjB19amtOtl35icoCirRKxL.jpg' },

  { title:"Don't Look Up", match:86, year:2021, ep:'Movie', prog:0, rating:'R', genres:'Comedy, Drama, Sci-Fi',
    cast:'Leonardo DiCaprio, Jennifer Lawrence, Meryl Streep', creators:'Adam McKay',
    desc:'Two astronomers must warn mankind of an approaching comet that will destroy Earth while the world ignores them.',
    tags:['Satire','Dark Comedy','Star-Studded'],
    img: T+'w500/th4E1yqsE8DGpAseLiUrI60Hf8V.jpg',
    imgP:T+'w342/th4E1yqsE8DGpAseLiUrI60Hf8V.jpg',
    hero:T+'w1280/4ZtVjTAGRMBLwpVzF0AZpGLqFU0.jpg' },

  { title:'The Irishman', match:93, year:2019, ep:'Movie', prog:0, rating:'R', genres:'Biography, Crime, Drama',
    cast:'Robert De Niro, Al Pacino, Joe Pesci', creators:'Martin Scorsese',
    desc:'An aging hitman recalls his time with the mob and his friendship with Jimmy Hoffa through the 1950s-70s.',
    tags:['Mafia','Epic','Scorsese'],
    img: T+'w500/mbm8k3GFhXS0Rock492Q6vZMn1E.jpg',
    imgP:T+'w342/mbm8k3GFhXS0Rock492Q6vZMn1E.jpg',
    hero:T+'w1280/b6cUMXcSAaqBQdAepTsPVzjdA0b.jpg' },

  { title:'Bird Box', match:82, year:2018, ep:'Movie', prog:0, rating:'R', genres:'Horror, Sci-Fi, Thriller',
    cast:'Sandra Bullock, Trevante Rhodes, John Malkovich', creators:'Susanne Bier',
    desc:'A mysterious force decimates the world\'s population. One woman must protect her children from this unseen threat.',
    tags:['Horror','Post-Apocalyptic','Survival'],
    img: T+'w500/rGfGfgL2Po7jcBCe0YOCFCQOPNB.jpg',
    imgP:T+'w342/rGfGfgL2Po7jcBCe0YOCFCQOPNB.jpg',
    hero:T+'w1280/7hzy3bBYzpEMZW34oAHiSLzGMFv.jpg' },

  { title:'Enola Holmes', match:89, year:2022, ep:'Movie', prog:20, rating:'PG-13', genres:'Adventure, Mystery, Comedy',
    cast:'Millie Bobby Brown, Henry Cavill, Sam Claflin', creators:'Harry Bradbeer',
    desc:"Sherlock's teen sister discovers her mother missing and becomes entangled in a mystery involving a young lord.",
    tags:['Female Lead','Period','Fun','Mystery'],
    img: T+'w500/4cbHrsAjSYDFnKBmHBdSxROyX6X.jpg',
    imgP:T+'w342/4cbHrsAjSYDFnKBmHBdSxROyX6X.jpg',
    hero:T+'w1280/7E9aIKPaZmMBfHKy6fH9iFVBLI4.jpg' },

  { title:'All Quiet on the Western Front', match:96, year:2022, ep:'Movie', prog:0, rating:'R', genres:'Drama, War',
    cast:'Felix Kammerer, Albrecht Schuch, Aaron Hilmer', creators:'Edward Berger',
    desc:'A young German soldier experiences the horrors of World War I on the Western Front in this Academy Award winning film.',
    tags:['War','Anti-War','Academy Award','German'],
    img: T+'w500/hhu8D3oRMbkZkWRxJM0gg2bpkzZ.jpg',
    imgP:T+'w342/hhu8D3oRMbkZkWRxJM0gg2bpkzZ.jpg',
    hero:T+'w1280/zB9Wm7CdPZYTFQ5I0MbkMlLvlXJ.jpg' },
];

// ── ANIME (completely distinct shows) ──
const ANIME = [
  { title:'Attack on Titan', match:99, year:2023, ep:'4 Seasons', prog:55, rating:'TV-MA', genres:'Action, Drama, Fantasy',
    cast:'Yuki Kaji, Yui Ishikawa, Marina Inoue', creators:'Hajime Isayama',
    desc:'Humanity lives inside enormous walled cities to protect themselves from Titans — gigantic humanoid creatures who devour humans.',
    tags:['Dark','Action','Epic','Shonen'],
    img: T+'w500/hTP1DtLGFAmAWurRmZGQ9K9KGQK.jpg',
    imgP:T+'w342/hTP1DtLGFAmAWurRmZGQ9K9KGQK.jpg',
    hero:T+'w1280/sHa4KzBMpqfEFQD1g3tLkNfN8JW.jpg' },

  { title:'Death Note', match:97, year:2007, ep:'1 Season', prog:0, rating:'TV-14', genres:'Crime, Mystery, Supernatural',
    cast:'Mamoru Miyano, Brad Swaile, Vincent Tong', creators:'Tsugumi Ohba',
    desc:'A high-school student discovers a supernatural notebook that allows him to kill anyone simply by writing their name.',
    tags:['Psychological','Thriller','Supernatural','Cat & Mouse'],
    img: T+'w500/iigSCzDMtqpPMGDKeUd8K0c0BfK.jpg',
    imgP:T+'w342/iigSCzDMtqpPMGDKeUd8K0c0BfK.jpg',
    hero:T+'w1280/rb9kQQDPnVT0A3VGjP5G1eHRnzf.jpg' },

  { title:'Demon Slayer', match:97, year:2023, ep:'4 Seasons', prog:40, rating:'TV-14', genres:'Action, Fantasy, Horror',
    cast:'Natsuki Hanae, Akari Kito, Yoshitsugu Matsuoka', creators:'Koyoharu Gotouge',
    desc:'Tanjiro sets out to become a demon slayer after his family is slaughtered and his sister transformed into a demon.',
    tags:['Demons','Stunning Animation','Emotional','Action'],
    img: T+'w500/xUfRZu2mi8jH6SzQEJGBoUm63Oc.jpg',
    imgP:T+'w342/xUfRZu2mi8jH6SzQEJGBoUm63Oc.jpg',
    hero:T+'w1280/mGVrXeIjyecj6TKmwPVpHlscEmw.jpg' },

  { title:'Fullmetal Alchemist: Brotherhood', match:98, year:2010, ep:'64 Episodes', prog:0, rating:'TV-14', genres:'Action, Adventure, Fantasy',
    cast:'Vic Mignogna, Aaron Dismuke, Romi Park', creators:'Hiromu Arakawa',
    desc:'Two brothers search for a Philosopher\'s Stone after an attempt to revive their deceased mother costs them dearly.',
    tags:['Adventure','Brotherhood','Epic','Alchemy'],
    img: T+'w500/5ZFUEOULaVml7SB1dXOAQCPQbMz.jpg',
    imgP:T+'w342/5ZFUEOULaVml7SB1dXOAQCPQbMz.jpg',
    hero:T+'w1280/2m91LlgHKMnBqSJD1rlTMUh4zCb.jpg' },

  { title:'One Piece', match:96, year:2024, ep:'1000+ Episodes', prog:10, rating:'TV-14', genres:'Action, Adventure, Comedy',
    cast:'Mayumi Tanaka, Kazuya Nakai, Akemi Okamura', creators:'Eiichiro Oda',
    desc:'Monkey D. Luffy sets off with his pirate crew in search of the legendary treasure known as the One Piece.',
    tags:['Pirates','Adventure','Shonen','Long-Running'],
    img: T+'w500/e3NBGiAifW9Xt8xD5tpARskjccO.jpg',
    imgP:T+'w342/e3NBGiAifW9Xt8xD5tpARskjccO.jpg',
    hero:T+'w1280/2rmK7mnchw9Xr3XdiTFSxTTLXqv.jpg' },

  { title:'Neon Genesis Evangelion', match:94, year:1997, ep:'1 Season + Films', prog:0, rating:'TV-MA', genres:'Sci-Fi, Drama, Mecha',
    cast:'Megumi Ogata, Megumi Hayashibara, Kotono Mitsuishi', creators:'Hideaki Anno',
    desc:'In a post-apocalyptic world, teenager Shinji is recruited to pilot a giant biomechanical mech to fight monstrous entities.',
    tags:['Mecha','Psychological','Classic','Sci-Fi'],
    img: T+'w500/2N5auHgB6kzmvUjckdL8BVGB46z.jpg',
    imgP:T+'w342/2N5auHgB6kzmvUjckdL8BVGB46z.jpg',
    hero:T+'w1280/nE8LQAqfcBsVVBVkpI0HiBZbCk3.jpg' },

  { title:'Cowboy Bebop', match:95, year:1998, ep:'26 Episodes', prog:0, rating:'TV-MA', genres:'Action, Sci-Fi, Comedy',
    cast:'Koichi Yamadera, Unsho Ishizuka, Megumi Hayashibara', creators:'Shinichiro Watanabe',
    desc:'A ragtag crew of bounty hunters chase criminals across the solar system while haunted by their pasts.',
    tags:['Cult Classic','Space','Jazz','Action'],
    img: T+'w500/oiGnPFB7cf7YPBPOoNDIsFdTmAD.jpg',
    imgP:T+'w342/oiGnPFB7cf7YPBPOoNDIsFdTmAD.jpg',
    hero:T+'w1280/a4sIuBXLHGNO1LHdmFqHN1DJKME.jpg' },

  { title:'Jujutsu Kaisen', match:97, year:2023, ep:'2 Seasons', prog:25, rating:'TV-MA', genres:'Action, Fantasy, Horror',
    cast:'Junya Enoki, Yuma Uchida, Asami Seto', creators:'Gege Akutami',
    desc:'A high schooler swallows a cursed talisman and joins a secret organization of Jujutsu Sorcerers to fight Cursed Spirits.',
    tags:['Curses','Modern Fantasy','Action','Hype'],
    img: T+'w500/tTfGJHKiNw9SZpjU6JMAmq5O1iE.jpg',
    imgP:T+'w342/tTfGJHKiNw9SZpjU6JMAmq5O1iE.jpg',
    hero:T+'w1280/rqbCbjB19amtOtl35icoCirRKxL.jpg' },
];

// ── DOCUMENTARIES (completely distinct) ──
const DOCS = [
  { title:'Our Planet', match:98, year:2019, ep:'2 Seasons', prog:0, rating:'TV-G', genres:'Documentary, Nature',
    cast:'David Attenborough (narrator)', creators:'Alastair Fothergill',
    desc:'Experience the stunning diversity of our natural world while learning about the fragile state of our environment.',
    tags:['Nature','David Attenborough','Climate','Wildlife'],
    img: T+'w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg',
    imgP:T+'w342/ggFHVNu6YYI5L9pCfOacjizRGt.jpg',
    hero:T+'w1280/rLABCzJMrqnuFzEb2sRSMFHqMqJ.jpg' },

  { title:'The Last Dance', match:99, year:2020, ep:'10 Episodes', prog:65, rating:'TV-MA', genres:'Documentary, Sports',
    cast:'Michael Jordan, Scottie Pippen, Dennis Rodman', creators:'Jason Hehir',
    desc:'An in-depth look at the 1990s Chicago Bulls dynasty through the lens of the 1997-98 championship season.',
    tags:['Basketball','Michael Jordan','Sports','Chicago Bulls'],
    img: T+'w500/bpFSEiLPOmIBhzUmBEpBpFEqZpv.jpg',
    imgP:T+'w342/bpFSEiLPOmIBhzUmBEpBpFEqZpv.jpg',
    hero:T+'w1280/wmFlBahKjTQb9Lt1z0fOKpQvCgO.jpg' },

  { title:'Making a Murderer', match:95, year:2018, ep:'2 Seasons', prog:30, rating:'TV-MA', genres:'Documentary, Crime',
    cast:'Steven Avery, Brendan Dassey', creators:'Laura Ricciardi & Moira Demos',
    desc:'Filmed over 10 years, this documentary follows two men from Wisconsin charged with murder in a deeply troubling case.',
    tags:['True Crime','Injustice','Compelling','Real Story'],
    img: T+'w500/pGLikPL0PnJk78pJNktIRrqfFdH.jpg',
    imgP:T+'w342/pGLikPL0PnJk78pJNktIRrqfFdH.jpg',
    hero:T+'w1280/2qOOb7GvKMqCfG2pBqpGFPQFdBz.jpg' },

  { title:'Tiger King', match:88, year:2020, ep:'2 Seasons', prog:100, rating:'TV-MA', genres:'Documentary, Crime',
    cast:'Joe Exotic, Carole Baskin, Doc Antle', creators:'Eric Goode & Rebecca Chaiklin',
    desc:'A zoo operator becomes embroiled in a murder-for-hire plot in this wildly bizarre and compelling true story.',
    tags:['Wild','True Crime','Bizarre','Big Cats'],
    img: T+'w500/svm5MhkTLrfxZvNOHkUJ0TXEWPF.jpg',
    imgP:T+'w342/svm5MhkTLrfxZvNOHkUJ0TXEWPF.jpg',
    hero:T+'w1280/3n0AKYNQ6H8nLJuMqGTZjUVbJiF.jpg' },

  { title:'Icarus', match:91, year:2017, ep:'Movie', prog:0, rating:'TV-MA', genres:'Documentary, Sports, Crime',
    cast:'Bryan Fogel, Grigory Rodchenkov', creators:'Bryan Fogel',
    desc:'What starts as a doping experiment accidentally uncovers one of the biggest scandals in sports history.',
    tags:['Doping','Olympics','Russia','Academy Award'],
    img: T+'w500/e9OFxLLrOjBK8L9fCFwgBH5xQYV.jpg',
    imgP:T+'w342/e9OFxLLrOjBK8L9fCFwgBH5xQYV.jpg',
    hero:T+'w1280/c6wBhI1mKjWHbMm4CmAScOqQiQl.jpg' },

  { title:"Chef's Table", match:93, year:2022, ep:'7 Seasons', prog:10, rating:'TV-G', genres:'Documentary, Food',
    cast:'Various World-Renowned Chefs', creators:'David Gelb',
    desc:'An inside look at the lives and work of some of the world\'s most visionary chefs and their creative process.',
    tags:['Food','Culinary','Art','Inspiring'],
    img: T+'w500/rQBMXZSE1FbH8TTbGWEW5tRXaXQ.jpg',
    imgP:T+'w342/rQBMXZSE1FbH8TTbGWEW5tRXaXQ.jpg',
    hero:T+'w1280/ugNLPSRFlbZhOJsZ4OOPQ5NiEkV.jpg' },

  { title:'The Social Dilemma', match:92, year:2020, ep:'Movie', prog:0, rating:'TV-14', genres:'Documentary, Drama',
    cast:'Tristan Harris, Aza Raskin, Jaron Lanier', creators:'Jeff Orlowski',
    desc:'Tech experts sound the alarm on the dangerous human impact of social networking and how companies exploit users.',
    tags:['Tech','Social Media','Eye-Opening','Must-Watch'],
    img: T+'w500/p12HThkNBLnkPzUdBJRInDgHQq.jpg',
    imgP:T+'w342/p12HThkNBLnkPzUdBJRInDgHQq.jpg',
    hero:T+'w1280/9E5OBmKQqB5VBNxFPwC4mfKbzSO.jpg' },

  { title:'My Octopus Teacher', match:90, year:2020, ep:'Movie', prog:0, rating:'TV-G', genres:'Documentary, Nature',
    cast:'Craig Foster (narrator)', creators:'Pippa Ehrlich & James Reed',
    desc:'A filmmaker forges an unusual friendship with a wild octopus living in a South African kelp forest over one year.',
    tags:['Nature','Ocean','Emotional','Academy Award'],
    img: T+'w500/qFhyMqbYFV6K06fkOO7HtJbBXNl.jpg',
    imgP:T+'w342/qFhyMqbYFV6K06fkOO7HtJbBXNl.jpg',
    hero:T+'w1280/ck7M9SnFx0AxmPjVzGS1E8fP35t.jpg' },
];

const ALL = [...SHOWS, ...MOVIES, ...ANIME, ...DOCS];

// ── HERO SHOWS: Squid Game first (auto-motion), Witcher second, then Stranger Things, Wednesday, Money Heist ──
// Hero bg images overridden here with reliable TMDB w1280 backdrops
const HERO_SHOWS = [
  { ...SHOWS.find(s=>s.title==='Squid Game'),    hero: T+'w1280/qw3J9cNeLioOLoR68WX7z79aCdK.jpg' },
  { ...SHOWS.find(s=>s.title==='Stranger Things'), hero: T+'w1280/56v2KjBlU4XaOv9rVYEQypROD7P.jpg' },
  { ...SHOWS.find(s=>s.title==='Wednesday'),     hero: T+'w1280/9PqD3wSIjntyJDBzMNuxuKHchsT.jpg' },
  { ...SHOWS.find(s=>s.title==='Money Heist'),   hero: T+'w1280/o7uk5ChRPeVkUnMQPF0sqaVXEly.jpg' },
];

function shuffle(arr){ const a=[...arr]; for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];} return a; }

const ROWS = [
  { title:'Continue Watching for You',  type:'continue', items:[...SHOWS,...MOVIES].filter(s=>s.prog>0) },
  { title:'Trending Now on Netflix',    type:'standard', items:shuffle([...SHOWS]).slice(0,12) },
  { title:'Top 10 in India Today',      type:'top10',    items:SHOWS.slice(0,10) },
  { title:'New Releases',               type:'standard', items:shuffle([...MOVIES]) },
  { title:'Netflix Original Series',   type:'standard', items:shuffle([...SHOWS]).slice(0,10) },
  { title:'Award-Winning Films',        type:'standard', items:shuffle([...MOVIES]) },
  { title:'Anime',                      type:'standard', items:shuffle([...ANIME]) },
  { title:'Documentaries',              type:'standard', items:shuffle([...DOCS]) },
];

// ── HERO ──
let heroIdx=0, heroTimer;
function initHero(){
  const hero=document.getElementById('hero');
  HERO_SHOWS.forEach((s,i)=>{
    const d=document.createElement('div');
    d.className='hero-bg-slide'+(i===0?' active':'');
    d.style.backgroundImage=`url('${s.hero}')`;
    d.id='hslide'+i;
    hero.insertBefore(d,hero.firstChild);
  });
  const dots=document.getElementById('heroDots');
  HERO_SHOWS.forEach((_,i)=>{
    const dot=document.createElement('div');
    dot.className='hero-dot'+(i===0?' active':'');
    dot.onclick=()=>goHero(i,true);
    dots.appendChild(dot);
  });
  renderHero(0);
  heroTimer=setInterval(()=>goHero((heroIdx+1)%HERO_SHOWS.length),7000);
}
function goHero(idx,manual){
  if(manual)clearInterval(heroTimer);
  document.getElementById('hslide'+heroIdx).classList.remove('active');
  document.querySelectorAll('.hero-dot')[heroIdx].classList.remove('active');
  heroIdx=idx;
  document.getElementById('hslide'+heroIdx).classList.add('active');
  document.querySelectorAll('.hero-dot')[heroIdx].classList.add('active');
  renderHero(heroIdx);
  if(manual)heroTimer=setInterval(()=>goHero((heroIdx+1)%HERO_SHOWS.length),7000);
}
function renderHero(idx){
  const s=HERO_SHOWS[idx];
  const ids=['heroTitle','heroMeta','heroDesc','heroBtns'];
  ids.forEach(id=>document.getElementById(id).classList.add('hero-fade'));
  setTimeout(()=>{
    document.getElementById('heroTitle').textContent=s.title;
    document.getElementById('heroMeta').innerHTML=`
      <span class="hero-match">${s.match}% Match</span>
      <span class="hero-year">${s.year}</span>
      <span class="hero-rating">${s.rating}</span>
      <span class="hero-duration">${s.ep}</span>
      <span class="hero-hd">HD</span>`;
    document.getElementById('heroDesc').textContent=s.desc;
    const t=s.title.replace(/'/g,"\\'");
    document.getElementById('heroBtns').innerHTML=`
      <button class="btn btn-play" onclick="showToast('▶ Playing ${t}...')">
        <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>Play
      </button>
      <button class="btn btn-info" onclick="openModal('${t}')">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>More Info
      </button>`;
    ids.forEach(id=>document.getElementById(id).classList.remove('hero-fade'));
  },280);
}

// ── CARDS ──
function buildCard(item,showProg){
  const t=item.title.replace(/'/g,"\\'").replace(/"/g,'&quot;');
  return `<div class="card" onclick="openModal('${t}')">
    <div class="card-inner">
      <img class="card-thumb" src="${item.img}" alt="${item.title}" loading="lazy"/>
      ${(showProg&&item.prog>0)?`<div class="progress-bar"><div class="progress-fill" style="width:${item.prog}%"></div></div>`:''}
      <div class="card-overlay">
        <div class="card-actions">
          <button class="card-btn play" onclick="event.stopPropagation();showToast('▶ Playing ${t}...')">
            <svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          </button>
          <button class="card-btn card-add-btn" onclick="event.stopPropagation();showToast('✓ Added to My List')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
          </button>
          <button class="card-btn" onclick="event.stopPropagation();showToast('👍 Rated!')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3H14z"/></svg>
          </button>
          <button class="card-btn" onclick="event.stopPropagation();openModal('${t}')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
          </button>
        </div>
        <div class="card-title">${item.title}</div>
        <div class="card-meta">
          <span class="card-match">${item.match}% Match</span>
          <span class="card-year">${item.year}</span>
          <span class="card-hd">HD</span>
          <span class="card-episodes">${item.ep}</span>
        </div>
      </div>
    </div>
  </div>`;
}
function buildTop10(item,rank){
  const t=item.title.replace(/'/g,"\\'");
  return `<div class="top10-card" onclick="openModal('${t}')">
    <div class="top10-number">${rank}</div>
    <div class="top10-thumb"><img src="${item.imgP||item.img}" alt="${item.title}" loading="lazy"/></div>
  </div>`;
}
function buildRow(row,idx){
  const id='track'+idx;
  let cards=row.type==='top10'
    ? row.items.slice(0,10).map((it,i)=>buildTop10(it,i+1)).join('')
    : row.items.map(it=>buildCard(it,row.type==='continue')).join('');
  return `<div class="row">
    <div class="row-title">${row.title}<span class="explore"> Explore All ›</span></div>
    <div class="row-track-wrap">
      <button class="scroll-btn left" onclick="scrollRow('${id}',-1)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
      </button>
      <div class="row-track" id="${id}">${cards}</div>
      <button class="scroll-btn right" onclick="scrollRow('${id}',1)">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
      </button>
    </div>
  </div>`;
}

document.getElementById('rows').innerHTML=ROWS.map((r,i)=>buildRow(r,i)).join('');
initHero();

function scrollRow(id,dir){const el=document.getElementById(id);if(el)el.scrollLeft+=dir*700;}
window.addEventListener('scroll',()=>document.getElementById('navbar').classList.toggle('scrolled',scrollY>50));
document.querySelectorAll('.genre-pill').forEach(p=>p.addEventListener('click',function(){
  document.querySelectorAll('.genre-pill').forEach(x=>x.classList.remove('active'));
  this.classList.add('active');
}));

function openModal(title){
  const s=ALL.find(x=>x.title===title)||ALL[0];
  document.getElementById('modalImg').src=s.hero||s.img;
  document.getElementById('modalImg').alt=s.title;
  document.getElementById('modalTitle').textContent=s.title;
  document.getElementById('modalDesc').textContent=s.desc;
  document.getElementById('modalTags').innerHTML=(s.tags||[]).map(t=>`<span class="modal-tag">${t}</span>`).join('');
  document.getElementById('modalInfo').innerHTML=`
    <p><strong>Cast:</strong> ${s.cast}</p>
    <p><strong>Creators:</strong> ${s.creators}</p>
    <p><strong>Type:</strong> ${s.ep}</p>
    <p><strong>Rating:</strong> ${s.rating}</p>
    <p><strong>Genres:</strong> ${s.genres}</p>`;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow='hidden';
}
function closeModal(){document.getElementById('modalOverlay').classList.remove('open');document.body.style.overflow='';}
function closeModalOut(e){if(e.target===document.getElementById('modalOverlay'))closeModal();}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
let tt;
function showToast(msg){
  const el=document.getElementById('toast');
  el.textContent=msg;el.classList.add('show');
  clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('show'),2500);
}