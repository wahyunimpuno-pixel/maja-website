/**
 * MAJA CMS Data Store (Webflow-ready Collections: Authors, Services, Industries, Articles, Network Nodes)
 * Strict Trust & Credibility compliance: no fabricated metrics, client testimonials, logos, or certifications.
 */
window.MAJA_CMS = {
  authors: [
    {
      id: "desk-procurement",
      slug: "maja-procurement-desk",
      name: { id: "Tim Pengadaan MAJA", en: "MAJA Procurement Desk", zh: "MAJA 采购研究组" },
      role: { id: "Pengadaan & Evaluasi Pemasok", en: "Procurement & Supplier Evaluation", zh: "采购与供应商评估" }
    },
    {
      id: "desk-commodities",
      slug: "maja-commodity-research",
      name: { id: "Tim Riset Komoditas MAJA", en: "MAJA Commodity Research Desk", zh: "MAJA 商品研究组" },
      role: { id: "Riset Komoditas Indonesia", en: "Indonesian Commodity Insights", zh: "印尼商品洞察" }
    },
    {
      id: "desk-supplychain",
      slug: "maja-supply-chain-desk",
      name: { id: "Tim Arsitektur Rantai Pasok MAJA", en: "MAJA Supply Chain Architecture Desk", zh: "MAJA 供应链架构组" },
      role: { id: "Logistik, Dokumentasi & Risiko", en: "Logistics, Documentation & Risk", zh: "物流、单证与风险管理" }
    }
  ],

  services: [
    {
      id: "procurement",
      num: "01",
      maturity: "current",
      icon: "layers",
      title: { id: "Procurement", en: "Procurement", zh: "战略采购" },
      summary: {
        id: "Koordinasi pengadaan dari perumusan spesifikasi hingga kesiapan pesanan secara terstruktur.",
        en: "Structured procurement coordination from specification scoping through order readiness.",
        zh: "从规格梳理到订单就绪的全流程结构化采购统筹。"
      },
      deliverables: {
        id: ["Penyusunan & standardisasi dokumen RFQ", "Perbandingan opsi harga berdasarkan Incoterms", "Penyelarasan jadwal, MOQ, dan ketentuan mutu"],
        en: ["Standardized RFQ drafting & specification scoping", "Transparent Incoterms-based price comparisons", "MOQ, lead-time, and quality term alignment"],
        zh: ["标准化 RFQ 询价单与规格梳理", "基于贸易术语（Incoterms）的透明比价", "起订量、交期与质量条款对齐"]
      }
    },
    {
      id: "sourcing",
      num: "02",
      maturity: "current",
      icon: "compass",
      title: { id: "Sourcing", en: "Sourcing", zh: "专业寻源" },
      summary: {
        id: "Menghubungkan kebutuhan domestik dan ekspor dengan produsen komoditas serta pemasok industri Indonesia.",
        en: "Connecting domestic and export demand with Indonesian commodity producers and industrial suppliers.",
        zh: "将本地与海外需求精准匹配至印尼商品生产商与工业供应商。"
      },
      deliverables: {
        id: ["Pemetaan potensi asal komoditas regional", "Koordinasi sampel & kesesuaian spesifikasi teknis", "Kesiapan dokumentasi perdagangan awal"],
        en: ["Regional origin mapping across key commodities", "Sample coordination & technical spec verification", "Early-stage trade documentation readiness"],
        zh: ["核心商品区域产区映射", "样品协调与技术规格一致性核对", "前期贸易单证准备度梳理"]
      }
    },
    {
      id: "supplier-discovery",
      num: "03",
      maturity: "current",
      icon: "search",
      title: { id: "Supplier Discovery", en: "Supplier Discovery", zh: "供应商发现" },
      summary: {
        id: "Identifikasi dan penyaringan awal pemasok berbasis kejelasan legalitas, kapasitas, dan konsistensi komunikasi.",
        en: "Targeted supplier identification and preliminary screening anchored in legality, capacity, and responsiveness.",
        zh: "围绕合规资质、产能匹配度与沟通响应效率开展供应商定向寻访与初筛。"
      },
      deliverables: {
        id: ["Pengecekan identitas usaha dasar termasuk NIB", "Evaluasi kecocokan kapasitas & musim produksi", "Penyusunan daftar pendek (shortlist) pemasok relevan"],
        en: ["Basic business registration review including NIB", "Capacity & seasonal availability alignment", "Structured shortlist reporting for buyer review"],
        zh: ["基础商业注册信息核查（含 NIB）", "产能规模与产季供应匹配评估", "形成结构化候选供应商清单"]
      }
    },
    {
      id: "supply-chain-solutions",
      num: "04",
      maturity: "roadmap",
      icon: "network",
      title: { id: "Supply Chain Solutions", en: "Supply Chain Solutions", zh: "供应链解决方案" },
      summary: {
        id: "Integrasi koordinasi konsolidasi, kesiapan dokumen lintas batas, dan peta jalan pelacakan digital.",
        en: "Coordinated consolidation workflows, cross-border document readiness, and future digital tracking architecture.",
        zh: "统筹集货流程、跨境单证协同，并逐步构建数字化追踪基础设施。"
      },
      deliverables: {
        id: ["Alur kerja koordinasi ekspor & logistik (Aktif)", "Portal pelacakan status pengadaan digital (Roadmap)", "Analitik risiko & kesiapan rantai dingin (Roadmap)"],
        en: ["Export coordination & document handoff (Active)", "Digital milestone tracking portal (Roadmap)", "Risk & cold-chain readiness analytics (Roadmap)"],
        zh: ["出口协调与单证交接流程（当前）", "数字化节点追踪门户（规划中）", "风险与冷链就绪度分析（规划中）"]
      }
    }
  ],

  industries: [
    {
      id: "agriculture",
      imageKey: "agriculture",
      title: { id: "Pertanian", en: "Agriculture", zh: "农产品" },
      origin: { id: "Jawa, Sumatra, Sulawesi & Bali", en: "Java, Sumatra, Sulawesi & Bali", zh: "爪哇、苏门答腊、苏拉威西与巴厘" },
      summary: {
        id: "Konsolidasi hasil panen tropis dan komoditas pertanian berbasis standar sortasi serta perencanaan musim.",
        en: "Consolidation of tropical harvests and agricultural commodities built around grading discipline and seasonal planning.",
        zh: "围绕分级标准与产季规划开展热带农产品及基础农业原料的集货寻源。"
      },
      focus: {
        id: "Standardisasi lot, kelembapan, kemasan karung/palet, serta ketepatan waktu pasca-panen.",
        en: "Lot standardization, moisture control, clean packaging, and post-harvest scheduling.",
        zh: "批次标准化、水分控制、洁净包装及采后交期衔接。"
      },
      quality: {
        id: "Kadar air terukur · Kebersihan dari benda asing · Ketertelusuran wilayah panen",
        en: "Verified moisture · Foreign matter screening · Regional harvest traceability",
        zh: "水分检测 · 杂质筛除 · 产区溯源记录"
      },
      articleCategory: "agriculture"
    },
    {
      id: "spices",
      imageKey: "spices",
      title: { id: "Rempah-Rempah", en: "Spices", zh: "香料" },
      origin: { id: "Maluku, Sulawesi Utara, Lampung & Kerinci", en: "Maluku, North Sulawesi, Lampung & Kerinci", zh: "马鲁古、北苏拉威西、楠榜与葛林芝" },
      summary: {
        id: "Pala, cengkeh, lada hitam, dan kayu manis dengan perhatian khusus pada kadar minyak atsiri dan kebersihan mutu.",
        en: "Nutmeg, cloves, black pepper, and cassia sourced with emphasis on cleanliness, grading, and moisture stability.",
        zh: "聚焦肉豆蔻、丁香、黑胡椒与肉桂，注重净度、等级与水分稳定性。"
      },
      focus: {
        id: "Sortasi ukuran/grade, pencegahan jamur saat transit laut, dan kelengkapan dokumen fitosanitari.",
        en: "Grade sorting, mold prevention during ocean transit, and phytosanitary document readiness.",
        zh: "规格分级、海运防霉包装以及植物检疫单证准备。"
      },
      quality: {
        id: "Grade BWP/ABCD/FAQ · Kontrol kadar air · Pengemasan kedap lembap",
        en: "Grade BWP/ABCD/FAQ · Moisture control · Moisture-barrier packaging",
        zh: "国际常用等级 · 严格水分管控 · 防潮密封包装"
      },
      articleCategory: "spices"
    },
    {
      id: "coffee",
      imageKey: "coffee",
      title: { id: "Kopi", en: "Coffee", zh: "咖啡" },
      origin: { id: "Aceh Gayo, Sumatra Utara, Jawa Barat & Toraja", en: "Aceh Gayo, North Sumatra, West Java & Toraja", zh: "亚齐伽佑、北苏门答腊、西爪哇与托拉查" },
      summary: {
        id: "Biji kopi hijau (green bean) Arabika dan Robusta untuk kebutuhan roastery, trading house, dan distribusi komersial.",
        en: "Arabica and Robusta green beans coordinated for roasters, trading houses, and commercial buyers.",
        zh: "为烘焙商、贸易企业与商业买家协调阿拉比卡与罗布斯塔咖啡生豆。"
      },
      focus: {
        id: "Kesesuaian profil proses (washed, honey, wet-hulled), hitung cacat (defect), dan konsistensi sampel pra-pengiriman.",
        en: "Processing alignment (washed, honey, wet-hulled), defect screening, and pre-shipment sample consistency.",
        zh: "处理法匹配（水洗、蜜处理、湿刨）、瑕疵率筛选与装运前样品一致性。"
      },
      quality: {
        id: "Water activity & kadar air · Ukuran layar (screen size) · Karung GrainPro/jute",
        en: "Water activity & moisture · Screen size grading · GrainPro / jute packing",
        zh: "水分活度与含水率 · 筛网目数分级 · GrainPro/麻袋包装"
      },
      articleCategory: "coffee"
    },
    {
      id: "fisheries",
      imageKey: "fisheries",
      title: { id: "Perikanan", en: "Fisheries", zh: "水产海鲜" },
      origin: { id: "Jawa Timur, Sulawesi Selatan, Maluku & Papua", en: "East Java, South Sulawesi, Maluku & Papua", zh: "东爪哇、南苏拉威西、马鲁古与巴布亚" },
      summary: {
        id: "Pendekatan sourcing hasil laut yang menempatkan integritas rantai dingin dan kepatuhan penanganan sebagai prioritas utama.",
        en: "Seafood sourcing workflows prioritizing cold-chain integrity, hygienic handling, and export documentation.",
        zh: "以冷链完整性、卫生规范与出口单证合规为核心的水产品寻源协同。"
      },
      focus: {
        id: "Pengendalian suhu stabil, kesiapan cold storage berstandar, dan dokumentasi tangkapan yang rapi.",
        en: "Stable temperature discipline, refrigerated storage readiness, and clean catch documentation.",
        zh: "全程温控纪律、冷库就绪度及完整的捕捞/来源记录。"
      },
      quality: {
        id: "Suhu rantai dingin · Pengemasan vacuum/master carton · Kesiapan inspeksi",
        en: "Cold-chain temperature · Vacuum / master carton packing · Inspection readiness",
        zh: "冷链温度标准 · 真空与外箱规范 · 检验准备度"
      },
      articleCategory: "fisheries"
    },
    {
      id: "industrial",
      imageKey: "industrial",
      title: { id: "Pasokan Industri", en: "Industrial Supplies", zh: "工业物资" },
      origin: { id: "Kawasan Industri Jabodetabek, Jawa Barat & Jawa Timur", en: "Greater Jakarta, West Java & East Java Industrial Belts", zh: "大雅加达、西爪哇与东爪哇工业带" },
      summary: {
        id: "Pengadaan bahan pendukung manufaktur, kemasan industri, komponen teknik, dan perlengkapan operasional B2B.",
        en: "Sourcing of manufacturing consumables, industrial packaging, technical components, and B2B operational supplies.",
        zh: "涵盖制造耗材、工业包装、技术零部件及企业级运营物资采购。"
      },
      focus: {
        id: "Kecocokan datasheet teknis, kejelasan MOQ, kontrol lead-time, dan opsi pemasok cadangan.",
        en: "Technical datasheet alignment, MOQ clarity, lead-time discipline, and backup supplier qualification.",
        zh: "技术参数表匹配、起订量清晰度、交期控制与备选供应商储备。"
      },
      quality: {
        id: "Spesifikasi dimensi & material · Inspeksi kemasan · Garansi kesesuaian sampel",
        en: "Dimensional & material specs · Packaging checks · Sample conformance",
        zh: "尺寸材质参数 · 包装检查 · 样品一致性确认"
      },
      articleCategory: "industrial"
    }
  ],

  // Coordinates mapped onto clean stylized 0..1000 x 0..480 equirectangular-style viewBox
  networkNodes: [
    {
      id: "sumatra", x: 645, y: 278, type: "origin",
      name: { id: "Koridor Sumatra", en: "Sumatra Corridor", zh: "苏门答腊产区" },
      desc: {
        id: "Sentra potensial untuk kopi Arabika/Robusta, lada hitam, dan kayu manis.",
        en: "Indicative origin corridor for Arabica/Robusta coffee, black pepper, and cassia.",
        zh: "阿拉比卡/罗布斯塔咖啡、黑胡椒与肉桂的重要潜在产区。"
      }
    },
    {
      id: "java", x: 688, y: 312, type: "hub",
      name: { id: "Hub Koordinasi Jawa", en: "Java Coordination Hub", zh: "爪哇协调枢纽" },
      desc: {
        id: "Titik konseptual koordinasi pengadaan, dokumentasi ekspor, dan pasokan industri.",
        en: "Conceptual coordination anchor for procurement, documentation readiness, and industrial supplies.",
        zh: "采购统筹、出口单证准备与工业物资协同的概念性核心节点。"
      }
    },
    {
      id: "sulawesi", x: 735, y: 280, type: "origin",
      name: { id: "Klaster Sulawesi", en: "Sulawesi Cluster", zh: "苏拉威西产区" },
      desc: {
        id: "Wilayah potensial untuk kopi dataran tinggi, rempah, hasil laut, dan produk pertanian.",
        en: "Indicative sourcing cluster for highland coffee, spices, seafood, and agricultural harvests.",
        zh: "高山咖啡、香料、水产与农产品潜在集货区。"
      }
    },
    {
      id: "maluku", x: 778, y: 288, type: "origin",
      name: { id: "Koridor Maluku", en: "Maluku Corridor", zh: "马鲁古产区" },
      desc: {
        id: "Wilayah historis pala, cengkeh, dan komoditas perikanan laut dalam.",
        en: "Historic origin corridor for nutmeg, cloves, and marine fisheries commodities.",
        zh: "肉豆蔻、丁香与远洋水产的传统核心产区。"
      }
    },
    {
      id: "singapore", x: 662, y: 256, type: "hub",
      name: { id: "Gerbang Transit Regional", en: "Regional Transit Gateway", zh: "区域中转门户" },
      desc: {
        id: "Konektivitas rute pelayaran regional menuju pasar Asia Tenggara dan global.",
        en: "Conceptual maritime transshipment corridor linking Indonesia to global trade lanes.",
        zh: "连接印尼与全球航运网络的区域海运中转方向。"
      }
    },
    {
      id: "east-asia", x: 790, y: 158, type: "market",
      name: { id: "Pasar Asia Timur", en: "East Asia Markets", zh: "东亚目标市场" },
      desc: {
        id: "Arah pasar potensial untuk kopi, rempah, perikanan, dan bahan baku industri (dukungan Mandarin).",
        en: "Prospective trade destination for coffee, spices, seafood, and inputs (Mandarin-ready platform).",
        zh: "咖啡、香料、水产与工业原料的潜在贸易方向（提供中文平台支持）。"
      }
    },
    {
      id: "middle-east", x: 525, y: 192, type: "market",
      name: { id: "Pasar Timur Tengah", en: "Middle East Markets", zh: "中东目标市场" },
      desc: {
        id: "Konektivitas permintaan potensial untuk rempah-rempah, kopi, dan komoditas pangan.",
        en: "Prospective demand corridor for Indonesian spices, coffee, and food commodities.",
        zh: "香料、咖啡与食品原料的潜在需求市场。"
      }
    },
    {
      id: "europe", x: 430, y: 118, type: "market",
      name: { id: "Pasar Eropa", en: "European Markets", zh: "欧洲目标市场" },
      desc: {
        id: "Fokus kesiapan dokumentasi, ketertelusuran mutu, dan transparansi spesifikasi pembeli.",
        en: "Prospective destination requiring high documentation readiness and specification transparency.",
        zh: "对单证合规、质量溯源与规格透明度要求较高的潜在市场。"
      }
    },
    {
      id: "americas", x: 185, y: 150, type: "market",
      name: { id: "Pasar Amerika", en: "Americas Markets", zh: "美洲目标市场" },
      desc: {
        id: "Akses informasi pengadaan jarak jauh dengan komunikasi terstruktur lintas zona waktu.",
        en: "Long-haul prospective market supported by structured, asynchronous RFQ documentation.",
        zh: "依托结构化 RFQ 文件支持跨时区沟通的潜在远洋市场。"
      }
    }
  ],

  categories: [
    { id: "all", label: { id: "Semua Kategori", en: "All Categories", zh: "全部分类" } },
    { id: "procurement", label: { id: "Procurement", en: "Procurement", zh: "战略采购" } },
    { id: "spices", label: { id: "Rempah", en: "Spices", zh: "香料" } },
    { id: "coffee", label: { id: "Kopi", en: "Coffee", zh: "咖啡" } },
    { id: "fisheries", label: { id: "Perikanan", en: "Fisheries", zh: "水产" } },
    { id: "agriculture", label: { id: "Pertanian", en: "Agriculture", zh: "农产品" } },
    { id: "industrial", label: { id: "Industri", en: "Industrial", zh: "工业物资" } },
    { id: "compliance", label: { id: "Kepatuhan & Dokumen", en: "Compliance & Docs", zh: "合规与单证" } },
    { id: "strategy", label: { id: "Strategi", en: "Strategy", zh: "策略洞察" } },
    { id: "supply-chain", label: { id: "Rantai Pasok", en: "Supply Chain", zh: "供应链" } }
  ],

  articles: [
    {
      id: "art-01",
      slug: "strategic-procurement-southeast-asia",
      category: "procurement",
      authorId: "desk-procurement",
      date: "2026-12-18",
      readTime: 6,
      imageKey: "hero",
      related: ["art-05", "art-06", "art-10"],
      title: {
        id: "Memahami Pengadaan Strategis di Asia Tenggara untuk Bisnis Modern",
        en: "Understanding Strategic Procurement in Southeast Asia",
        zh: "理解东南亚现代企业的战略采购框架"
      },
      excerpt: {
        id: "Mengapa peralihan dari pembelian reaktif menuju pengadaan berbasis struktur, kejelasan data, dan validasi pemasok menentukan ketahanan usaha.",
        en: "Why moving from reactive spot buying to structured specifications, transparent pricing, and disciplined supplier screening strengthens resilience.",
        zh: "为什么从被动零星采购转向结构化规格、透明定价与严谨供应商筛选能提升企业韧性。"
      },
      takeaways: {
        id: ["Definisikan spesifikasi teknis dan toleransi mutu sebelum meminta harga.", "Pisahkan biaya barang, pengemasan, dan logistik agar perbandingan penawaran adil.", "Dokumentasikan setiap komunikasi RFQ sebagai dasar evaluasi pemasok."],
        en: ["Define technical specs and tolerances before requesting quotes.", "Separate product cost, packaging, and freight for apples-to-apples comparisons.", "Maintain standardized RFQ records to evaluate supplier consistency."],
        zh: ["在询价前明确技术规格与允许误差范围。", "拆分货值、包装与运费，确保报价对比公平透明。", "保留标准化 RFQ 记录作为供应商长期评估依据。"]
      },
      sections: {
        id: [
          { h: "Dari Transaksi Cepat ke Fondasi Terstruktur", p: "Banyak perusahaan berkembang memulai pengadaan secara reaktif—mencari pemasok hanya ketika stok menipis. Di pasar Asia Tenggara yang dinamis dan terbagi di berbagai pulau, pendekatan ini memicu fluktuasi harga, ketidakpastian jadwal, serta risiko ketidaksesuaian mutu." },
          { h: "Tiga Pilar Pengadaan yang Sehat", p: "Pengadaan strategis bertumpu pada tiga elemen praktis: kejelasan kebutuhan internal (spesifikasi, MOQ, waktu tiba), pemahaman kapasitas riil pemasok, serta transparansi dokumen komersial termasuk syarat Incoterms yang disepakati kedua pihak." },
          { h: "Peran Transparansi Lintas Bahasa", p: "Ketika pembeli internasional berinteraksi dengan produsen lokal di Indonesia, perbedaan istilah mutu atau kemasan sering memicu salah paham. Menggunakan ringkasan kebutuhan terstruktur dalam Bahasa Indonesia, Inggris, maupun Mandarin membantu mempersempit celah komunikasi sejak hari pertama." }
        ],
        en: [
          { h: "Moving Beyond Reactive Spot Buying", p: "Growing businesses often start sourcing reactively—calling suppliers only when inventory runs low. Across archipelagic Southeast Asia, reactive buying amplifies price volatility, missed sailing windows, and inconsistent lot quality." },
          { h: "Three Practical Pillars", p: "Strategic procurement rests on three essentials: clear internal scoping (specs, MOQ, arrival window), realistic evaluation of producer capacity, and transparent commercial documentation including agreed Incoterms." },
          { h: "Bridging Language and Specification Gaps", p: "Cross-border sourcing frequently stalls over misaligned definitions of grade, moisture, or packing. Structured multilingual briefs in Indonesian, English, and Mandarin eliminate ambiguity before production begins." }
        ],
        zh: [
          { h: "从应急采购走向结构化体系", p: "许多成长型企业在库存告急时才临时寻找供应商。在地理分散、物流多元的东南亚市场，这种模式容易导致价格波动、交期延误和批次品质不一。" },
          { h: "稳健采购的三大支柱", p: "战略采购围绕三项核心展开：清晰的内部需求定义（规格、起订量、交货窗口）、对生产商真实产能的理性评估，以及包含贸易术语（Incoterms）在内的透明单证条款。" },
          { h: "跨语言沟通的重要性", p: "跨境寻源中常见的争议往往源自对等级、水分或包装定义的理解差异。在印尼语、英语与中文间保持统一的规格文本，可从源头降低误解风险。" }
        ]
      }
    },
    {
      id: "art-02",
      slug: "indonesian-spices-sourcing-guide",
      category: "spices",
      authorId: "desk-commodities",
      date: "2026-12-14",
      readTime: 7,
      imageKey: "spices",
      related: ["art-07", "art-09", "art-01"],
      title: {
        id: "Panduan Sourcing Rempah Indonesia: Dari Kebun hingga Pelabuhan Ekspor",
        en: "Indonesian Spices Export Guide: From Farm Gate to Global Port",
        zh: "印尼香料寻源指南：从产区到出口港口的品控逻辑"
      },
      excerpt: {
        id: "Hal krusial dalam pengadaan pala, cengkeh, lada hitam, dan kayu manis: standar kadar air, pencegahan jamur, hingga kesiapan kemasan laut.",
        en: "Core fundamentals for nutmeg, cloves, black pepper, and cassia: moisture discipline, mold prevention, grading terms, and export packing.",
        zh: "肉豆蔻、丁香、黑胡椒与肉桂采购关键：水分管控、防霉措施、等级标准与海运包装。"
      },
      takeaways: {
        id: ["Kadar air merupakan penentu utama ketahanan rempah selama pelayaran.", "Samakan definisi grade (misalnya ABCD, BWP, atau FAQ) pada kontrak tertulis.", "Gunakan pengemasan berlapis dan ventilasi kontainer sesuai risiko kondensasi."],
        en: ["Moisture content dictates shelf stability during long ocean voyages.", "Write down exact grade terminology (e.g., ABCD, BWP, FAQ) in contracts.", "Select barrier packing and container desiccant plans to prevent condensation."],
        zh: ["水分含量是决定香料海运期间稳定性的首要指标。", "在合同中明确标注等级术语（如 ABCD、BWP、FAQ）。", "结合防潮内袋与集装箱干燥剂方案防止冷凝受潮。"]
      },
      sections: {
        id: [
          { h: "Keberagaman Asal & Variasi Alami", p: "Indonesia dikenal memiliki beragam sentra rempah—mulai dari pala di Maluku hingga lada di Lampung dan kayu manis di Kerinci. Karena sifatnya produk pertanian, warna, aroma, dan kadar minyak atsiri sangat dipengaruhi cuaca dan proses pengeringan." },
          { h: "Kunci Stabilitas Mutu: Pengeringan & Sortasi", p: "Risiko terbesar pengiriman rempah jarak jauh adalah kelembapan berlebih yang memicu jamur. Pembeli dan pemasok perlu menyepakati batas kadar air, metode pengujian sebelum pemuatan, serta persentase toleransi benda asing atau biji pecah." },
          { h: "Kesiapan Dokumen Ekspor", p: "Selain kesepakatan teknis, pengiriman lintas batas lazimnya memerlukan faktur komersial, daftar muatan (packing list), sertifikat asal, serta dokumen karantina tumbuhan/fitosanitari sesuai regulasi negara tujuan." }
        ],
        en: [
          { h: "Archipelagic Origin Diversity", p: "Indonesian spices span distinct microclimates—nutmeg from Maluku, pepper from Lampung, cassia from Kerinci. Because these are agricultural goods, aroma, color, and volatile oil levels naturally shift with weather and post-harvest drying." },
          { h: "Drying, Grading, and Moisture Control", p: "Excess moisture is the primary cause of spoilage in ocean freight. Buyers and suppliers should explicitly align on moisture ceilings, pre-loading checks, and tolerance limits for broken kernels or foreign matter." },
          { h: "Documentation Workflow", p: "Cross-border spice shipments typically require commercial invoices, packing lists, certificates of origin, and phytosanitary clearance tailored to the destination country's import rules." }
        ],
        zh: [
          { h: "多岛产区带来的风味与品质差异", p: "印尼香料分布于不同微气候产区，例如马鲁古肉豆蔻、楠榜黑胡椒与葛林芝肉桂。受季节降雨与采后干燥方式影响，色泽、香气及挥发油含量存在自然波动。" },
          { h: "干燥、分级与防霉控制", p: "水分超标是海运变质的主要诱因。买卖双方应在装柜前明确最高含水率、杂质容忍度及碎粒比例，并确认检验方式。" },
          { h: "出口单证准备", p: "跨境香料贸易通常涉及商业发票、装箱单、原产地证及符合目的国要求的植物检疫证书，提前核对可大幅降低清关延误风险。" }
        ]
      }
    },
    {
      id: "art-03",
      slug: "coffee-sourcing-origin-risk",
      category: "coffee",
      authorId: "desk-commodities",
      date: "2026-12-10",
      readTime: 6,
      imageKey: "coffee",
      related: ["art-02", "art-07", "art-10"],
      title: {
        id: "Sourcing Kopi Spesialti & Komersial: Mengelola Risiko Musim Panen",
        en: "Specialty & Commercial Coffee Sourcing: Navigating Origin Risk",
        zh: "精品与商业咖啡寻源：如何应对产季波动与品质风险"
      },
      excerpt: {
        id: "Perbedaan karakter panen Sumatra, Jawa, dan Sulawesi, pentingnya spesifikasi water activity, serta menyamakan sampel pra-pengiriman.",
        en: "Understanding harvest timing across Sumatra, Java, and Sulawesi, moisture and water activity checks, and disciplined sample approvals.",
        zh: "解析苏门答腊、爪哇与苏拉威西产季差异，掌握水分活度监测与装运前样品确认机制。"
      },
      takeaways: {
        id: ["Selalu bedakan sampel penawaran (offer sample) dan sampel pra-pengiriman (PSS).", "Perhatikan aktivitas air (water activity) selain kadar air untuk mencegah penuaan dini.", "Rencanakan buffer stok menghadapi puncak dan jeda musim panen."],
        en: ["Distinguish offer samples from pre-shipment samples (PSS) in writing.", "Track water activity alongside moisture to preserve green bean freshness.", "Plan buffer schedules around regional peak and off-peak harvest cycles."],
        zh: ["明确区分报价样品（Offer Sample）与装运前样品（PSS）。", "同时关注水分活度与含水率，避免生豆老化。", "围绕产季峰谷规划合理的安全库存窗口。"]
      },
      sections: {
        id: [
          { h: "Karakteristik Proses Pasca-Panen Indonesia", p: "Indonesia menawarkan variasi proses yang kaya: wet-hulled (giling basah) yang dikenal di Sumatra, full-washed yang bersih di beberapa kawasan Jawa, hingga honey dan natural di Bali dan Sulawesi. Setiap proses membutuhkan ekspektasi profil rasa dan tampilan fisik biji yang berbeda." },
          { h: "Disiplin Sampel & Standar Pengemasan", p: "Dalam pengadaan B2B, keputusan pembelian sebaiknya mengacu pada dua tahap sampel: sampel awal untuk evaluasi rasa/grade dan pre-shipment sample dari lot aktual yang siap dikemas. Penggunaan karung pelapis kedap udara (hermetic liner) membantu menjaga kualitas selama transit." },
          { h: "Menyelaraskan Model Langsung vs Konsolidator", p: "Pembeli volume kecil maupun menengah sering mendapat manfaat dari konsolidasi beberapa lot melalui koordinator yang rapi agar efisiensi kontainer dan konsistensi dokumen tetap terjaga." }
        ],
        en: [
          { h: "Diverse Post-Harvest Processing", p: "From wet-hulled profiles in Sumatra to washed coffees in Java and experimental honey or natural lots across Sulawesi and Bali, each method requires distinct green bean inspection criteria and cupping expectations." },
          { h: "Two-Stage Sampling & Hermetic Packing", p: "Disciplined buyers separate initial offer samples from actual pre-shipment samples (PSS) drawn from the packed lot. Hermetic inner liners paired with jute bags protect green coffee from humidity swings in transit." },
          { h: "Direct Farm vs. Consolidation Models", p: "Not every buyer needs a dedicated full-container farm contract immediately. Aggregated sourcing through structured coordination reduces complexity while maintaining traceable lot records." }
        ],
        zh: [
          { h: "丰富的印尼产后处理工艺", p: "苏门答腊湿刨法、爪哇水洗法以及苏拉威西与巴厘的蜜处理/日晒批次各具风味特征，需要对应不同的生豆分级与杯测标准。" },
          { h: "双阶段样品与密封包装", p: "规范的 B2B 采购通常将初期报价样与实货装运前样（PSS）分开留档。内衬气密袋搭配麻袋包装可有效抵御海运湿度变化。" },
          { h: "产地直采与集货协同", p: "对于尚未具备整柜直采规模的买家，通过结构化集货协调机制有助于在控制复杂度与保证批次记录之间取得平衡。" }
        ]
      }
    },
    {
      id: "art-04",
      slug: "sustainable-fisheries-cold-chain",
      category: "fisheries",
      authorId: "desk-supplychain",
      date: "2026-12-06",
      readTime: 6,
      imageKey: "fisheries",
      related: ["art-09", "art-11", "art-05"],
      title: {
        id: "Rantai Pasok Perikanan Berkelanjutan: Dasar Integritas Cold-Chain",
        en: "Sustainable Fisheries Supply Chains: Cold-Chain Integrity Basics",
        zh: "可持续水产供应链：冷链完整性与温控基础"
      },
      excerpt: {
        id: "Mengapa stabilitas suhu, pencatatan asal tangkapan, dan koordinasi pelabuhan merupakan penentu utama dalam pengadaan hasil laut.",
        en: "Why unbroken temperature control, clean catch documentation, and port coordination determine quality outcomes in seafood sourcing.",
        zh: "为何不间断温控、清晰的来源记录与港口衔接决定了水产采购的品质底线。"
      },
      takeaways: {
        id: ["Satu jeda suhu saja dapat menurunkan umur simpan produk laut secara signifikan.", "Siapkan catatan lokasi dan metode penanganan sebelum barang memasuki gudang beku.", "Selaraskan jadwal container reefer agar waktu tunggu di dermaga seminimal mungkin."],
        en: ["Even brief temperature breaks sharply reduce seafood shelf life.", "Document handling and origin logs before product enters cold storage.", "Synchronize reefer container scheduling to minimize port dwell time."],
        zh: ["哪怕短暂的断链升温也会大幅缩短海产品保质期。", "在入库前完成捕捞来源与处理节点记录。", "精准衔接冷藏集装箱（Reefer）截关时间，缩短港区滞留。"]
      },
      sections: {
        id: [
          { h: "Kerentanan Mutu pada Komoditas Suhu Rendah", p: "Berbeda dari komoditas kering, hasil laut sangat sensitif terhadap kenaikan suhu dan jeda waktu pemindahan. Kesuksesan pengadaan perikanan bergantung pada disiplin rantai dingin dari titik pendaratan, pengolahan, penyimpanan beku, hingga pemuatan kontainer berpendingin." },
          { h: "Dokumentasi & Kesiapan Inspeksi", p: "Pembeli domestik modern maupun importir lintas negara umumnya meminta transparansi riwayat penanganan, spesifikasi ukuran/glazing, serta kesiapan sertifikat kesehatan sesuai ketentuan negara tujuan." },
          { h: "Arah Pengembangan Teknologi Masa Depan", p: "Salah satu peta jalan pengembangan MAJA di masa depan adalah mengintegrasikan pencatatan suhu digital selama pengiriman agar seluruh pihak memiliki visibilitas yang dapat diaudit." }
        ],
        en: [
          { h: "Temperature Sensitivity Across Handoffs", p: "Unlike dry commodities, seafood degrades rapidly with minor temperature deviations. Reliable sourcing requires unbroken discipline from landing, hygienic processing, and cold storage into reefer loading." },
          { h: "Documentation and Traceability Readiness", p: "Modern buyers expect clarity on size grading, glazing percentage, packing dates, and health documentation aligned with destination regulatory requirements." },
          { h: "Future Digital Roadmap", p: "Integrating automated cold-chain telemetry is part of MAJA's planned future development—distinct from today's manual coordination workflows—to give partners auditable visibility." }
        ],
        zh: [
          { h: "跨环节温控的高度敏感性", p: "与干货商品不同，水产品对温度波动极为敏感。稳定的品质依赖从捕捞上岸、卫生加工、冷库暂存到冷藏柜装运的全程温控纪律。" },
          { h: "规格透明与单证就绪", p: "现代买家通常要求明确规格分级、包冰比例、包装日期及符合目的国法规的卫生检验文件。" },
          { h: "未来数字化规划", p: "自动化冷链温控数据集成属于 MAJA 的未来研发路线图（与当前人工统筹服务明确区分），旨在逐步实现可审计的全程可视。" }
        ]
      }
    },
    {
      id: "art-05",
      slug: "supplier-discovery-due-diligence",
      category: "procurement",
      authorId: "desk-procurement",
      date: "2026-12-02",
      readTime: 8,
      imageKey: "industrial",
      related: ["art-01", "art-08", "art-09"],
      title: {
        id: "Kerangka Penemuan & Uji Tuntas Pemasok bagi Pembeli B2B",
        en: "Supplier Discovery & Due Diligence Framework for Buyers",
        zh: "B2B 买家指南：供应商寻访与尽职初筛框架"
      },
      excerpt: {
        id: "Daftar periksa praktis mencakup identitas legal (termasuk NIB), kapasitas nyata, konsistensi sampel, dan kejelasan komunikasi.",
        en: "A practical screening checklist covering legal registration (including NIB), realistic capacity, sample consistency, and communication speed.",
        zh: "一份涵盖企业合法注册（含 NIB）、真实产能、样品一致性与沟通效率的实用初筛清单。"
      },
      takeaways: {
        id: ["Verifikasi identitas legal dasar seperti NIB sebelum mengirim komitmen finansial.", "Uji konsistensi komunikasi dan kejelasan respons tertulis selama tahap RFQ.", "Nilai apakah kapasitas produksi pemasok proporsional dengan volume pesanan Anda."],
        en: ["Confirm baseline legal identity such as NIB prior to financial commitments.", "Evaluate written responsiveness and clarity during the RFQ stage.", "Ensure the supplier's capacity is realistic relative to your order size."],
        zh: ["在达成财务承诺前核验 NIB 等基础合法注册信息。", "在 RFQ 询价阶段评估对方的书面响应速度与专业清晰度。", "核实供应商产能是否与您的订单规模相匹配。"]
      },
      sections: {
        id: [
          { h: "Tahap 1: Legalitas & Identitas Usaha", p: "Di Indonesia, Nomor Induk Berusaha (NIB) menjadi identitas dasar pelaku usaha yang wajib diperiksa secara transparan. Nama entitas pada penawaran, faktur, dan rekening pembayaran harus konsisten." },
          { h: "Tahap 2: Realisme Kapasitas & Spesifikasi", p: "Pemasok yang sehat bersedia menjelaskan batasan mereka secara jujur—seperti minimal order (MOQ), jadwal musim panen, atau lead-time pengadaan bahan baku—dibandingkan menjanjikan segalanya tanpa rincian." },
          { h: "Tahap 3: Evaluasi Sampel & Uji Skala Kecil", p: "Sebelum masuk ke kontrak volume besar, lakukan evaluasi sampel tertulis serta pesanan uji terukur untuk memverifikasi akurasi kemasan, dokumen, dan ketepatan waktu." }
        ],
        en: [
          { h: "Stage 1: Legal Identity & Matching Records", p: "In Indonesia, verifying a business's NIB (Business Identification Number) establishes baseline legitimacy. Ensure legal names align consistently across quotations, invoices, and banking instructions." },
          { h: "Stage 2: Realistic Capacity Disclosure", p: "Trustworthy suppliers communicate boundaries clearly—minimum order quantities, seasonal windows, and raw-material lead times—rather than agreeing to every term without proof." },
          { h: "Stage 3: Sample Review & Trial Orders", p: "Validate packaging accuracy, document quality, and delivery punctuality through documented samples and measured pilot orders before scaling volume." }
        ],
        zh: [
          { h: "第一阶段：合法资质与主体一致性", p: "在印尼开展商业合作时，核验企业的 NIB（商业识别号）是基础尽调步骤，并需确保报价单、发票及收款账户的企业名称完全一致。" },
          { h: "第二阶段：真实产能与边界披露", p: "可靠的供应商会坦诚沟通最小起订量（MOQ）、产季限制与原材料备货周期，而非不加核实地答应所有条件。" },
          { h: "第三阶段：样品评估与小单试运行", p: "在扩大采购规模前，通过书面样品确认与可控试单检验对方的包装规范、单证准确性与交期信誉。" }
        ]
      }
    },
    {
      id: "art-06",
      slug: "transparent-pricing-models-commodities",
      category: "strategy",
      authorId: "desk-supplychain",
      date: "2026-11-28",
      readTime: 6,
      imageKey: "hero",
      related: ["art-01", "art-11", "art-09"],
      title: {
        id: "Model Harga Transparan dalam Sourcing Komoditas: Memahami EXW, FOB, dan CIF",
        en: "Transparent Pricing Models in Commodity Sourcing: EXW, FOB & CIF",
        zh: "商品寻源中的透明定价：理解 EXW、FOB 与 CIF 成本构成"
      },
      excerpt: {
        id: "Cara menghitung total biaya sampai tujuan (landed cost) dan menghindari komponen biaya tersembunyi antar pemasok.",
        en: "How to calculate true landed cost and compare supplier quotations fairly without overlooking hidden freight or handling fees.",
        zh: "如何准确测算综合到岸成本（Landed Cost），公平比较报价并规避隐藏费用。"
      },
      takeaways: {
        id: ["Selalu sebutkan lokasi pelabuhan spesifik di belakang istilah Incoterms.", "Bandingkan penawaran dengan komponen biaya yang setara (apple-to-apple).", "Sertakan estimasi biaya karantina, fumigasi, dan asuransi ke dalam perhitungan."],
        en: ["Always specify the exact named port or facility alongside Incoterms.", "Normalize supplier quotes to identical terms before choosing based on unit price.", "Factor in inspection, fumigation, documentation, and insurance costs."],
        zh: ["在贸易术语后务必注明具体港口或交付地点。", "先将不同报价换算至同一条款口径，再对比单价。", "将检验、熏蒸、单证与保险等附加费用纳入总成本。"]
      },
      sections: {
        id: [
          { h: "Mengapa Harga Satuan Saja Menyesatkan", p: "Dua penawaran dengan harga per kilogram yang tampak berbeda bisa menghasilkan biaya akhir yang sama—atau sebaliknya—ketika biaya truk lokal, pemuatan pelabuhan, kemasan khusus, dan pengurusan dokumen belum disetarakan." },
          { h: "Perbedaan Praktis EXW, FOB, dan CIF", p: "Pada skema EXW, pembeli menanggung hampir seluruh pengangkutan sejak gudang asal. Pada FOB, tanggung jawab berpindah saat barang berada di atas kapal di pelabuhan muat. Pada CIF, pemasok turut mencakup biaya angkut laut dan asuransi dasar hingga pelabuhan tujuan." },
          { h: "Membangun Struktur RFQ yang Jelas", p: "Dengan meminta pemasok memisahkan harga barang, biaya kemasan, serta komponen logistik lokal, tim pengadaan dapat mengelola anggaran dengan akurasi lebih tinggi." }
        ],
        en: [
          { h: "Why Unit Price Alone Misleads", p: "Two quotes displaying different per-kilogram numbers can swap rankings once inland haulage, port handling, export packaging, and document fees are factored in." },
          { h: "Practical Differences: EXW, FOB, CIF", p: "EXW places logistics responsibility on the buyer from the origin gate. FOB transfers risk once goods are loaded aboard the vessel at the port of departure. CIF extends supplier responsibility to include ocean freight and baseline insurance to the destination port." },
          { h: "Designing Transparent RFQs", p: "Requesting itemized pricing for product, packaging, and local handling allows buyers to spot cost drivers accurately and negotiate constructively." }
        ],
        zh: [
          { h: "为何不能只看商品单价", p: "若未统一核算内陆拖车、港杂、出口包装及单证费用，表面单价较低的报价在实际到岸后反而可能更高。" },
          { h: "EXW、FOB 与 CIF 的实操差异", p: "EXW 模式下买家需承担从工厂提货后的绝大部分物流责任；FOB 在装运港货物装船后转移风险；CIF 则由卖方承担海运费及基础保险至目的港。" },
          { h: "搭建透明的 RFQ 报价结构", p: "要求供应商分别列明货价、包装费及本地操作费，有助于买家精准识别成本结构并高效谈判。" }
        ]
      }
    },
    {
      id: "art-07",
      slug: "agricultural-commodity-consolidation",
      category: "agriculture",
      authorId: "desk-commodities",
      date: "2026-11-24",
      readTime: 5,
      imageKey: "agriculture",
      related: ["art-02", "art-03", "art-11"],
      title: {
        id: "Konsolidasi Komoditas Pertanian: Mengurangi Fragmentasi Pasokan",
        en: "Agricultural Commodity Consolidation: Reducing Fragmentation",
        zh: "农产品集货协同：如何降低分散产区的供应碎片化风险"
      },
      excerpt: {
        id: "Strategi menyelaraskan lot panen skala kecil menjadi volume siap kirim dengan mutu seragam dan penjadwalan teratur.",
        en: "How structured aggregation points, lot standardization, and harvest calendars help turn fragmented output into reliable supply.",
        zh: "如何通过集货节点、批次标准化与产季日历，将分散产出转化为稳定可控的商业供应。"
      },
      takeaways: {
        id: ["Kelompokkan hasil panen berdasarkan tanggal panen dan kategori grade.", "Standarkan timbangan dan kemasan sejak titik konsolidasi awal.", "Pisahkan lot yang belum memenuhi standar agar tidak mencemari kiriman utama."],
        en: ["Segregate incoming harvests by harvest date and verified grade.", "Standardize weighing and bag labeling at the initial aggregation point.", "Quarantine off-spec lots early so they never compromise primary shipments."],
        zh: ["按采收日期与核定等级对到货农产品进行分区管理。", "在初级集货环节即统一称重与外包装标识。", "及时隔离不达标批次，防止影响主批次品质。"]
      },
      sections: {
        id: [
          { h: "Tantangan Pasokan Skala Kecil", p: "Sebagian besar hasil bumi Indonesia dihasilkan oleh petani dan kelompok tani yang tersebar. Tanpa konsolidasi yang rapi, pembeli akan kesulitan memenuhi volume kontainer dengan keseragaman warna, ukuran, dan kadar air." },
          { h: "Prinsip Penyaringan di Titik Kumpul", p: "Konsolidasi bukan sekadar mencampur seluruh hasil panen dalam satu gudang. Setiap lot masuk perlu diperiksa kelembapan dan kebersihannya, diberi label asal, lalu dikelompokkan sesuai kelas mutu." },
          { h: "Perencanaan Musim & Arus Kas", p: "Menggabungkan jadwal tanam regional dengan perencanaan pembelian bertahap membantu menjaga kontinuitas pasokan sekaligus menghormati kapasitas produksi petani." }
        ],
        en: [
          { h: "Navigating Smallholder Fragmentation", p: "Much of Indonesia's agricultural output originates across dispersed smallholder farms. Without disciplined consolidation, buyers struggle to assemble container-scale volumes with uniform appearance and moisture." },
          { h: "Sorting Before Mixing", p: "Effective consolidation never means blindly blending harvests. Each incoming lot should be moisture-tested, tagged with its origin cluster, and grouped strictly within matched quality tiers." },
          { h: "Aligning Harvest Calendars", p: "Mapping regional harvest windows against rolling buyer demand improves availability predictability and supports fairer planning for producers." }
        ],
        zh: [
          { h: "分散小农产区的现实挑战", p: "印尼大量农产品来自地理位置分散的种植户与合作社。缺乏规范集货机制时，买家难以凑齐色泽、规格与水分一致的整柜货源。" },
          { h: "先检测分级，再合并集货", p: "真正的集货不是简单混装，而是在入点时对每个小批次完成水分检测、来源打标与等级归类。" },
          { h: "衔接产季日历与采购计划", p: "结合不同地区的采收周期规划滚动采购节奏，有助于提升供应连续性并降低旺季抢货压力。" }
        ]
      }
    },
    {
      id: "art-08",
      slug: "industrial-supplies-specs-leadtime",
      category: "industrial",
      authorId: "desk-procurement",
      date: "2026-11-20",
      readTime: 6,
      imageKey: "industrial",
      related: ["art-05", "art-10", "art-12"],
      title: {
        id: "Pengadaan Pasokan Industri: Kontrol Spesifikasi & Lead-Time",
        en: "Industrial Supplies Procurement: Specifications & Lead-Time Control",
        zh: "工业物资采购：技术参数管控与交期管理要点"
      },
      excerpt: {
        id: "Mengurangi risiko downtime operasional melalui RFQ teknis yang presisi, kualifikasi pemasok cadangan, dan pemantauan jadwal produksi.",
        en: "Minimizing operational downtime through precise technical datasheets, MOQ clarity, and qualified backup sourcing options.",
        zh: "通过精准技术规格书、清晰起订量约定与备选供应商机制，降低生产停工风险。"
      },
      takeaways: {
        id: ["Lampirkan dimensi, toleransi, dan material lengkap pada setiap RFQ teknik.", "Tentukan titik pengecekan sebelum barang dikirim dari fasilitas pemasok.", "Miliki alternatif pemasok kedua untuk item kritis berisiko lead-time panjang."],
        en: ["Attach exact dimensions, tolerances, and material grades to technical RFQs.", "Establish pre-dispatch inspection checkpoints prior to shipment.", "Qualify a secondary option for critical items with long lead times."],
        zh: ["在技术询价单中附带精确尺寸、公差及材质等级要求。", "在发货前设置关键质检确认节点。", "针对长交期核心物料提前储备备选供应商方案。"]
      },
      sections: {
        id: [
          { h: "Biaya Tersembunyi Akibat Salah Spesifikasi", p: "Dalam pengadaan barang industri dan kemasan B2B, perbedaan tipis pada ketebalan material, ukuran ulir, atau ketahanan suhu dapat menyebabkan barang tidak terpakai sama sekali saat tiba di lini produksi." },
          { h: "Struktur Technical Datasheet yang Jelas", p: "Biasakan mencantumkan standar referensi, gambar teknis atau contoh fisik, syarat kemasan palet, serta kriteria penerimaan barang sebelum menerbitkan pesanan pembelian (PO)." },
          { h: "Menjaga Kontinuitas dengan Dual Sourcing", p: "Ketergantungan pada satu sumber meningkatkan kerentanan saat terjadi gangguan mesin atau bahan baku. Memetakan pemasok cadangan memberikan ruang negosiasi dan ketenangan operasional." }
        ],
        en: [
          { h: "The High Cost of Minor Spec Errors", p: "In industrial consumables and B2B packaging, slight deviations in material thickness, fastener sizing, or thermal rating can halt production lines entirely." },
          { h: "Writing Clear Technical Requirements", p: "Reference recognized specifications, share physical samples or drawings, define palletization expectations, and agree on acceptance criteria prior to issuing purchase orders." },
          { h: "Protecting Continuity with Backup Options", p: "Relying solely on one source magnifies risk during equipment maintenance or raw-material shortages. Identifying backup candidates maintains continuity without rushing emergency buys." }
        ],
        zh: [
          { h: "微小参数偏差的高昂代价", p: "在工业耗材与包装采购中，厚度、螺纹尺寸或耐温等级的细微偏差都可能导致到货后无法上线使用。" },
          { h: "完善技术参数确认机制", p: "在下达采购订单前，应明确参考标准、图纸或实物样、托盘包装规范及到货验收条款。" },
          { h: "双源寻源提升抗风险能力", p: "过度依赖单一供应商在设备检修或原料紧缺时极易中断生产，建立合格备选清单是保障连续性的有效手段。" }
        ]
      }
    },
    {
      id: "art-09",
      slug: "trade-documentation-readiness",
      category: "compliance",
      authorId: "desk-supplychain",
      date: "2026-11-16",
      readTime: 7,
      imageKey: "hero",
      related: ["art-02", "art-04", "art-05"],
      title: {
        id: "Kesiapan Dokumentasi untuk Perdagangan Domestik & Lintas Batas",
        en: "Documentation Readiness for Domestic & Cross-Border Trade",
        zh: "国内与跨境贸易单证就绪清单：避免清关与交付延误"
      },
      excerpt: {
        id: "Ringkasan dokumen inti seperti faktur komersial, packing list, bill of lading, NIB, dan surat keterangan asal yang wajib rapi sejak awal.",
        en: "An overview of core trade records—commercial invoices, packing lists, B/L drafts, NIB identity, and origin documents—before booking freight.",
        zh: "梳理商业发票、装箱单、提单草稿、NIB 资质与原产地证等核心单证的提前核对逻辑。"
      },
      takeaways: {
        id: ["Cocokkan nama entitas, HS code, dan berat bersih/kotor di seluruh dokumen.", "Periksa draf Bill of Lading lebih awal untuk menghindari biaya koreksi.", "Pastikan aturan impor negara tujuan telah dikonfirmasi sebelum pengiriman."],
        en: ["Cross-check entity names, HS codes, and net/gross weights across every document.", "Review Bill of Lading drafts early to avoid costly amendment fees.", "Confirm destination import regulations before goods leave the facility."],
        zh: ["交叉核对所有单证中的企业名称、HS 编码及净重/毛重。", "提前审阅提单（B/L）草稿，避免高额改单费。", "在发货前提前确认目的国的具体进口监管要求。"]
      },
      sections: {
        id: [
          { h: "Mengapa Dokumen Sering Menjadi Penghambat", p: "Banyak keterlambatan di pelabuhan bukan disebabkan kerusakan barang fisik, melainkan kesalahan ketik kecil pada invoice, ketidaksesuaian jumlah karton pada packing list, atau belum siapnya izin dasar pengirim." },
          { h: "Konsistensi Data Lintas Dokumen", p: "Jadikan satu lembar ringkasan induk (master shipping sheet) sebagai referensi tunggal bagi faktur komersial, daftar muatan, draf pengapalan, serta surat keterangan asal agar tidak terjadi perbedaan angka." },
          { h: "Peran Identitas Legal Pengirim", p: "Memastikan legalitas usaha seperti NIB tercatat lengkap dan sesuai bidang usaha mempercepat koordinasi dengan pihak logistik maupun pembeli korporat." }
        ],
        en: [
          { h: "Why Paperwork Causes Most Port Delays", p: "Many shipping holdups stem not from damaged cargo, but from small discrepancies: mismatched weights, typos in consignee addresses, or incomplete export registrations." },
          { h: "Single Source of Truth Across Files", p: "Maintain one master shipment summary feeding the commercial invoice, packing list, Bill of Lading draft, and origin certificates so figures stay synchronized." },
          { h: "Verified Business Registration", p: "Ensuring baseline legal records such as NIB are up to date builds immediate trust with logistics coordinators and institutional buyers." }
        ],
        zh: [
          { h: "为何港口延误多由单证问题引发", p: "许多贸易延误并非源于货物受损，而是由于重量不符、收货人地址拼写错误或基础出口资质准备不足。" },
          { h: "建立单一数据核对表", p: "建议使用一份主发货汇总表统一校验商业发票、装箱单、提单草稿及原产地证，杜绝跨文件数据冲突。" },
          { h: "合法资质是协作信任起点", p: "确保 NIB 等基础商业登记信息准确完整，有助于显著提升物流承运方与企业级买家的沟通效率。" }
        ]
      }
    },
    {
      id: "art-10",
      slug: "long-term-buyer-supplier-partnerships",
      category: "strategy",
      authorId: "desk-procurement",
      date: "2026-11-12",
      readTime: 5,
      imageKey: "coffee",
      related: ["art-01", "art-03", "art-08"],
      title: {
        id: "Membangun Kemitraan Pembeli–Pemasok Jangka Panjang",
        en: "Building Long-Term Buyer–Supplier Partnerships Beyond Spot Buying",
        zh: "超越一次性交易：构建长期稳健的买家与供应商伙伴关系"
      },
      excerpt: {
        id: "Bagaimana transparansi umpan balik, kejelasan jadwal pembayaran, dan ekspektasi mutu yang realistis menciptakan nilai bersama.",
        en: "How structured feedback loops, predictable schedules, and honest expectations convert transactional orders into durable partnerships.",
        zh: "如何通过结构化反馈、可预期计划与务实期望，将单次订单转化为长期互信合作。"
      },
      takeaways: {
        id: ["Berikan umpan balik mutu secara spesifik setelah setiap pengiriman diterima.", "Bagikan proyeksi kebutuhan lebih awal agar pemasok dapat menyiapkan kapasitas.", "Hargai transparansi ketika terjadi kendala lapangan daripada menutupinya."],
        en: ["Share concrete post-delivery quality feedback after every shipment.", "Communicate rolling demand forecasts so suppliers can reserve capacity.", "Reward early honesty about constraints over last-minute surprises."],
        zh: ["在每批货验收后给出客观具体的质量反馈。", "提前沟通滚动需求预测，便于供应商统筹产能。", "鼓励尽早坦诚暴露风险，而非临近交期被动告知。"]
      },
      sections: {
        id: [
          { h: "Melampaui Negosiasi Harga Semata", p: "Memeras margin pemasok secara ekstrem dalam jangka pendek sering berujung pada penurunan kualitas atau hilangnya prioritas saat pasar sedang ketat. Kemitraan yang sehat menempatkan kejelasan dan keberlanjutan di atas segalanya." },
          { h: "Ritme Evaluasi Sederhana", p: "Catatan sederhana mengenai ketepatan jadwal, akurasi dokumen, dan hasil inspeksi mutu pada tiap transaksi menjadi bahan diskusi konstruktif tanpa menyalahkan pihak mana pun." },
          { h: "Keterbukaan Sebagai Fondasi Kepercayaan", p: "Ketika hambatan cuaca, logistik, atau produksi dikomunikasikan lebih awal, pembeli dan pemasok memiliki waktu untuk mencari solusi bersama." }
        ],
        en: [
          { h: "Moving Past Pure Price Squeezing", p: "Aggressively compressing margins on spot deals often erodes quality consistency and costs buyers priority during tight markets. Resilient partnerships value predictability alongside fair pricing." },
          { h: "Simple Performance Reviews", p: "Tracking on-time dispatch, document accuracy, and received quality on each order gives both sides objective facts for continuous improvement." },
          { h: "Early Transparency Builds Trust", p: "When weather shifts or production hiccups surface early, buyers and suppliers can adapt schedules together instead of scrambling after deadlines pass." }
        ],
        zh: [
          { h: "超越单一低价博弈", p: "过度压榨短期利润往往导致品质下滑，且在市场紧缺时失去优先供货权。稳健的合作关系在合理定价之外更看重可预期性。" },
          { h: "建立简洁的复盘机制", p: "对每笔订单的准时发货率、单证准确度与验收质量做客观记录，为双方持续改进提供事实依据。" },
          { h: "坦诚沟通建立长期信任", p: "当出现天气变化或排产瓶颈时，提前预警能让双方拥有充足时间协同调整方案。" }
        ]
      }
    },
    {
      id: "art-11",
      slug: "risk-mitigation-freight-commodities",
      category: "supply-chain",
      authorId: "desk-supplychain",
      date: "2026-11-08",
      readTime: 6,
      imageKey: "fisheries",
      related: ["art-06", "art-07", "art-04"],
      title: {
        id: "Mitigasi Risiko di Tengah Fluktuasi Ongkos Kirim & Harga Komoditas",
        en: "Risk Mitigation in Volatile Freight & Commodity Markets",
        zh: "运价与大宗商品波动环境下的供应链风险缓释策略"
      },
      excerpt: {
        id: "Pendekatan praktis menghadapi ketidakpastian pelayaran: buffer waktu, opsi rute pelabuhan, dan evaluasi kontrak fleksibel.",
        en: "Practical safeguards against schedule disruption: buffer lead times, port diversification, and transparent milestone tracking.",
        zh: "应对船期延误与价格波动的实务策略：交期缓冲、备选港口评估与里程碑透明追踪。"
      },
      takeaways: {
        id: ["Sisipkan buffer jadwal realistis untuk mengantisipasi perubahan rute kapal.", "Pantau beberapa opsi pelabuhan muat dan perusahaan pelayaran.", "Pisahkan perjanjian harga komoditas dari estimasi ongkos kirim yang berubah cepat."],
        en: ["Build realistic schedule buffers for vessel rollovers or weather delays.", "Evaluate alternative loading ports and carrier schedules early.", "Separate commodity price terms from rapidly fluctuating freight quotes."],
        zh: ["预留合理的交期缓冲以应对甩柜或天气延误。", "提前评估备选装运港与多船公司航线方案。", "将商品价格条款与波动频繁的海运费报价分开锁定。"]
      },
      sections: {
        id: [
          { h: "Ketidakpastian Bukan Lagi Pengecualian", p: "Cuaca ekstrem, kepadatan pelabuhan, dan penyesuaian tarif kontainer membuat jadwal rantai pasok perlu dirancang dengan margin keamanan yang rasional." },
          { h: "Diversifikasi Jalur & Pemasok", p: "Mengandalkan satu pelabuhan atau satu jadwal kapal saja meningkatkan risiko keterlambatan beruntun. Mengetahui rute alternatif sejak tahap perencanaan membantu keputusan cepat." },
          { h: "Visibilitas Milestone Pengiriman", p: "Pembagian informasi berkala—mulai dari kesiapan barang, proses pengemasan, pemuatan kontainer, hingga terbitnya draf dokumen—mengurangi ketidakpastian bagi tim operasional pembeli." }
        ],
        en: [
          { h: "Volatility as the New Baseline", p: "Weather disruptions, port congestion, and shifting container rates mean modern supply chains must incorporate rational buffers rather than relying on best-case assumptions." },
          { h: "Practical Route Optionality", p: "Mapping alternative loading ports and carrier departures early gives procurement teams realistic fallback plans when primary sailings shift." },
          { h: "Clear Milestone Visibility", p: "Sharing concise updates across production readiness, packing completion, loading, and draft document release reduces operational stress for every stakeholder." }
        ],
        zh: [
          { h: "波动已成为常态", p: "极端天气、港口拥堵与运价调整要求企业在制定采购计划时引入合理缓冲，而非仅依赖最理想情况。" },
          { h: "航线与港口备选弹性", p: "在筹备阶段即梳理替代装运港与船期选项，可在主航线变动时迅速切换应对。" },
          { h: "清晰的关键节点通报", p: "围绕备货就绪、包装完成、装柜及提单草稿等节点进行简洁同步，可显著降低买家运营不确定性。" }
        ]
      }
    },
    {
      id: "art-12",
      slug: "digitalizing-sourcing-structured-cms",
      category: "supply-chain",
      authorId: "desk-supplychain",
      date: "2026-11-04",
      readTime: 6,
      imageKey: "agriculture",
      related: ["art-05", "art-08", "art-01"],
      title: {
        id: "Digitalisasi Alur Sourcing: Dari Spreadsheet RFQ Menuju CMS Terstruktur",
        en: "Digitalizing Sourcing Workflows: From Spreadsheet RFQs to Structured CMS",
        zh: "寻源流程数字化：从分散表格迈向结构化 CMS 内容体系"
      },
      excerpt: {
        id: "Mengapa katalog terstruktur, formulir terstandar, dan arsitektur multi-bahasa membantu perusahaan pengadaan berkembang lebih skalabel.",
        en: "Why structured catalogs, standardized inquiry pipelines, and localized CMS foundations enable scalable international trade.",
        zh: "为什么结构化目录、标准化询盘通道与多语言 CMS 架构是国际贸易规模化增长的基础。"
      },
      takeaways: {
        id: ["Standarkan kolom data industri, spesifikasi, dan status pemasok.", "Gunakan formulir khusus terpisah untuk Buyer Inquiry dan Supplier Partnership.", "Bangun fondasi konten multi-bahasa yang siap SEO dan ramah perangkat mobile."],
        en: ["Standardize fields for industry tags, specs, and supplier readiness.", "Separate structured Buyer Inquiry and Supplier Partnership pathways.", "Invest in localized, SEO-ready architecture accessible across desktop and mobile."],
        zh: ["统一行业标签、规格说明与供应商状态的数据字段。", "清晰拆分买家采购咨询与供应商入驻两类结构化表单。", "搭建支持多语言、SEO 友好且适配移动端的数字化底座。"]
      },
      sections: {
        id: [
          { h: "Batas Pengelolaan Manual Lintas Email", p: "Saat jumlah permintaan meningkat, catatan di email dan pesan chat cepat menjadi terpencar. Informasi penting seperti grade produk, kapasitas, atau kontak penanggung jawab sulit dicari kembali." },
          { h: "Keunggulan Arsitektur Berbasis CMS", p: "Dengan memisahkan struktur data Artikel, Layanan, Industri, dan Penulis ke dalam koleksi CMS yang terlokalisasi (ID, EN, 中文), perusahaan dapat memperbarui informasi dan memperluas perpustakaan riset tanpa merombak desain situs." },
          { h: "Kesiapan Skala & Pengalaman Pengguna", p: "Formulir pengadaan yang presisi, navigasi intuitif, desain responsif, serta performa pemuatan cepat menjadi cerminan profesionalisme organisasi di mata pembeli internasional." }
        ],
        en: [
          { h: "The Limits of Ad-Hoc Email Threads", p: "As inquiries grow, scattered spreadsheets and chat logs make it hard to retrieve past specs, MOQ thresholds, or supplier documentation cleanly." },
          { h: "Why Structured CMS Collections Matter", p: "Separating Articles, Services, Industries, and Authors into localized CMS schemas lets procurement teams publish new research and update capabilities efficiently without rebuilding page layouts." },
          { h: "Digital Credibility for Global Buyers", p: "Fast load times, accessible navigation, clear buyer/supplier pathways, and honest capability reporting reinforce institutional trust from the very first visit." }
        ],
        zh: [
          { h: "邮件与零散表格的效率瓶颈", p: "随着询盘量增加，分散在聊天记录与电子表格中的规格参数、起订量及联系人信息难以快速检索和复用。" },
          { h: "结构化 CMS 架构的价值", p: "将文章、服务、行业与作者拆分为支持多语言的 CMS 集合后，团队无需重构页面即可持续扩展知识库并同步更新服务说明。" },
          { h: "数字化门面即专业信誉", p: "快速加载、清晰的多端适配、分流明确的表单以及诚实透明的能力披露，能在首次访问时即赢得国际买家的信赖。" }
        ]
      }
    }
  ]
};
