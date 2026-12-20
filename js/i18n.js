/**
 * Bilingual Localization Dictionary (English & Traditional Chinese — Taiwan)
 * Keeps window.PORTFOLIO_DATA as the English source of truth and provides
 * full Traditional Chinese (Taiwan / 繁體中文) overrides plus shared UI strings.
 */

window.PORTFOLIO_I18N = {
  ui: {
    en: {
      htmlLang: "en",
      nav: {
        home: "Home",
        work: "Work",
        about: "About",
        film: "Film",
        contact: "Contact",
        menu: "Menu",
        close: "Close",
      },
      preloader: {
        loading: "Loading visual archive",
        downloading: "Downloading assets",
        ready: "Ready",
      },
      hero: {
        scroll: "Scroll",
      },
      design: {
        viewProject: "View Project",
        workSingular: "Work",
        workPlural: "Works",
      },
      shotWith: "Shot With",
      modal: {
        close: "Close ✕",
        closePlain: "Close",
        prev: "← Previous",
        next: "Next →",
        filmScreening: "Film Screening",
      },
      footer: {
        backToTop: "Back to top ↑",
      },
    },
    "zh-TW": {
      htmlLang: "zh-Hant-TW",
      nav: {
        home: "首頁",
        work: "作品",
        about: "攝影",
        film: "影像",
        contact: "聯絡",
        menu: "選單",
        close: "關閉",
      },
      preloader: {
        loading: "正在載入作品檔案",
        downloading: "正在下載素材",
        ready: "準備完成",
      },
      hero: {
        scroll: "向下捲動",
      },
      design: {
        viewProject: "查看作品",
        workSingular: "件作品",
        workPlural: "件作品",
      },
      shotWith: "拍攝器材",
      modal: {
        close: "關閉 ✕",
        closePlain: "關閉",
        prev: "← 上一件",
        next: "下一件 →",
        filmScreening: "影片放映",
      },
      footer: {
        backToTop: "回到頂部 ↑",
      },
    },
  },

  "zh-TW": {
    site: {
      title: "FAFA HUANG | 黃勇辰 — 平面設計、攝影與影像製作",
      description: "極簡編輯風格個人作品集，呈現平面設計、攝影與影像創作。",
      location: "台灣",
    },

    hero: {
      greeting: "你好",
      greetingAriaLabel: "繁體中文問候語：你好",
      intro: "獨立視覺設計師、攝影師與影像創作者，專注於極簡克制的版面構成、光影敘事與品牌視覺統籌。",
      disciplines: ["平面設計", "攝影作品", "影像製作"],
      plateCaption: "攝影 · FAFA HUANG | 黃勇辰",
    },

    graphicDesign: {
      indexLabel: "02 / 精選平面設計",
      heading: "平面設計",
      intro: "以克制、比例與視覺敘事為核心的編輯設計，在刊物封面與活動企劃書中平衡插畫張力與清晰的字體層次。",
      scopeNote: "精選雜誌封面與活動企劃書封面作品。",
      projects: {
        "gd-01": {
          title: "《EKSPLORASI》第十三期雜誌封面與編排",
          category: "雜誌封面",
          year: "第十三期",
          summary: "《EKSPLORASI》第十三期「Ekspresi Demokrasi（民主表達）」雜誌封面設計，以藍光聚光燈講台剪影結合俐落的編輯字體層次。",
          details: [
            "領域：雜誌封面與編輯美術指導",
            "主題：Ekspresi Demokrasi（民主表達）",
            "刊物：EKSPLORASI · 第十三期",
          ],
        },
        "gd-02": {
          title: "《EKSPLORASI》第十二期雜誌封面與編排",
          category: "雜誌封面",
          year: "第十二期",
          summary: "《EKSPLORASI》第十二期「Muda Berdikari Jayakan Negeri」雜誌封面設計，將幾何城市插畫與結構化的排印層次相互融合。",
          details: [
            "領域：雜誌封面與編輯美術指導",
            "主題：Muda Berdikari Jayakan Negeri",
            "刊物：EKSPLORASI · 第十二期",
          ],
        },
        "gd-03": {
          title: "活動企劃書封面與版面設計",
          category: "企劃書封面",
          year: "2026",
          summary: "2026 年開齋節 Gema Takbir 與禮拜活動企劃書封面（PHBI PCM Wates Kota），以青綠、暖米與陶土色清真寺插畫搭配沉靜典雅的襯線標題。",
          details: [
            "領域：企劃書封面與插畫設計",
            "活動：1447 H / 2026 年開齋節 Gema Takbir 與禮拜活動",
            "主辦單位：PHBI PCM Wates Kota Kulon Progo",
          ],
        },
        "gd-04": {
          title: "活動企劃書封面與版面設計",
          category: "企劃書封面",
          year: "2025",
          summary: "2025 年宰牲節禮拜活動企劃書封面（PHBI PCM Wates Kota），結合斜角紀實攝影拼貼、暖琥珀色幾何構成與修長展示字體。",
          details: [
            "領域：企劃書封面與版面設計",
            "活動：1446 H / 2025 年宰牲節禮拜活動",
            "主辦單位：PHBI PCM Wates Kota Kulon Progo",
          ],
        },
        "gd-05": {
          title: "活動企劃書封面與版面設計",
          category: "企劃書封面",
          year: "2024",
          summary: "2024 年 2 月 ARVOLUTION MMXXIV（OSIS ARWESTRO）活動企劃書封面，以水紋質感徽章與船錨字標置於溫潤紙張肌理之上。",
          details: [
            "領域：企劃書封面與活動視覺識別",
            "活動：ARVOLUTION MMXXIV — 座談會、籃球與五人制足球錦標賽",
            "主辦單位：OSIS ARWESTRO · 2024 年 2 月",
          ],
        },
      },
    },

    cocards: {
      heading: "工作證設計",
      projects: {
        "cc-01": {
          title: "Arvolution\n工作證",
          category: "活動工作證",
          summary: "ARVOLUTION MMXXIV（OSIS ARWESTRO，2024 年 2 月）雙面籌委工作證：正面以滿版航海地平線與斜向字體浮水印為主，背面呼應深海微光徽章。",
        },
        "cc-02": {
          title: "PHBI\n工作證",
          category: "活動工作證",
          summary: "PHBI PCM Wates Kota 1446 H 開齋節籌委雙面工作證：正面以深青綠伊斯蘭幾何格紋搭配圓形頭像框與醒目組別標示，背面整合活動標題、清真寺剪影與合作單位徽章。",
        },
        "cc-03": {
          title: "醫療團隊\n工作證",
          category: "活動工作證",
          summary: "青少年紅十字會（PMR ARWESTRO）醫療團隊雙面工作證：正面以純白版面搭配深紅邊角、圓形頭像環與層疊深藍波浪，背面呈現醒目的五瓣紅十字會徽章。",
        },
      },
    },

    logos: {
      heading: "標誌設計",
      projects: {
        "logo-01": {
          title: "Arvolution",
          category: "年度活動視覺識別",
          summary: "為日惹 SMAIT Abu Bakar 主辦的年度盛事 Arvolution 打造的專屬徽章，以流暢的負空間弧線構成，從訂製壓克力獎座、團隊服飾到大型舞台視覺皆能清晰延展。",
        },
        "logo-02": {
          title: "WTCH",
          category: "機車性能改裝零件",
          summary: "為性能升級機車零件品牌 WTCH 設計的賽車風格字標，融合銳利斜角青色筆畫與厚實深灰外框，專為車殼貼紙與改裝硬體識別而生。",
        },
        "logo-03": {
          title: "WDMotor Garage",
          category: "競速改裝工坊",
          summary: "為競速取向機車改裝工坊 WDMotor Garage 打造的高對比字標，結合前傾速度感幾何結構與螢光萊姆綠點綴，適用於客製改裝車貼與工坊品牌識別。",
        },
        "logo-04": {
          title: "DMercy",
          category: "在地競速汽機車媒體",
          summary: "為在地競速汽機車媒體 DMercy 設計的斜體張力字標，以厚重幾何筆畫搭配銳利方向尾翼，專為短影音、編輯浮水印與夜騎紀實影像打造。",
        },
        "logo-05": {
          title: "Radon",
          category: "小型獨立專案團隊",
          summary: "為小型獨立專案團隊 Radon 打造的極簡幾何單字母標誌，精煉為俐落的 45 度負空間切角，適用於數位產品、應用程式圖示與深色介面系統。",
        },
      },
    },

    bannersFlyers: {
      heading: "橫幅與海報",
    },

    eventIdentity: {
      heading: "活動視覺識別",
      meta: "ARVOLUTION MMXXIV · OSIS ARWESTRO · 日惹國立大學藝術學院演藝廳 · 2024 年 2 月",
      plates: [
        {
          label: "全場演藝廳與主舞台統籌",
          caption: "主投影座談會舞台背板搭配兩側訂製航海主題立旗。",
        },
        {
          label: "實體周邊與舞台視覺整合",
          caption: "訂製壓克力徽章獎座、插畫團隊 T 恤、掛繩、工作證與船錨字標主舞台背板。",
        },
        {
          label: "主講舞台現場背板",
          caption: "以深海藍色票統整客製展示字體與講者合成畫面。",
        },
        {
          label: "講者頒獎與合作夥伴畫面",
          caption: "分層壓克力獎座頒贈儀式，搭配一致風格的贊助商與媒體夥伴舞台畫面。",
        },
        {
          label: "主舞台大銀幕視覺系統",
          caption: "從觀眾席前排視角呈現寬幅舞台畫面編排與兩側立旗視覺延伸。",
        },
      ],
    },

    eventPhotography: {
      heading: "活動紀實攝影",
    },

    photography: {
      heading: "鏡頭背後",
    },

    film: {
      heading: "影像作品",
      projects: {
        "film-01": {
          title: "Harmoni Santri: Antara Ilmu dan Ibadah",
          role: "剪輯 · 攝影 · 調色",
          format: "16:9 · 短片 · 2023 年庫倫普羅戈縣全國聖徒日短片競賽",
          description: "記錄寄宿學校學生在求學與修行之間取得平衡的日常節奏——由 SMAIT Abu Bakar Boarding School Kulon Progo 多媒體團隊製作，參加 2023 年庫倫普羅戈縣全國聖徒日短片競賽。",
          credits: [
            { label: "職務", value: "剪輯、攝影、調色" },
            { label: "製作團隊", value: "SMAIT Abu Bakar 寄宿學校多媒體團隊" },
            { label: "片長", value: "05 分 49 秒" },
            { label: "活動", value: "2023 年庫倫普羅戈縣全國聖徒日短片競賽" },
          ],
        },
      },
    },

    contact: {
      heading: "一起創作吧。",
      note: "歡迎洽詢平面設計委託、活動與人像攝影及影像製作合作。",
    },
  },
};
