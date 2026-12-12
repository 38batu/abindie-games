/**
 * ============================================================================
 * ARTEMISYUS PORTFOLIO DATA (TR / EN)
 * Source: https://artemisyus.itch.io/
 * ============================================================================
 */

const PORTFOLIO_DATA = {
  brand: {
    name: "Abindie Games",
    itchUrl: "https://artemisyus.itch.io/",
    profileUrl: "https://itch.io/profile/artemisyus",
  },

  roles: {
    tr: [
      "2D Karanlık Fantezi & Hikâye Odaklı RPG'ler",
      "3D Birinci Şahıs Korku Deneyimleri",
      "Türkçe & İngilizce Çift Dil Desteği",
      "Windows, macOS, Linux & Android Sürümleri",
    ],
    en: [
      "2D Dark Fantasy & Story-Rich RPGs",
      "3D First-Person Horror Experiences",
      "Turkish & English Language Support",
      "Windows, macOS, Linux & Android Builds",
    ],
  },

  i18n: {
    tr: {
      nav: {
        projects: "Oyunlar",
        highlights: "Dil & Platform",
        itch: "Itch.io Sayfası ↗",
      },
      hero: {
        status: "Tears Of Vitas Prolog Demo yayında",
        titleStart: "Artemisyus",
        titleHighlight: "Oyun Portfolyosu",
        description:
          "2D hikâye odaklı karanlık fantezi RPG'lerden 3D birinci şahıs korku oyunlarına kadar itch.io üzerinde yayınlanan ve geliştirilen tüm projelerimiz tek yerde.",
        ctaPrimary: "Oyunları İncele",
        ctaSecondary: "artemisyus.itch.io ↗",
        hudLangLabel: "DİL DESTEĞİ",
        hudLangVal: "TR & EN",
        hudPlatLabel: "PLATFORMLAR",
        hudPriceLabel: "ERİŞİM",
        hudPriceVal: "Ücretsiz",
      },
      stats: {
        games: "Itch.io Projesi",
        languages: "Türkçe & İngilizce Destek",
        platforms: "Platform (Win, Mac, Linux, Android)",
        priceVal: "Ücretsiz",
        priceLabel: "Itch.io Üzerinden Oynanabilir",
      },
      projects: {
        eyebrow: "// ITCH.IO PROJELERİMİZ",
        title: "Oyunlarımız",
        subtitle:
          "artemisyus.itch.io üzerinde yer alan tüm oyunlarımız. Açıklamaları, desteklenen dilleri ve indirme bağlantısını görmek için herhangi bir karta tıkla.",
        filterAll: "Tümü (4)",
        filterRpg: "2D RPG & Macera",
        filterHorror: "3D Korku",
        inspect: "Detayları Gör",
        openItch: "Itch.io'da İncele & İndir ↗",
      },
      highlights: {
        eyebrow: "// ÖZELLİKLER & ERİŞİM",
        title: "Dil Desteği, Platformlar & Motorlar",
        subtitle:
          "Oyunlarımızı hem yerel hem uluslararası oyunculara ulaştırmak için sunduğumuz dil ve platform destekleri.",
      },
      modal: {
        highlights: "// ÖNE ÇIKANLAR",
        tech: "// ETİKETLER & DETAYLAR",
      },
      footer: {
        copy: "Tüm projeler artemisyus.itch.io üzerinden yayınlanmaktadır.",
        privacy: "Gizlilik Politikası",
        itch: "Itch.io Sayfası ↗",
        profile: "Itch.io Profili ↗",
        top: "Yukarı",
      },
    },

    en: {
      nav: {
        projects: "Games",
        highlights: "Languages & Platforms",
        itch: "Itch.io Page ↗",
      },
      hero: {
        status: "Tears Of Vitas Prologue Demo is out",
        titleStart: "Artemisyus",
        titleHighlight: "Game Portfolio",
        description:
          "From 2D story-rich dark fantasy RPGs to 3D first-person horror games—explore all of our released and in-development projects on itch.io.",
        ctaPrimary: "Explore Games",
        ctaSecondary: "artemisyus.itch.io ↗",
        hudLangLabel: "LANGUAGES",
        hudLangVal: "TR & EN",
        hudPlatLabel: "PLATFORMS",
        hudPriceLabel: "ACCESS",
        hudPriceVal: "Free",
      },
      stats: {
        games: "Itch.io Projects",
        languages: "Turkish & English Support",
        platforms: "Platforms (Win, Mac, Linux, Android)",
        priceVal: "Free",
        priceLabel: "Available on Itch.io",
      },
      projects: {
        eyebrow: "// OUR ITCH.IO PROJECTS",
        title: "Our Games",
        subtitle:
          "All projects hosted on artemisyus.itch.io. Click any card to view the description, supported languages, platforms, and download link.",
        filterAll: "All (4)",
        filterRpg: "2D RPG & Adventure",
        filterHorror: "3D Horror",
        inspect: "View Details",
        openItch: "View & Download on Itch.io ↗",
      },
      highlights: {
        eyebrow: "// FEATURES & ACCESS",
        title: "Language Support, Platforms & Engines",
        subtitle:
          "Multi-language and multi-platform support designed to make our games accessible to players everywhere.",
      },
      modal: {
        highlights: "// HIGHLIGHTS",
        tech: "// TAGS & DETAILS",
      },
      footer: {
        copy: "All projects are published on artemisyus.itch.io.",
        privacy: "Privacy Policy",
        itch: "Itch.io Page ↗",
        profile: "Itch.io Profile ↗",
        top: "Top",
      },
    },
  },

  projects: [
    {
      id: "tears-of-vitas",
      category: "rpg",
      image: "https://img.itch.zone/aW1nLzMzMjI1NzY5LmpwZw==/original/457i7Z.jpg",
      url: "https://artemisyus.itch.io/tears-of-vitas",
      platforms: "Windows • macOS • Linux • Android",
      languages: "TR / EN",
      tags: ["RPG Maker", "2D", "Dark Fantasy", "Choices Matter", "Story Rich", "Top-Down"],
      tr: {
        categoryLabel: "2D Karanlık Fantezi RPG",
        status: "Geliştirmede • Prolog Demo",
        title: "Tears Of Vitas",
        shortDesc:
          "18 yaşına girmeye hazırlanan Rylan'ın Vesper'ın Noktası köyünde başlayan ve kadim Vitas gücüne uzanan hikâye odaklı karanlık fantezi RPG prolog demosu.",
        fullDesc:
          "18 yaşına girmeye hazırlanan Rylan için sıradan bir kıyı köyü olan Vesper'ın Noktası'nda geçen sakin günler, beklenmedik fısıltılar ve gizli karşılaşmalarla sarsılmaya başlar. Amcası Corvin ile geçirdiği zamanlar, kasaba halkıyla kurduğu bağlar ve seçimleriyle şekillenen kişiliği, onu henüz tam kavrayamadığı kadim bir güce—Vitas'a—bir adım daha yaklaştırır.",
        highlights: [
          "Türkçe ve İngilizce dil desteğiyle sunulan ücretsiz oynanabilir Prolog Demo",
          "Windows, macOS, Linux ve Android (APK) için indirilebilir sürümler",
          "Seçimlerin karakter ilişkilerini ve kazançları etkilediği hikâye odaklı keşif",
          "Beş krallığa uzanan büyük dünyanın ve katmanlı Vitas güç sisteminin ilk bölümü",
        ],
      },
      en: {
        categoryLabel: "2D Dark Fantasy RPG",
        status: "In Development • Prologue Demo",
        title: "Tears Of Vitas",
        shortDesc:
          "A dark fantasy RPG prologue demo following Rylan in the coastal village of Vesper's Point as he uncovers the ancient power of Vitas.",
        fullDesc:
          "On the brink of turning eighteen, Rylan lives a quiet life in the coastal village of Vesper's Point—until subtle whispers, shifting alliances, and hidden truths begin to surface. Time spent with his uncle Corvin, interactions with the townsfolk, and the choices Rylan makes draw him closer to Vitas, an ancient power he has yet to understand.",
        highlights: [
          "Free playable Prologue Demo presented with English & Turkish support",
          "Downloadable builds for Windows, macOS, Linux, and Android (APK)",
          "Choices & character dynamics that shape relationships and rewards",
          "First glimpse into the multi-tiered Vitas power system across five kingdoms",
        ],
      },
    },
    {
      id: "celestian-ruins",
      category: "rpg",
      image: "https://img.itch.zone/aW1nLzIwNTkyODgzLnBuZw==/original/H6V6PI.png",
      url: "https://artemisyus.itch.io/celestian-ruins",
      platforms: "Windows",
      languages: "TR / EN",
      tags: ["RPG Maker", "2D", "Pixel Art", "Fantasy", "Turn-Based Combat", "Story Rich"],
      tr: {
        categoryLabel: "2D Macera / RPG",
        status: "Yayında • Ücretsiz",
        title: "Celestian Ruins",
        shortDesc:
          "Deniz kazası sonrası gizemli bir adaya sürüklenen Kaelan'ın antik bir medeniyetin sırlarını keşfettiği sıra tabanlı 2D pixel art RPG.",
        fullDesc:
          "Macera tutkusuyla yaşayan Kaelan, küçük köyünden ayrılarak bilinmeze doğru yelken açar. Deniz yolculuğu sırasında yaşanan beklenmedik bir kaza, onu gizemli bir adaya sürükler. Bu adada başlayan yolculuk, yalnızca kendi kaderini değil, antik bir medeniyetin unutulmuş sırlarını da açığa çıkaracaktır.",
        highlights: [
          "Ayrı Türkçe (TR) ve İngilizce (EN) sürümleriyle tam çift dil desteği",
          "Stratejik sıra tabanlı savaş sistemi, zengin haritalar ve sürükleyici diyaloglar",
          "Bulmacalar, hikâye seçimleri ve alternatif sonlar",
          "Yaklaşık yarım saatlik yoğun hikâye deneyimi ve altyazı desteği",
        ],
      },
      en: {
        categoryLabel: "2D Adventure / RPG",
        status: "Released • Free",
        title: "Celestian Ruins",
        shortDesc:
          "Shipwrecked on a mysterious island, Kaelan uncovers forgotten secrets of an ancient civilization in this turn-based 2D pixel art RPG.",
        fullDesc:
          "Driven by an unshakable thirst for adventure, Kaelan leaves his peaceful village and sets sail into the unknown. A sudden storm leaves him shipwrecked on a mysterious island where unexpected allies, dangerous foes, and ancient truths await.",
        highlights: [
          "Full English & Turkish language support with dedicated EN and TR builds",
          "Strategic turn-based battle system, detailed maps, and immersive dialogue",
          "Puzzles, story choices, and multiple endings",
          "Focused ~30-minute story session with keyboard controls and subtitles",
        ],
      },
    },
    {
      id: "sarpscare-2",
      category: "horror",
      image: "https://img.itch.zone/aW1nLzE0MzY3MDIxLnBuZw==/original/cxbBQp.png",
      url: "https://artemisyus.itch.io/sarpscare-2",
      platforms: "Windows • Linux",
      languages: "TR",
      tags: ["3D", "First-Person", "Horror", "Dark", "Indie", "Singleplayer"],
      tr: {
        categoryLabel: "3D Birinci Şahıs Korku",
        status: "Geliştirmede • Beta",
        title: "SarpScare 2",
        shortDesc:
          "Yeni evinde hiçbir rahatlık bulamayan Sarp'ın karanlık koridorlarda anahtar ve çıkış arayışını konu alan kısa 3D birinci şahıs korku oyunu.",
        fullDesc:
          "Sarp yeni evine gitmişti ve orada hiçbir rahatlık yoktu. Birinci şahıs bakış açısıyla karanlık atmosferde etkileşim (E) ve el feneri (F) kullanarak ilerlenen kısa bir bağımsız korku deneyimi.",
        highlights: [
          "Windows ve Linux platformları için Beta sürümü",
          "3D birinci şahıs (First-Person) karanlık korku atmosferi",
          "Basit ve doğrudan kontroller: Etkileşim (E) ve Işık (F)",
        ],
      },
      en: {
        categoryLabel: "3D First-Person Horror",
        status: "In Development • Beta",
        title: "SarpScare 2",
        shortDesc:
          "A short 3D first-person indie horror experience where Sarp arrives at his new home—only to find no peace waiting inside.",
        fullDesc:
          "Sarp moved into his new house, and there was no comfort to be found there. Navigate the dark environment in first-person using interaction (E) and your flashlight (F) to unlock doors and find your way forward.",
        highlights: [
          "Beta build targeting Windows and Linux",
          "3D first-person dark indie horror atmosphere",
          "Straightforward controls: Interact (E) and Light (F)",
        ],
      },
    },
    {
      id: "sarpscare",
      category: "horror",
      image: "https://img.itch.zone/aW1nLzE0MDYyNTkyLmpwZw==/original/itXqrF.jpg",
      url: "https://artemisyus.itch.io/sarpscare",
      platforms: "Windows",
      languages: "EN",
      tags: ["Unreal Engine", "3D", "First-Person", "Survival Horror", "Singleplayer"],
      tr: {
        categoryLabel: "3D Hayatta Kalma Korku",
        status: "Yayında • Ücretsiz",
        title: "SarpScare",
        shortDesc:
          "Unreal Engine ile geliştirilen, renkli anahtarları bulup kapıları açarak karanlık evden kaçmaya çalıştığınız kısa 3D hayatta kalma korku oyunu.",
        fullDesc:
          "Unreal Engine kullanılarak geliştirilen SarpScare, birinci şahıs kamera açısıyla karanlık bir evde renkli anahtarları bularak kapıları açmaya ve evden çıkmaya odaklanan kısa bir hayatta kalma korku oyunudur.",
        highlights: [
          "Unreal Engine ile geliştirilmiş 3D birinci şahıs hayatta kalma korku oyunu",
          "Windows için V1.1 dahil indirilebilir sürümler",
          "Etkileşim (E) ve Işık (F) mekanikleriyle evden kaçış bulmacası",
        ],
      },
      en: {
        categoryLabel: "3D Survival Horror",
        status: "Released • Free",
        title: "SarpScare",
        shortDesc:
          "A short 3D first-person survival horror game made with Unreal Engine—find the color-coded keys, unlock the doors, and escape the house.",
        fullDesc:
          "Built with Unreal Engine, SarpScare is a short singleplayer 3D survival horror game where you explore a dark house using interaction (E) and your light (F) to locate color bar keys, unlock doors, and escape.",
        highlights: [
          "3D first-person survival horror built with Unreal Engine",
          "Released for Windows (including V1.1 and bug-fix builds)",
          "Escape-the-house key hunt with simple Interact (E) and Light (F) controls",
        ],
      },
    },
  ],

  highlights: [
    {
      icon: "🌍",
      accent: "cyan",
      tr: {
        title: "Türkçe & İngilizce Dil Desteği",
        desc: "Hikâye odaklı RPG projelerimizi hem Türkçe hem İngilizce olarak hazırlıyor, farklı ülkelerden oyuncuların hikâyeye doğrudan katılmasını sağlıyoruz.",
        pills: ["Türkçe (TR)", "English (EN)", "Altyazı & Diyalog Desteği"],
      },
      en: {
        title: "Turkish & English Language Support",
        desc: "Our story-driven RPG projects are crafted in both Turkish and English so local and international players can experience the story seamlessly.",
        pills: ["Turkish (TR)", "English (EN)", "Subtitles & Dialogue"],
      },
    },
    {
      icon: "💻",
      accent: "purple",
      tr: {
        title: "Çoklu Platform Erişimi",
        desc: "Başta Windows olmak üzere macOS, Linux ve Android (APK) sürümleriyle projelerimizi mümkün olan en geniş platform yelpazesinde sunuyoruz.",
        pills: ["Windows", "macOS", "Linux", "Android (APK)"],
      },
      en: {
        title: "Multi-Platform Availability",
        desc: "From Windows to macOS, Linux, and Android (APK), we package our builds so players can jump in on their preferred device.",
        pills: ["Windows", "macOS", "Linux", "Android (APK)"],
      },
    },
    {
      icon: "🎮",
      accent: "pink",
      tr: {
        title: "Türler & Oyun Motorları",
        desc: "RPG Maker ile 2D hikâye ve seçim odaklı karanlık fantezi dünyaları, Unreal Engine ile 3D birinci şahıs korku deneyimleri geliştiriyoruz.",
        pills: ["RPG Maker", "Unreal Engine", "2D Dark Fantasy RPG", "3D Horror"],
      },
      en: {
        title: "Genres & Game Engines",
        desc: "We craft 2D choice-driven dark fantasy RPGs with RPG Maker and 3D first-person horror experiences with Unreal Engine.",
        pills: ["RPG Maker", "Unreal Engine", "2D Dark Fantasy RPG", "3D Horror"],
      },
    },
  ],
};
