/* ==========================================================================
   ABINDIE GAMES — SITE CONTENT
   --------------------------------------------------------------------------
   Siteyi güncellemek için sadece bu dosyayı düzenlemen yeterli.

   • Yeni oyun eklemek  → "games" listesine yeni bir blok ekle (en üste koyarsan
                          listede ilk sırada görünür).
   • Ana görseldeki oyun → "featured" alanına oyunun id'sini yaz.
   • "Yeni" şeridi       → "news" alanına oyunun id'sini yaz (boş bırakırsan gizlenir).
   • Google Play linki   → ilgili oyunun "playUrl" alanına yapıştır
                          (boşsa buton görünmez).
   ========================================================================== */

const SITE = {
  studio: "Abindie Games",
  itchUrl: "https://artemisyus.itch.io/",
  itchProfileUrl: "https://itch.io/profile/artemisyus",

  featured: "tears-of-vitas",
  news: "night-order",

  ui: {
    tr: {
      navGames: "Oyunlar",
      navStudio: "Stüdyo",
      navPrivacy: "Gizlilik",
      getOnItch: "itch.io'da indir",
      viewGame: "Oyunu incele",
      googlePlay: "Google Play",
      newLabel: "Yeni",
      newText: "şimdi itch.io'da",
      gamesTitle: "Oyunlar",
      filterAll: "Tümü",
      filterRpg: "RPG",
      filterHorror: "Korku",
      details: "Detaylar",
      aboutGame: "Oyun hakkında",
      highlights: "Öne çıkanlar",
      close: "Kapat",
      prev: "Önceki",
      next: "Sonraki",
      studioLabel: "Stüdyo",
      statement:
        "Abindie Games, hikâye odaklı RPG'ler ve atmosferik korku oyunları geliştiren bağımsız bir oyun stüdyosu.",
      factLanguages: "Diller",
      factPlatforms: "Platformlar",
      factEngines: "Motorlar",
      factStore: "Yayın",
      factLanguagesVal: "Türkçe, English",
      factPlatformsVal: "Windows, macOS, Linux, Android",
      factEnginesVal: "RPG Maker, Unreal Engine",
      factStoreVal: "itch.io",
      footerPrivacy: "Gizlilik Politikası",
      footerProfile: "itch.io profili",
      rights: "Tüm hakları saklıdır.",
    },
    en: {
      navGames: "Games",
      navStudio: "Studio",
      navPrivacy: "Privacy",
      getOnItch: "Download on itch.io",
      viewGame: "View game",
      googlePlay: "Google Play",
      newLabel: "New",
      newText: "out now on itch.io",
      gamesTitle: "Games",
      filterAll: "All",
      filterRpg: "RPG",
      filterHorror: "Horror",
      details: "Details",
      aboutGame: "About the game",
      highlights: "Highlights",
      close: "Close",
      prev: "Previous",
      next: "Next",
      studioLabel: "Studio",
      statement:
        "Abindie Games is an independent studio making story-driven RPGs and atmospheric horror games.",
      factLanguages: "Languages",
      factPlatforms: "Platforms",
      factEngines: "Engines",
      factStore: "Published on",
      factLanguagesVal: "Turkish, English",
      factPlatformsVal: "Windows, macOS, Linux, Android",
      factEnginesVal: "RPG Maker, Unreal Engine",
      factStoreVal: "itch.io",
      footerPrivacy: "Privacy Policy",
      footerProfile: "itch.io profile",
      rights: "All rights reserved.",
    },
  },

  games: [
    /* ---------------------------------------------------------------- */
    {
      id: "night-order",
      title: "Night Order",
      type: "horror",
      statusType: "new",
      url: "https://artemisyus.itch.io/night-order",
      playUrl: "",
      cover: "https://img.itch.zone/aW1nLzM0NTI3NDMwLnBuZw==/original/ppReTp.png",
      shots: [
        "https://img.itch.zone/aW1hZ2UvNTcxMDQwMC8zNDUyNzQzOS5wbmc=/original/8hMjdc.png",
        "https://img.itch.zone/aW1hZ2UvNTcxMDQwMC8zNDUyNzQzNi5wbmc=/original/TbsEsj.png",
        "https://img.itch.zone/aW1hZ2UvNTcxMDQwMC8zNDUyNzQzOC5wbmc=/original/9WzX1V.png",
        "https://img.itch.zone/aW1hZ2UvNTcxMDQwMC8zNDUyNzQ0MC5wbmc=/original/sAWQnW.png",
        "https://img.itch.zone/aW1hZ2UvNTcxMDQwMC8zNDUyNzQzNy5wbmc=/original/UC2p0j.png",
        "https://img.itch.zone/aW1hZ2UvNTcxMDQwMC8zNDUyNzQzNS5wbmc=/original/VVGIgW.png",
      ],
      tr: {
        status: "Yeni · v1.0",
        kicker: "Korku · Low-poly",
        tagline:
          "Akşam acıkıyorsun ve yemek almak için dışarı çıkıyorsun. Ama işler beklediğin gibi gitmiyor.",
        desc: [
          "Akşam acıkıyorsun ve yemek almak için dışarı çıkıyorsun. Ama işler beklediğin gibi gitmiyor.",
        ],
        highlights: [],
        specs: [
          ["Platform", "Windows"],
          ["Sürüm", "v1.0"],
          ["Fiyat", "Ücretsiz"],
        ],
      },
      en: {
        status: "New · v1.0",
        kicker: "Horror · Low-poly",
        tagline:
          "You get hungry in the evening and go out to get some food, but things don't go as you expected.",
        desc: [
          "You get hungry in the evening and go out to get some food, but things don't go as you expected.",
        ],
        highlights: [],
        specs: [
          ["Platform", "Windows"],
          ["Version", "v1.0"],
          ["Price", "Free"],
        ],
      },
    },

    /* ---------------------------------------------------------------- */
    {
      id: "tears-of-vitas",
      title: "Tears of Vitas",
      type: "rpg",
      statusType: "full",
      url: "https://artemisyus.itch.io/tears-of-vitas",
      playUrl: "",
      cover: "assets/tears-of-vitas-cover.jpg",
      coverRatio: "1024 / 500",
      shots: [
        "https://img.itch.zone/aW1hZ2UvNTUwODIxNS8zMzIyNzk2MS5wbmc=/original/Bxn06x.png",
        "https://img.itch.zone/aW1hZ2UvNTUwODIxNS8zMzIyNzk2My5wbmc=/original/yl3q5O.png",
        "https://img.itch.zone/aW1hZ2UvNTUwODIxNS8zMzIyNzk2NC5wbmc=/original/BUxYkN.png",
        "https://img.itch.zone/aW1hZ2UvNTUwODIxNS8zMzIyNzk2Mi5wbmc=/original/eKhBtW.png",
        "https://img.itch.zone/aW1hZ2UvNTUwODIxNS8zMzIyNzk2Ni5wbmc=/original/gmzsBn.png",
        "https://img.itch.zone/aW1hZ2UvNTUwODIxNS8zMzIyNzk2NS5wbmc=/original/7K6wlM.png",
      ],
      tr: {
        status: "Tam sürüm · v1.0",
        kicker: "2D Karanlık Fantezi RPG",
        tagline:
          "Vesper'ın Noktası'nda sakin bir hayat süren Rylan, kadim bir güce — Vitas'a — her gün biraz daha yaklaşıyor.",
        desc: [
          "18 yaşına girmeye hazırlanan Rylan için sıradan bir kıyı köyü olan Vesper'ın Noktası'nda geçen sakin günler, beklenmedik fısıltılar ve gizli karşılaşmalarla sarsılmaya başlar. Amcası Corvin ile geçirdiği zamanlar, kasaba halkıyla kurduğu bağlar ve seçimleriyle şekillenen kişiliği, onu henüz tam kavrayamadığı kadim bir güce — Vitas'a — bir adım daha yaklaştırır.",
          "Ancak her gülümseme samimi, her gece sıradan değildir. Gökyüzünden inen karanlık gölgeler ve saklı gerçekler kapıya dayandığında, Rylan'ın hayatı geri dönüşü olmayan bir yola girer.",
        ],
        highlights: [
          "Vesper'ın Noktası ve çevresinde hikâye odaklı keşif",
          "Seçimlerin ilişkileri, tepkileri ve ödülleri şekillendirdiği yapı",
          "Katmanlı Vitas güç sistemi ve beş krallığa uzanan bir dünya",
        ],
        specs: [
          ["Platform", "Windows, macOS, Linux, Android"],
          ["Dil", "Türkçe, English"],
          ["Motor", "RPG Maker"],
          ["Sürüm", "v1.0"],
          ["Fiyat", "Ücretsiz"],
        ],
      },
      en: {
        status: "Full release · v1.0",
        kicker: "2D Dark Fantasy RPG",
        tagline:
          "Rylan lives a quiet life in Vesper's Point — but every day draws him closer to an ancient power called Vitas.",
        desc: [
          "On the brink of turning eighteen, Rylan lives a quiet life in the coastal village of Vesper's Point — until subtle whispers, shifting alliances, and hidden truths begin to surface. Time spent with his uncle Corvin, interactions with the townsfolk, and the choices Rylan makes draw him closer to Vitas, an ancient power he has yet to understand.",
          "Yet not every friendly face can be trusted, and not every night remains peaceful. When shadows fall from above and betrayal strikes close to home, Rylan's path changes forever.",
        ],
        highlights: [
          "Story-driven exploration in and around Vesper's Point",
          "Choices that shape relationships, reactions, and rewards",
          "A multi-tiered Vitas power system and a world spanning five kingdoms",
        ],
        specs: [
          ["Platform", "Windows, macOS, Linux, Android"],
          ["Language", "Turkish, English"],
          ["Engine", "RPG Maker"],
          ["Version", "v1.0"],
          ["Price", "Free"],
        ],
      },
    },

    /* ---------------------------------------------------------------- */
    {
      id: "celestian-ruins",
      title: "Celestian Ruins",
      type: "rpg",
      statusType: "released",
      url: "https://artemisyus.itch.io/celestian-ruins",
      playUrl: "",
      cover: "https://img.itch.zone/aW1nLzIwNTkyODgzLnBuZw==/original/H6V6PI.png",
      shots: [
        "https://img.itch.zone/aW1hZ2UvMzQ1MjAzMi8yMDU5Mjg5Ni5wbmc=/original/4R17vp.png",
        "https://img.itch.zone/aW1hZ2UvMzQ1MjAzMi8yMDU5Mjg5OS5wbmc=/original/u0ywYb.png",
        "https://img.itch.zone/aW1hZ2UvMzQ1MjAzMi8yMDU5Mjg5Ny5wbmc=/original/KQmulZ.png",
        "https://img.itch.zone/aW1hZ2UvMzQ1MjAzMi8yMDU5Mjg5OC5wbmc=/original/qIhgTy.png",
        "https://img.itch.zone/aW1hZ2UvMzQ1MjAzMi8yMDU5MjkwMC5wbmc=/original/6WiJcG.png",
      ],
      tr: {
        status: "Yayında",
        kicker: "2D Macera · RPG",
        tagline:
          "Bir deniz kazasıyla gizemli bir adaya düşen Kaelan, unutulmuş bir medeniyetin sırlarını keşfediyor.",
        desc: [
          "Macera tutkusuyla yaşayan Kaelan, küçük köyünden ayrılarak bilinmeze doğru yelken açar. Ancak deniz yolculuğu sırasında yaşanan beklenmedik bir kaza, onu gizemli bir adaya sürükler.",
          "Bu adada başlayan yolculuk, yalnızca kendi kaderini değil, antik bir medeniyetin unutulmuş sırlarını da açığa çıkaracaktır. Kaelan'ın yolu boyunca karşısına çıkacak dostluklar, düşmanlıklar ve derin sırlar, onun karakterini ve dünyayı sonsuza dek değiştirecektir.",
        ],
        highlights: [
          "Stratejik sıra tabanlı savaş sistemi",
          "Bulmacalar, hikâye seçimleri ve alternatif sonlar",
          "Zengin haritalar ve sürükleyici diyaloglar",
          "Ayrı Türkçe ve İngilizce sürümler",
        ],
        specs: [
          ["Platform", "Windows"],
          ["Dil", "Türkçe, English"],
          ["Motor", "RPG Maker"],
          ["Süre", "Yaklaşık 30 dakika"],
          ["Fiyat", "Ücretsiz"],
        ],
      },
      en: {
        status: "Released",
        kicker: "2D Adventure · RPG",
        tagline:
          "Shipwrecked on a mysterious island, Kaelan uncovers the secrets of a forgotten civilization.",
        desc: [
          "Driven by an unshakable thirst for adventure, Kaelan leaves his peaceful village and sets sail into the unknown. But a sudden storm at sea leaves him shipwrecked on a mysterious island.",
          "With no way back and countless secrets buried in the sands, Kaelan's journey begins. Along the way, he will face unexpected allies, dangerous foes, and ancient truths that could change the fate of an entire forgotten civilization — and himself.",
        ],
        highlights: [
          "Strategic turn-based battle system",
          "Puzzles, story choices, and multiple endings",
          "Rich, detailed maps and immersive dialogue",
          "Separate Turkish and English builds",
        ],
        specs: [
          ["Platform", "Windows"],
          ["Language", "Turkish, English"],
          ["Engine", "RPG Maker"],
          ["Length", "About 30 minutes"],
          ["Price", "Free"],
        ],
      },
    },

    /* ---------------------------------------------------------------- */
    {
      id: "sarpscare-2",
      title: "SarpScare 2",
      type: "horror",
      statusType: "beta",
      url: "https://artemisyus.itch.io/sarpscare-2",
      playUrl: "",
      cover: "https://img.itch.zone/aW1nLzE0MzY3MDIxLnBuZw==/original/cxbBQp.png",
      shots: [
        "https://img.itch.zone/aW1hZ2UvMjQyNTA0Ny8xNDM2NjI0Ny5wbmc=/original/ljRgSo.png",
        "https://img.itch.zone/aW1hZ2UvMjQyNTA0Ny8xNDM2NjI0Ni5wbmc=/original/97wsiU.png",
        "https://img.itch.zone/aW1hZ2UvMjQyNTA0Ny8xNDM2NjI0OC5wbmc=/original/0Fbxt8.png",
      ],
      tr: {
        status: "Beta",
        kicker: "3D Birinci Şahıs Korku",
        tagline: "Sarp yeni evine taşındı. Ama orada hiçbir rahatlık yoktu.",
        desc: [
          "Sarp yeni evine gitmişti ve orada hiçbir rahatlık yoktu.",
          "Kontroller: E — etkileşim, F — ışık. Başlangıçta önce kapıyı açın, sonra anahtarı alın.",
        ],
        highlights: [],
        specs: [
          ["Platform", "Windows, Linux"],
          ["Dil", "Türkçe"],
          ["Sürüm", "Beta"],
          ["Fiyat", "Ücretsiz"],
        ],
      },
      en: {
        status: "Beta",
        kicker: "3D First-Person Horror",
        tagline: "Sarp moved into his new house. There was no comfort to be found there.",
        desc: [
          "Sarp moved into his new house, and there was no comfort to be found there.",
          "Controls: E — interact, F — light. At the start, open the door first, then pick up the key.",
        ],
        highlights: [],
        specs: [
          ["Platform", "Windows, Linux"],
          ["Language", "Turkish"],
          ["Version", "Beta"],
          ["Price", "Free"],
        ],
      },
    },

    /* ---------------------------------------------------------------- */
    {
      id: "sarpscare",
      title: "SarpScare",
      type: "horror",
      statusType: "released",
      url: "https://artemisyus.itch.io/sarpscare",
      playUrl: "",
      cover: "https://img.itch.zone/aW1nLzE0MDYyNTkyLmpwZw==/original/itXqrF.jpg",
      shots: [
        "https://img.itch.zone/aW1hZ2UvMjM3NDYzNy8xNDA2MjU4Mi5wbmc=/original/W4b2Tx.png",
        "https://img.itch.zone/aW1hZ2UvMjM3NDYzNy8xNDA2MjU4Ni5wbmc=/original/m60HJK.png",
        "https://img.itch.zone/aW1hZ2UvMjM3NDYzNy8xNDA2MjU5MC5wbmc=/original/3QK2Nw.png",
      ],
      tr: {
        status: "Yayında · v1.1",
        kicker: "3D Hayatta Kalma Korku",
        tagline: "Renkli anahtarları bul, kapıları aç ve evden çık.",
        desc: [
          "Karanlık bir evde renkli anahtarları bulup kapıları açarak çıkışa ulaşmaya çalıştığın kısa bir birinci şahıs korku oyunu.",
          "Kontroller: E — etkileşim, F — ışık.",
        ],
        highlights: [],
        specs: [
          ["Platform", "Windows"],
          ["Dil", "English"],
          ["Motor", "Unreal Engine"],
          ["Sürüm", "v1.1"],
          ["Fiyat", "Ücretsiz"],
        ],
      },
      en: {
        status: "Released · v1.1",
        kicker: "3D Survival Horror",
        tagline: "Find the colored keys, open the doors, and get out of the house.",
        desc: [
          "A short first-person horror game where you search a dark house for colored keys, unlock the doors, and find your way out.",
          "Controls: E — interact, F — light.",
        ],
        highlights: [],
        specs: [
          ["Platform", "Windows"],
          ["Language", "English"],
          ["Engine", "Unreal Engine"],
          ["Version", "v1.1"],
          ["Price", "Free"],
        ],
      },
    },
  ],
};
