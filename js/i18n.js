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
        ai: "AI",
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
        ai: "AI 專案",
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
      title: "FAFA HUANG | 黃勇辰 — 平面設計與攝影",
      description: "極簡編輯風格個人作品集，呈現平面設計與攝影創作。",
      location: "台灣",
    },

    hero: {
      greeting: "你好",
      greetingAriaLabel: "繁體中文問候語：你好",
      intro: "獨立視覺設計師與攝影師，專注於極簡克制的版面構成、光影敘事與品牌視覺統籌。",
      disciplines: ["平面設計", "攝影作品", "AI 協作開發"],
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

    aiProjects: {
      heading: "AI 協作專案",
      intro: "結合 AI 協作工程打造的實戰系統、原生應用程式與程式碼驅動媒體管線——從您此刻瀏覽的本網站開始。",
      projects: {
        "ai-01": {
          title: "本作品集網站",
          category: "網頁架構 · 線上運行",
          badge: "本網站 · AI 協作建置",
          plateTag: "您正在瀏覽",
          summary: "正是您目前瀏覽的網站。全程透過 AI 協作迭代設計與開發——零前端框架、客製捲動驅動 3D Cover Flow 物理效果、零裁切齊底排版演算法，以及即時英／繁中雙語切換。",
          capabilities: [
            "捲動驅動 3D Cover Flow 舞台與雙面翻轉工作證",
            "零裁切等高橫幅牆與 2:1 齊底活動攝影網格",
            "免重整即時英文／繁體中文（台灣）切換",
          ],
          links: [
            {
              label: "GitHub 原始碼",
              href: "https://github.com/Kiritoodomoru/portofolio",
            },
          ],
        },
        "ai-02": {
          title: "3D 工程力學影片管線",
          category: "程式碼驅動 3D 動態圖像",
          badge: "三階段 REMOTION + THREE.JS",
          plateTag: "11 支教學系列",
          summary: "不依賴生成式影片 AI 的三階段 Remotion + Three.js 程式碼製片管線，完成 11 支印尼語工程力學解說系列——從講稿自動生成精準字詞時間軸語音、連續 3D 應力模型，並批次算圖輸出 1080p 影片。",
          capabilities: [
            "講稿轉語音並自動對齊字詞級 timeline.json",
            "以 Three.js 與 React Three Fiber 建構連續 3D 模型",
            "透過 Remotion 與 Colab 無頭批次輸出 1080p MP4",
          ],
        },
        "ai-03": {
          title: "Project Radon",
          category: "華語詞彙檢索引擎",
          badge: "RUST 核心 · 自架網頁應用",
          plateTag: "958+ 筆詞彙",
          summary: "以 Rust 核心打造的台灣繁體中文詞彙資料庫與網頁系統，收錄 47 份教材文件（逾 958 筆詞彙）、稽核拼音一致性，並於自架家用伺服器提供可中斷續考的分階段詞彙測驗。",
          capabilities: [
            "Rust 核心引擎索引 47 份教材與詞彙資料",
            "分階段「Brain Sync」測驗並保留作答進度",
            "獨立擴充去重複之 TOCFL 模擬試題詞庫",
          ],
        },
        "ai-04": {
          title: "tw-dict",
          category: "離線原生 Android 辭典",
          badge: "完全離線 · KOTLIN & COMPOSE",
          plateTag: "繁中 · FTS5",
          summary: "以 Kotlin 與 Jetpack Compose 打造的離線優先台灣繁體中文辭典 App，整合萌典、CC-CEDICT、animCJK 筆順動畫、Tatoeba 例句與離線台灣華語語音朗讀。",
          capabilities: [
            "Room 與 SQLite FTS5 驅動即時全文檢索",
            "內建 animCJK 互動式漢字筆順動畫",
            "全程離線支援萌典資料與 zh-TW 語音合成",
          ],
        },
        "ai-05": {
          title: "伺服器監控儀表板",
          category: "自架主機遙測介面",
          badge: "家用伺服器 · 即時指標",
          plateTag: "即時監控",
          summary: "專為 Tailscale 區網自架伺服器打造的輕量化監控面板，以極簡深色介面即時呈現處理器、記憶體、溫度與儲存空間等系統遙測數據。",
          capabilities: [
            "低延遲即時系統資源與溫度趨勢圖表",
            "針對低功耗硬體最佳化的 Vite 建置流程",
            "透過 Tailscale 私有網格部署於無頭伺服器",
          ],
          links: [
            {
              label: "GitHub 原始碼",
              href: "https://github.com/Kiritoodomoru/server-dashboard",
            },
          ],
        },
        "ai-06": {
          title: "Dump",
          category: "Android 差異更新機制",
          badge: "原生 JNI · HDIFFPATCH",
          plateTag: "增量 APK 更新",
          summary: "自架 Android 應用程式，內建背景二進位差異（Binary Diff）APK 更新管線——透過 JNI 呼叫原生 HDiffPatch 搭配 WorkManager 增量修補，免去重複下載完整安裝檔。",
          capabilities: [
            "透過 Android JNI 呼叫原生 libhpatchz.so 修補",
            "以 WorkManager 排程執行背景增量更新",
            "大幅降低自架版本發布的流量與下載耗時",
          ],
        },
      },
    },

    contact: {
      heading: "一起創作吧。",
      note: "歡迎洽詢平面設計委託與活動、人像攝影合作。",
    },
  },
};
