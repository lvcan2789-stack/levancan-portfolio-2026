/**
 * Portfolio Data & 3-Language Dictionary (VI / JP / EN)
 * Classic 80s Japanese Editorial - Detailed Job Scopes + YouTube/Drive Embeds
 */

const SHOWREEL_CONFIG = {
  driveViewUrl: "https://drive.google.com/file/d/1d8TRnfxJ_bAPexz7R-CbSjeSvSOIe5wh/view?usp=drive_link",
  drivePreviewUrl: "https://drive.google.com/file/d/1d8TRnfxJ_bAPexz7R-CbSjeSvSOIe5wh/preview"
};

const CITYPOP_PLAYLIST = [
  {
    id: "Eqr1OzsH5cQ",
    title: "Tokyo Vinyl - Track 01",
    code: "KF-801",
    kanji: "夜",
    vibe: {
      vi: "Ánh đèn cao tốc đêm Tokyo",
      jp: "深夜の首都高、流れる残光",
      en: "Midnight Tokyo highway lights"
    }
  },
  {
    id: "Tj2gpS9xqiY",
    title: "Tokyo Vinyl - Track 02",
    code: "KF-802",
    kanji: "風",
    vibe: {
      vi: "Gió biển Shonan cuối hạ",
      jp: "湘南の潮風、夏の余韻",
      en: "Late-summer Shonan sea breeze"
    }
  },
  {
    id: "9uSRhU6BNqA",
    title: "Tokyo Vinyl - Track 03",
    code: "KF-803",
    kanji: "音",
    vibe: {
      vi: "Cuộn băng cũ & tách cà phê khuya",
      jp: "カセットテープと深夜の珈琲",
      en: "Warm tape hiss & midnight coffee"
    }
  },
  {
    id: "DUmG1SlR8fs",
    title: "Tokyo Vinyl - Track 04",
    code: "KF-804",
    kanji: "星",
    vibe: {
      vi: "Nhịp tim synthpop thập niên 80",
      jp: "80年代の鼓動、きらめく電子音",
      en: "80s synth heartbeat in neon"
    }
  },
  {
    id: "3InXHzrIx3Q",
    title: "Tokyo Vinyl - Track 05",
    code: "KF-805",
    kanji: "静",
    vibe: {
      vi: "Khoảnh khắc lặng trước bình minh",
      jp: "夜明け前の静寂、素直な光",
      en: "Quiet honesty before dawn"
    }
  },
  {
    id: "r5PH4RjofGE",
    title: "Tokyo Vinyl - Track 06",
    code: "KF-806",
    kanji: "朝",
    vibe: {
      vi: "Tia nắng sớm mai trên phố Tokyo",
      jp: "朝露の街角、目覚めの光",
      en: "First golden light over Tokyo"
    }
  }
];

const I18N = {
  vi: {
    "nav.works": "Dự án",
    "nav.pipeline": "Quy trình",
    "nav.about": "Hồ sơ",
    "nav.contact": "Liên hệ",
    "nav.share": "Chia sẻ",
    "nav.copied": "Đã chép link!",
    "bgm.off": "TOKYO VINYL",
    "bgm.on": "SPINNING ♫",
    "card.comingSoon": "SỚM CẬP NHẬT",
    "hero.nameBadge": "Lê Văn Can",
    "hero.location": "ĐÀ NẴNG, VIỆT NAM",
    "hero.lead": "Làm chủ trọn vẹn dây chuyền hình ảnh từ Storyboard, 2D/3D đến VFX & AI. Giao tiếp trực tiếp bằng tiếng Nhật (N2) để giữ trọn tinh thần sáng tạo trong từng khung hình.",
    "hero.ctaWorks": "Khám phá 5 mảng dự án",
    "hero.ctaReel": "Xem Showreel 2026",
    "hero.metric1": "Lượt xem MV Animation",
    "hero.metric2": "Học & làm việc tại Tokyo",
    "hero.metric3": "2D • VFX • AI • 3D • Brand",
    "kinetic.eyebrow": "TỐC ĐỘ & ĐA NHIỆM",
    "kinetic.title": "Chuyển hóa ý tưởng thành chuyển động - không rào cản ngôn ngữ.",
    "kinetic.desc": "Kinh nghiệm dẫn dắt team sản xuất, giao tiếp trực tiếp khách hàng Nhật và làm chủ pipeline từ nét phác thảo đầu tiên đến hậu kỳ hoàn chỉnh.",
    "works.title": "Dự án theo từng mảng chuyên môn",
    "works.subtitle": "Sơ đồ Kamon bên dưới tổng hợp 5 mảng năng lực cốt lõi. Nhấn vào từng vòng tròn hoặc tab để lọc dự án và xem chi tiết job.",
    "kamon.centerSub": "TỔNG HỢP PIPELINE",
    "kamon.hint": "Nhấn vào từng object 3D để lọc dự án",
    "pipeline.title": "Quy trình 6 bước & Cầu nối Nhật – Việt",
    "pipeline.intro": "Không chỉ thực thi kỹ thuật, tôi trực tiếp tiếp nhận brief bằng tiếng Nhật, lên concept, vẽ storyboard và điều phối hậu kỳ để đảm bảo đúng tinh thần dự án.",
    "about.title": "Lê Văn Can",
    "about.bio": "Tốt nghiệp khóa Illustration tại Tokyo Designer Gakuin, có 4 năm học tập và làm việc tại Nhật Bản. Từng giữ vai trò Technical Leader tại B productions (06/2025 – 08/2026), hiện hoạt động với vai trò Freelance Creative Director, Animator, VFX & AI Video Producer.",
    "about.toolsTitle": "Hệ sinh thái công cụ",
    "about.toolsSub": "Cuộn phim lưu trữ hệ sinh thái phần mềm theo chuyên môn - rê chuột vào từng khung phim để xem mức độ thành thạo",
    "about.proficiency": "THÀNH THẠO",
    "about.driveBtn": "Mở Google Drive gốc ↗",
    "about.contactBtn": "Liên hệ hợp tác",
    "contact.title": "Sẵn sàng cho dự án tiếp theo?",
    "contact.desc": "Nhận booking cho 2D Animation, MV/TVC VFX, AI Commercial Video, Storyboard & cầu nối sản xuất với khách hàng Nhật Bản.",
    "modal.client": "Khách hàng / Dự án",
    "modal.role": "Vai trò",
    "modal.tools": "Công cụ",
    "modal.jobTitle": "Nội dung công việc (Job Scope)",
    "modal.workflowTitle": "Quy trình thực hiện (Production Workflow)",
    "modal.files": "Hạng mục bàn giao",
    "modal.openFolder": "Mở trên Google Drive ↗",
    "modal.share": "Sao chép link dự án",
    "modal.close": "Đóng",
    "intro.eyebrow": "TOKYO VINYL // CHỌN ĐĨA THAN MỞ ĐẦU",
    "intro.title": "Chọn một giai điệu để bước vào.",
    "intro.desc": "Chạm vào 1 trong 6 bìa đĩa than bên dưới - kim sẽ hạ xuống đĩa và mở màn portfolio.",
    "intro.emptyLabel": "Chọn một đĩa than",
    "intro.nowSelected": "ĐANG CHỌN ĐĨA",
    "intro.enterBtn": "Vào Portfolio ↗",
    "intro.skipBtn": "Bỏ qua (tắt nhạc) →"
  },
  jp: {
    "nav.works": "制作実績",
    "nav.pipeline": "制作フロー",
    "nav.about": "プロフィール",
    "nav.contact": "お問い合わせ",
    "nav.share": "共有",
    "nav.copied": "コピー完了!",
    "bgm.off": "TOKYO VINYL",
    "bgm.on": "再生中 ♫",
    "card.comingSoon": "近日公開",
    "hero.nameBadge": "レ・ヴァン・カン",
    "hero.location": "ダナン・ベトナム",
    "hero.lead": "絵コンテから2D/3D、VFX、AI映像までビジュアル制作の全工程を統括。日本語（N2）での直接対話により、作品の意図を細部まで忠実に形にします。",
    "hero.ctaWorks": "5つの制作領域を見る",
    "hero.ctaReel": "ショーリール 2026",
    "hero.metric1": "MVアニメーション再生数",
    "hero.metric2": "東京での留学・実務経験",
    "hero.metric3": "2D • VFX • AI • 3D • Brand",
    "kinetic.eyebrow": "スピード & マルチタスク",
    "kinetic.title": "言語の壁を越えて、アイデアを鮮やかなモーションへ。",
    "kinetic.desc": "制作チームのリード経験と日本語での直接コミュニケーションにより、企画・絵コンテから最終ポスプロまで一貫して推進します。",
    "works.title": "領域別ポートフォリオ",
    "works.subtitle": "家紋風のベン図で5つの専門領域を俯瞰できます。各円やタブをクリックすると、該当案件と詳細な業務内容をご確認いただけます。",
    "kamon.centerSub": "一貫制作パイプライン",
    "kamon.hint": "各3Dオブジェクトをクリックして案件を絞り込み",
    "pipeline.title": "6ステップ制作フロー & 日越ブリッジ",
    "pipeline.intro": "技術的な制作だけでなく、日本語でのヒアリング・コンセプト立案・絵コンテ作成・ポスプロ統括までワンストップで対応します。",
    "about.title": "レ・ヴァン・カン",
    "about.bio": "東京デザイナー学院イラストレーション科卒業。日本での4年間の留学・実務経験を経て、B productions（2025年6月〜2026年8月）にてテクニカルリーダーを務めた後、現在はフリーランスのクリエイティブディレクター・アニメーター・VFX/AI映像プロデューサーとして活動しています。",
    "about.toolsTitle": "ツール・エコシステム",
    "about.toolsSub": "専門領域別の使用ツールを35mmフィルムロールでアーカイブ。各コマにカーソルを合わせると習熟度が表示されます",
    "about.proficiency": "習熟度",
    "about.driveBtn": "Google Driveを開く ↗",
    "about.contactBtn": "お仕事のご相談",
    "contact.title": "次のプロジェクトをご一緒しませんか？",
    "contact.desc": "2Dアニメーション、MV/CMのVFX、AI映像制作、絵コンテ、日本クライアント向け制作ブリッジのご依頼を承っています。",
    "modal.client": "クライアント / 案件",
    "modal.role": "担当領域",
    "modal.tools": "使用ツール",
    "modal.jobTitle": "業務内容 (ジョブ詳細)",
    "modal.workflowTitle": "制作プロセス (ワークフロー)",
    "modal.files": "収録コンテンツ",
    "modal.openFolder": "Google Driveで開く ↗",
    "modal.share": "案件リンクをコピー",
    "modal.close": "閉じる",
    "intro.eyebrow": "TOKYO VINYL // アナログ盤セレクト",
    "intro.title": "一枚のレコードを選んで、世界へ。",
    "intro.desc": "6枚のジャケットから1枚を選ぶと針が落ち、音楽とともに本編へ進みます。",
    "intro.emptyLabel": "レコードを選択",
    "intro.nowSelected": "選択中のレコード",
    "intro.enterBtn": "ポートフォリオへ進む ↗",
    "intro.skipBtn": "音なしでスキップ →"
  },
  en: {
    "nav.works": "Works",
    "nav.pipeline": "Pipeline",
    "nav.about": "Profile",
    "nav.contact": "Contact",
    "nav.share": "Share",
    "nav.copied": "Link copied!",
    "bgm.off": "TOKYO VINYL",
    "bgm.on": "SPINNING ♫",
    "card.comingSoon": "COMING SOON",
    "hero.nameBadge": "Le Van Can",
    "hero.location": "DA NANG, VIET NAM",
    "hero.lead": "Owning the full visual pipeline-from Storyboarding and 2D/3D to VFX & AI. Communicating directly in Japanese (N2) to preserve creative intent in every frame.",
    "hero.ctaWorks": "Explore 5 Tracks",
    "hero.ctaReel": "Watch Showreel 2026",
    "hero.metric1": "MV Animation Views",
    "hero.metric2": "Study & Work in Tokyo",
    "hero.metric3": "2D • VFX • AI • 3D • Brand",
    "kinetic.eyebrow": "AGILE & FULL-PIPELINE",
    "kinetic.title": "Turning concepts into motion - without language barriers.",
    "kinetic.desc": "Experienced production team leader fluent in Japanese client communication, owning the pipeline from initial rough sketches to final post-production.",
    "works.title": "Projects by Discipline",
    "works.subtitle": "The Kamon-inspired Venn diagram below maps 5 core disciplines. Click any ring or tab to filter projects and inspect full job scopes.",
    "kamon.centerSub": "FULL-PIPELINE",
    "kamon.hint": "Click any 3D object to filter works",
    "pipeline.title": "6-Step Workflow & Japan–Vietnam Bridge",
    "pipeline.intro": "Beyond technical execution, I handle direct Japanese client briefings, concept development, storyboarding, and post-production direction.",
    "about.title": "Le Van Can",
    "about.bio": "Illustration graduate from Tokyo Designer Gakuin with 4 years of study and work in Japan. Previously Technical Leader at B productions (06/2025 – 08/2026), currently working as a Freelance Creative Director, Animator, VFX & AI Video Producer.",
    "about.toolsTitle": "Tool Ecosystem",
    "about.toolsSub": "35mm film archive of tools organized by discipline - hover any frame to inspect proficiency level",
    "about.proficiency": "PROFICIENCY",
    "about.driveBtn": "Open Original Drive ↗",
    "about.contactBtn": "Get in Touch",
    "contact.title": "Ready for your next visual project?",
    "contact.desc": "Available for 2D Animation, MV/Commercial VFX, AI Video Production, Storyboarding, and Japanese–Vietnamese creative direction.",
    "modal.client": "Client / Project",
    "modal.role": "Role",
    "modal.tools": "Tools",
    "modal.jobTitle": "Job Scope & Deliverables",
    "modal.workflowTitle": "Production Workflow",
    "modal.files": "Deliverables",
    "modal.openFolder": "Open Drive Folder ↗",
    "modal.share": "Copy Project Link",
    "modal.close": "Close",
    "intro.eyebrow": "TOKYO VINYL // VINYL SELECTOR",
    "intro.title": "Pick a vinyl sleeve to enter.",
    "intro.desc": "Choose any of the 6 City Pop records below to drop the needle and enter.",
    "intro.emptyLabel": "Pick a Vinyl",
    "intro.nowSelected": "SELECTED VINYL",
    "intro.enterBtn": "Enter Portfolio ↗",
    "intro.skipBtn": "Skip (Muted) →"
  }
};

const TRACKS = [
  {
    id: "all",
    code: "ALL_TRACKS",
    label: { vi: "Tất cả", jp: "すべて", en: "All Works" },
    desc: {
      vi: "Toàn bộ 17 dự án tiêu biểu được phân loại từ Google Drive & Portfolio 2026.",
      jp: "Google DriveおよびPortfolio 2026から厳選した全17プロジェクト。",
      en: "All 17 featured projects curated from Google Drive & Portfolio 2026."
    },
    tools: ["After Effects", "Blender", "Unity", "Higgsfield AI", "Figma"]
  },
  {
    id: "animation",
    code: "01 // 2D_ANIMATION",
    label: { vi: "2D Animation & MV", jp: "2Dアニメ・MV", en: "2D Animation & MV" },
    shortLabel: { vi: "2D Animation", jp: "2Dアニメ", en: "2D Animation" },
    desc: {
      vi: "MV âm nhạc triệu view, clean-up animation, phim ngắn & series nhân vật cá tính.",
      jp: "数百万回再生のMVアニメーション、クリンナップ、短編キャラアニメ作品。",
      en: "Multi-million-view Music Videos, clean-up animation, and character-driven shorts."
    },
    tools: ["After Effects", "Live2D", "Photoshop", "Premiere Pro"]
  },
  {
    id: "vfx",
    code: "02 // VFX_MOTION",
    label: { vi: "VFX & Commercial", jp: "VFX・商業映像", en: "VFX & Commercial" },
    shortLabel: { vi: "VFX & Motion", jp: "VFX・映像", en: "VFX & Motion" },
    desc: {
      vi: "Kỹ xảo cháy nổ, 3D text tiếng Nhật (Pachinko), Kamen Rider VFX & video quảng cáo BĐS / Fintech.",
      jp: "爆発VFX、パチンコ向け3D日本語テキスト演出、特撮VFX、不動産・Fintech広告映像。",
      en: "Explosion VFX, 3D Japanese kinetic typography (Pachinko), Tokusatsu VFX & commercial spots."
    },
    tools: ["After Effects (Expert)", "Premiere Pro", "Blender"]
  },
  {
    id: "ai",
    code: "03 // AI_VIDEO_LAB",
    label: { vi: "AI Video Lab", jp: "AI映像ラボ", en: "AI Video Lab" },
    shortLabel: { vi: "AI Video Lab", jp: "AI映像", en: "AI Video Lab" },
    desc: {
      vi: "Sản xuất TVC, trailer & timelapse thế hệ mới kết hợp AI (Higgsfield) và hậu kỳ chuyên nghiệp.",
      jp: "Higgsfield等の生成AIと実務ポスプロを融合させた次世代CM・トレーラー制作。",
      en: "Next-gen commercial spots, trailers & timelapses combining AI generation with pro post-production."
    },
    tools: ["Higgsfield AI", "After Effects", "Premiere Pro"]
  },
  {
    id: "3d",
    code: "04 // 3D_UNITY",
    label: { vi: "3D & Environment", jp: "3D・空間制作", en: "3D & Environment" },
    shortLabel: { vi: "3D & Unity", jp: "3D空間", en: "3D & Unity" },
    desc: {
      vi: "Dựng cảnh real-time Unity, thiết kế robot/mech, nội thất xe hơi & mô hình trang sức 3D.",
      jp: "Unityリアルタイム空間構築、メカ・ロボットデザイン、車内ビジュアライゼーション、3Dジュエリー。",
      en: "Real-time Unity environments, mech design, automotive interior visualization & 3D jewelry."
    },
    tools: ["Blender", "ZBrush", "Substance 3D Painter", "Unity"]
  },
  {
    id: "storyboard",
    code: "05 // STORYBOARD_BRAND",
    label: { vi: "Storyboard & Brand", jp: "絵コンテ・ブランド", en: "Storyboard & Brand" },
    shortLabel: { vi: "Storyboard & Brand", jp: "絵コンテ", en: "Storyboard & Brand" },
    desc: {
      vi: "Tiền kỳ Storyboard cho MV/YouTube Kids và thiết kế nhận diện thương hiệu chuẩn Nhật.",
      jp: "MV・YouTube向け絵コンテ制作および日本ブランド向けアイデンティティデザイン。",
      en: "Pre-production storyboards for commercials/YouTube series and brand identity systems."
    },
    tools: ["Photoshop", "Illustrator", "Figma"]
  }
];

const PROJECTS = [
  {
    id: "anhtu-ho-chi-minh",
    track: "animation",
    year: "2025",
    client: "Ca sĩ Anh Tú - Official MV",
    badge: "2D CLEAN-UP MV",
    accent: "vermilion",
    thumbnail: "assets/anhtu-hcm-thumb.jpg",
    title: {
      vi: "Hồ Chí Minh (Anh Tú) - 2D Animation MV",
      jp: "ホーチミン (Anh Tú) - 2DアニメMV",
      en: "Ho Chi Minh (Anh Tu) - 2D Animation MV"
    },
    summary: {
      vi: "Thực hiện các phân đoạn 2D Animation Clean-up (S8.2–8.4, S10, S17) cho MV ca nhạc lịch sử của ca sĩ Anh Tú.",
      jp: "歌手Anh Túの歴史テーマMVにおける2Dアニメーション・クリンナップ（S8.2〜8.4、S10、S17）を担当。",
      en: "2D Animation clean-up sequences (S8.2–8.4, S10, S17) for singer Anh Tu's historical tribute Music Video."
    },
    jobDesc: {
      vi: "Tiếp nhận bản phác thảo keyframe từ đội ngũ đạo diễn, thực hiện đi nét sạch (clean-up) và giữ chuẩn tạo hình nhân vật lịch sử cùng các phân cảnh quần chúng qua 3 cụm cảnh lớn (S8.2–8.4, S10, S17).",
      jp: "演出チームからの原画を受け取り、歴史的人物や群衆シーンを含む主要3シークエンス（S8.2〜8.4、S10、S17）のクリンナップ作画を担当。緻密な線画と表情の一貫性を保ちながら納品しました。",
      en: "Executed frame-by-frame clean-up from rough keyframes across 3 major sequences (S8.2–8.4, S10, S17), preserving historical character likeness and crowd motion consistency."
    },
    role: { vi: "2D Animator / Clean-up Artist", jp: "2Dアニメーター / クリンナップ", en: "2D Animator / Clean-up Artist" },
    tools: ["2D Animation", "Clean-up", "After Effects"],
    driveVideos: [
      { label: "S8.2–8.4 Clean", id: "1VkC3Fcg3oyYjp_p10YE-19E41KRsICVk" },
      { label: "S10 Clean", id: "1xAT2-4Q9h3psChqaKnnNY7A4tLniwhiU" },
      { label: "S17 Clean", id: "1X1yagbZb1SkvDQsBGdsGZOOcTI_BSr2O" }
    ],
    driveUrl: "https://drive.google.com/drive/folders/10XmadEEbhGnr6fq2zceoiVOACqeLpPe1",
    files: ["S8.2-8.4-Clean.mov", "s10-Clean.mov", "s17-Clean.mov"]
  },
  {
    id: "captain-boy",
    track: "animation",
    year: "2025",
    client: "Captain Boy - Official MV",
    badge: "3.65M VIEWS",
    accent: "vermilion",
    youtubeId: "SivLRE0ez2w",
    title: {
      vi: "Ai Lớn Cũng Phải (2D Animation MV)",
      jp: "Ai Lớn Cũng Phải (2DアニメMV)",
      en: "Ai Lớn Cũng Phải (2D Animation MV)"
    },
    summary: {
      vi: "Thực hiện các phân đoạn 2D Animation Clean-up (S15, S18, S48, S49, S59, S60) cho MV đạt 3.65M+ lượt xem.",
      jp: "YouTubeで365万回以上再生された公式MVの2Dアニメーション・クリンナップ（S15〜S60）を担当。",
      en: "2D Animation clean-up sequences (S15–S60) for the 3.65M-view Official Music Video."
    },
    jobDesc: {
      vi: "Nhận keyframe thô từ team đạo diễn, thực hiện đi nét sạch (clean-up), giữ đúng tỷ lệ nhân vật xuyên suốt 6 phân đoạn cao trào (S15, S18, S48, S49, S59, S60), xuất file .mov alpha chất lượng cao bàn giao kịp tiến độ phát hành MV.",
      jp: "監督チームからの原画を受け取り、主要6カット（S15, S18, S48, S49, S59, S60）のクリンナップ作画を担当。キャラクターの頭身・表情の一貫性を保ちつつ、アルファ付きMOV形式で納品しました。",
      en: "Received rough keyframes from the directing team and executed frame-by-frame clean-up across 6 pivotal scenes (S15, S18, S48, S49, S59, S60), maintaining character model consistency and delivering alpha-channel .mov assets on tight release schedule."
    },
    role: { vi: "2D Animator / Clean-up Artist", jp: "2Dアニメーター / クリンナップ", en: "2D Animator / Clean-up Artist" },
    tools: ["2D Animation", "After Effects", "Photoshop"],
    driveUrl: "https://drive.google.com/drive/folders/1omkxJBNTDqNDoAqmLDYtKn-3pVc9N7Rr",
    files: ["S15 - CLEAN.mov", "S18-CLEAN.mov", "S48-CLEAN.mov", "S49-CLEAN.mov", "S59-CLEAN.mov", "S60-CLEAN.mov"]
  },
  {
    id: "cyber-crush",
    track: "animation",
    year: "2022",
    client: "Lục Huy (Uni5) - Official MV",
    badge: "332K VIEWS",
    accent: "teal",
    youtubeId: "af8KWKJCjsg",
    gallery: [
      { label: "Title Artwork", src: "assets/cyber-3.jpg" },
      { label: "Axe Warrior", src: "assets/cyber-1.jpg" },
      { label: "Sword Hero", src: "assets/cyber-2.jpg" }
    ],
    title: {
      vi: "Cyber Crush (Illustration & Animation)",
      jp: "Cyber Crush (イラスト・アニメMV)",
      en: "Cyber Crush (Illustration & Animation)"
    },
    summary: {
      vi: "Minh họa concept art cyberpunk và thực hiện animation cho MV chính thức của Lục Huy (Uni5).",
      jp: "Lục Huy (Uni5) 公式MV向けのサイバーパンク・コンセプトアートおよびアニメーション制作。",
      en: "Cyberpunk concept art, editorial illustration, and animation for Luc Huy Uni5's Official Music Video."
    },
    jobDesc: {
      vi: "Thiết kế tạo hình nhân vật & bối cảnh tương lai mang âm hưởng anime thập niên 80–90, tách lớp minh họa chi tiết và diễn hoạt chuyển động đồng bộ theo nhịp beat nhạc điện tử của MV.",
      jp: "80〜90年代アニメの質感を取り入れたサイバーパンク世界のキャラクター・背景イラストを描き起こし、レイヤー分けからMVのビートに合わせた2Dアニメーション演出まで担当しました。",
      en: "Illustrated futuristic characters and neon-soaked backgrounds inspired by 80s–90s anime, prepared multi-layered PSDs, and animated key sequences synced to the MV's electronic beat."
    },
    role: { vi: "Illustrator & 2D Animator", jp: "イラストレーター・アニメーター", en: "Illustrator & 2D Animator" },
    tools: ["Photoshop", "After Effects", "Illustration"],
    driveUrl: "https://drive.google.com/drive/folders/1MO9fqGVeGb4hJlRllycTpyy4xUfBWmXT",
    files: ["LeVanCan_Portfolio_2026.pdf (Page 7)"]
  },
  {
    id: "wabi-sabi",
    track: "animation",
    year: "2025",
    client: "Wabi & Sabi Series",
    badge: "5 SHORTS",
    accent: "gold",
    thumbnail: "assets/wabi-sabi-thumb.jpg",
    title: {
      vi: "Wabi & Sabi - Animated Shorts",
      jp: "Wabi & Sabi - ショートアニメ",
      en: "Wabi & Sabi - Animated Shorts"
    },
    summary: {
      vi: "Chuỗi 5 video animation ngắn phong cách đời thường hài hước, nhịp dựng nhanh chuẩn social media.",
      jp: "日常のユーモアを描いたSNS向けショートアニメーション5本シリーズ。",
      en: "Series of 5 bite-sized slice-of-life animated shorts tailored for social media pacing."
    },
    jobDesc: {
      vi: "Sản xuất trọn gói 5 tập phim ngắn dọc (Reels/TikTok/Shorts) về đời sống công sở và ẩm thực thường nhật, kết hợp diễn hoạt nhân vật, phụ đề động và hiệu ứng âm thanh bắt tai.",
      jp: "日常の食やオフィスライフをテーマにした縦型ショートアニメ5本を一貫制作。キャラクターの動き・リズム感のある字幕・効果音までトータルで仕上げました。",
      en: "End-to-end production of 5 vertical animated shorts capturing relatable everyday humor, combining character motion, snappy kinetic subtitles, and sound design."
    },
    role: { vi: "Animator & Editor", jp: "アニメーター・編集", en: "Animator & Editor" },
    tools: ["After Effects", "Premiere Pro", "AI Dance"],
    driveVideos: [
      { label: "Ep 01: Hamburger", id: "1xlMCLlWkFW8lMTJD-LVr6fyNstOF4G4P", aspect: "9:16" },
      { label: "Ep 02: AI Dance", id: "1gRGtQH5wYD5y8j3XYWP-S8S_7YojAAJN", aspect: "9:16" },
      { label: "Ep 03: Not Doing Anything", id: "1WPc2sLXGiiUBy-MtttsfRYhlrorD6hbz", aspect: "9:16" },
      { label: "Ep 04: Preparing Dinner", id: "1ppq03qIj0kCKCZxBuqeLZWldFoK7NVsg", aspect: "9:16" },
      { label: "Ep 05: Skips Work", id: "1u2GN9WAkRaOEp4FhdQpdnFWdU23BmkB2", aspect: "9:16" }
    ],
    driveUrl: "https://drive.google.com/drive/folders/1SPGi8x87RU6UghfX8HB3RmEGa3-6KdyE",
    files: [
      "i made my favorite hamburger and waited....mp4",
      "I tried dancing AI dance.mp4",
      "I'm really not doing anything today.mp4",
      "Preparing dinner....mp4",
      "You might be a genius who skips work.mp4"
    ]
  },
  {
    id: "hoasigiaumat",
    track: "animation",
    year: "2025",
    client: "Họa Sĩ Giấu Mặt",
    badge: "SERIES",
    accent: "vermilion",
    thumbnail: "assets/hoasigiaumat-thumb.jpg?v=20261230ready",
    title: {
      vi: "Họa Sĩ Giấu Mặt - Narrative Animation",
      jp: "Họa Sĩ Giấu Mặt - ストーリーアニメ",
      en: "Hoa Si Giau Mat - Narrative Animation"
    },
    summary: {
      vi: "Các tập animation kể chuyện (MUASIGIAUMAT 1 & 2) được vẽ frame-by-frame hoàn toàn trên Toon Boom Harmony với nét diễn giàu cảm xúc.",
      jp: "Toon Boom Harmonyによるフルフレームバイフレーム（手描き）作画で仕上げたストーリーアニメ作品群（MUASIGIAUMAT 1・2）。",
      en: "Narrative character animation episodes (MUASIGIAUMAT 1 & 2) hand-drawn frame-by-frame in Toon Boom Harmony."
    },
    jobDesc: {
      vi: "Vẽ diễn hoạt frame-by-frame thủ công bằng Toon Boom Harmony (keyframe, in-between, clean-up và biểu cảm nhân vật), kết hợp dựng cảnh và hậu kỳ ánh sáng kể chuyện cho kênh nội dung sáng tạo.",
      jp: "Toon Boom Harmonyを用いた手描きのフレームバイフレーム作画（原画・動画・クリンナップ・表情演技）を一貫して担当し、背景コンポジットとライティング演出で長尺ストーリー動画として完成させました。",
      en: "Hand-drawn frame-by-frame 2D animation in Toon Boom Harmony (keyframes, in-betweens, clean-up, and character acting), paired with scene compositing and atmospheric lighting."
    },
    role: { vi: "2D Animator & Compositor", jp: "2Dアニメーター・コンポジター", en: "2D Animator & Compositor" },
    tools: ["Toon Boom Harmony", "After Effects", "Premiere Pro"],
    driveVideos: [
      { label: "MUASIGIAUMAT 1", id: "16vI38N2zBrPmtgU4Mi6vWm20xKD6pF9k" },
      { label: "MUASIGIAUMAT 2", id: "1vXQnCkilkJiFwud6EEUBbZj1n91J5VDn" }
    ],
    driveUrl: "https://drive.google.com/drive/folders/1-9ZtYS3JW5nalzNXWt4itlYVeS-nqIVw",
    files: ["MUASIGIAUMAT 1.mp4", "MUASIGIAUMAT 2.mp4"]
  },
  {
    id: "tokusatsu-japanese-vfx",
    track: "vfx",
    year: "2025",
    client: "Tokusatsu & Japan VFX",
    badge: "VFX REEL",
    accent: "teal",
    thumbnail: "assets/ryuki-thumb.jpg",
    title: {
      vi: "Japanese VFX Collection",
      jp: "和風VFXコレクション (特撮・映像合成)",
      en: "Japanese VFX Collection"
    },
    summary: {
      vi: "Kỹ xảo biến hình Tokusatsu (Kamen Rider Ryuki), hiệu ứng năng lượng và cảnh quan VFX Nhật Bản (孫悟空天宮大乱, 神奈川の海).",
      jp: "特撮変身エフェクト（仮面ライダー龍騎）をはじめ、エネルギー光線・アクション合成・和風VFX（孫悟空天宮大乱・神奈川の海）を統合したリール。",
      en: "Tokusatsu transformation VFX (Kamen Rider Ryuki), energy compositing, and Japanese VFX sequences (孫悟空天宮大乱, 神奈川の海)."
    },
    jobDesc: {
      vi: "Tracking chuyển động camera, rotoscope chủ thể, tạo hiệu ứng vòng sáng năng lượng/gương vỡ đặc trưng của dòng phim Tokusatsu, ghép particle và cân màu điện ảnh.",
      jp: "実写素材へのカメラトラッキング、ロトスコープ、特撮特有のミラー・エネルギー光輪エフェクト生成、パーティクル合成、およびシネマティックなカラーグレーディングを実施しました。",
      en: "Camera motion tracking, subject rotoscoping, custom mirror/energy ring VFX generation, particle compositing, and cinematic color grading."
    },
    role: { vi: "Lead VFX & Compositor", jp: "リードVFX・コンポジター", en: "Lead VFX & Compositor" },
    tools: ["After Effects", "Compositing", "Color Grading"],
    driveVideos: [
      { label: "Kamen Rider Ryuki", id: "1doywh_J_m6PaH0uVGKe10a5g63_HQneT", aspect: "9:16" },
      { label: "孫悟空天宮大乱", id: "1k-ltwOL5kYtVs4GYlw_rX1fz754Sbnb3", aspect: "1:1" },
      { label: "神奈川の海", id: "1wsMaaUlKJy8_TAy57728x8g6DEA1xYAD" }
    ],
    driveUrl: "https://drive.google.com/drive/folders/10v_A-6-BgyHXJktfnqycuKTNan_QJG-t",
    files: ["kamen rider ryuki.mp4", "孫悟空天宮大乱.mp4", "神奈川の海.mp4"]
  },
  {
    id: "bitget-motion",
    track: "vfx",
    year: "2025",
    client: "Bitget Wallet",
    badge: "FINTECH / WEB3",
    accent: "gold",
    thumbnail: "assets/bitget-thumb.jpg?v=20261230bitget",
    title: {
      vi: "Bitget Wallet - Product Motion Videos",
      jp: "Bitget Wallet - プロダクトモーション",
      en: "Bitget Wallet - Product Motion Videos"
    },
    summary: {
      vi: "Chuỗi video quảng bá tính năng thẻ Bitget Wallet Card và Solana Chain Limit Order với đồ họa UI sắc nét.",
      jp: "Bitget Wallet CardおよびSolana Chain Limit OrderのUIアニメーション・プロモーション映像。",
      en: "Sleek UI motion graphics and product launch videos for Bitget Wallet Card & Solana Limit Order."
    },
    jobDesc: {
      vi: "Chuyển hóa giao diện app từ Figma thành các màn hình UI motion 3D mượt mà, giải thích trực quan tính năng thanh toán thẻ & đặt lệnh Limit Order trên mạng Solana trong dưới 45 giây.",
      jp: "FigmaのアプリUIを3Dモーション化し、カード決済やSolanaチェーンの指値注文機能を45秒以内で直感的に伝えるプロモーション動画を制作しました。",
      en: "Transformed Figma app screens into sleek 3D UI motion sequences explaining card payments and Solana Limit Orders in crisp <45s launch spots."
    },
    role: { vi: "Motion Designer & Storyboarder", jp: "モーションデザイナー・絵コンテ", en: "Motion Designer & Storyboarder" },
    tools: ["After Effects", "Figma", "Illustrator"],
    driveVideos: [
      { label: "Bitget Wallet Card", id: "1ZGbxF948eUt04Pf3aksZHRnUn1nn8v1O", aspect: "9:16" },
      { label: "Solana Limit Order", id: "1dVNOd-dpfyz8wDreOuKTIOznqFnYCRg5", aspect: "9:16" },
      { label: "Demo Final", id: "1XVe2VLLmMwExNaE0cz_AyimNfUfsO28t", aspect: "9:16" }
    ],
    driveUrl: "https://drive.google.com/drive/folders/1vzlFoFQyEgxenFJMw7ttEb_zKBi8Pjl3",
    files: ["Bitget Wallet Card - Upgrade Your Life.mp4", "Solana Chain Limit Order Video.mp4", "demo_final_0107.mp4"]
  },
  {
    id: "accepted-korea",
    track: "vfx",
    year: "2025",
    client: "Korean Client",
    badge: "KOREA • MOTION",
    accent: "teal",
    thumbnail: "assets/accepted-thumb.jpg",
    title: {
      vi: "Accepted (Motion Graphic)",
      jp: "Accepted (モーショングラフィックス)",
      en: "Accepted (Motion Graphic)"
    },
    summary: {
      vi: "Dự án Motion Graphic hiện đại thực hiện cho khách hàng Hàn Quốc với nhịp dựng sắc nét và đồ họa động tinh tế.",
      jp: "韓国クライアント向けに制作した、洗練されたモーショングラフィックス映像案件。",
      en: "Sleek modern motion graphics project produced for a Korean client with crisp kinetic pacing."
    },
    jobDesc: {
      vi: "Thiết kế keyframe đồ họa, diễn hoạt typography & UI motion trên After Effects, đồng bộ nhịp chuyển động theo âm thanh và xuất bản master chất lượng cao bàn giao khách hàng Hàn Quốc.",
      jp: "After Effectsを用いたキーフレーム設計、タイポグラフィおよびUIモーショングラフィックス制作、音響同期から最終マスター納品まで担当しました。",
      en: "Designed graphic keyframes, animated kinetic typography and UI motion in After Effects, synced to sound design, and delivered final master assets for the Korean client."
    },
    role: { vi: "Motion Graphic Designer", jp: "モーショングラフィックスデザイナー", en: "Motion Graphic Designer" },
    tools: ["After Effects", "Illustrator", "Premiere Pro"],
    driveVideoId: "1CQn_ZFcJi5REl0HpwxRWp7miLGYkL-Ii",
    driveUrl: "https://drive.google.com/drive/folders/1hEsrTBlyD3cLf3boDU0t2rBxxetwCeIY",
    files: ["Accepted - Motion Graphic (KO).mp4"]
  },
  {
    id: "bds-ton-that-son",
    track: "vfx",
    year: "2025",
    client: "Real Estate Promo",
    badge: "COMMERCIAL",
    accent: "vermilion",
    thumbnail: "assets/bds-thumb.jpg",
    title: {
      vi: "BĐS Lô đất Tôn Thất Sơn - Motion & Edit",
      jp: "不動産プロモーション映像 (Tôn Thất Sơn)",
      en: "Ton That Son Real Estate - Promo Edit"
    },
    summary: {
      vi: "Video giới thiệu bất động sản kết hợp tracking 3D, bản đồ vị trí và dựng nhịp hiện đại.",
      jp: "3Dトラッキングとマップ演出を取り入れた不動産プロモーション映像。",
      en: "Commercial real estate showcase featuring 3D map callouts, motion tracking, and crisp pacing."
    },
    jobDesc: {
      vi: "Dựng footage flycam, gắn callout ranh giới lô đất theo chuyển động thực tế bằng 3D Camera Tracker, thiết kế infographic tiện ích xung quanh và xuất bản master.",
      jp: "ドローン空撮映像の編集に加え、3Dカメラトラッカーを用いた敷地境界線のピン留め表示、周辺施設のインフォグラフィック演出を担当しました。",
      en: "Edited aerial drone footage, anchored parcel boundaries with 3D Camera Tracking, and designed clean surrounding-amenity infographics."
    },
    role: { vi: "Video Editor & Motion", jp: "映像編集・モーション", en: "Video Editor & Motion" },
    tools: ["Premiere Pro", "After Effects"],
    driveVideos: [
      { label: "Final Cut", id: "1KPYKyb44Kg2JABBLRkpGoPQY2vr24uDw", aspect: "9:16" },
      { label: "Original Cut", id: "1HJgVHI4Ft84Rk3pL8qVtsdbu4ggFPn--", aspect: "9:16" }
    ],
    driveUrl: "https://drive.google.com/drive/folders/1Wm-Eb6ngk0dEWU_JKOw6S4IGwbj8HJKJ",
    files: ["Lô đất Tôn Thất Sơn final.mp4", "Lô đất Tôn Thất Sơn.mp4"]
  },
  {
    id: "mech-bay-3d",
    track: "3d",
    year: "2024",
    client: "Personal 3D Environment",
    badge: "BLENDER + UNITY",
    accent: "vermilion",
    thumbnail: "assets/mech-thumb.jpg",
    gallery: [
      { label: "Hangar Overview", src: "assets/mech-1.jpg?v=20261230mech2" },
      { label: "Mech Assembly", src: "assets/mech-2.jpg?v=20261230mech2" },
      { label: "Corridor Shot", src: "assets/mech-3.jpg?v=20261230mech2" },
      { label: "Front Elevation", src: "assets/mech-4.jpg?v=20261230mech2" }
    ],
    title: {
      vi: "Mech Maintenance Bay (3D Environment)",
      jp: "メカ整備ベイ (3D環境・ロボット)",
      en: "Mech Maintenance Bay (3D Environment)"
    },
    summary: {
      vi: "Thiết kế robot và xưởng bảo trì cơ khí chi tiết cao bằng Blender, ZBrush, Substance 3D Painter và dựng sáng trong Unity.",
      jp: "Blender・ZBrush・Substance 3D Painterで造形し、Unityでライティング構築したロボット＆整備工場空間。",
      en: "Hard-surface robot & industrial hangar environment sculpted, textured, and lit in real-time Unity."
    },
    jobDesc: {
      vi: "Thực hiện toàn bộ quy trình 3D Environment: dựng khối hard-surface trên Blender, điêu khắc chi tiết trên ZBrush, vẽ vật liệu PBR kim loại trầy xước trên Substance Painter và tối ưu ánh sáng real-time trong Unity.",
      jp: "Blenderでのハードサーフェス造形、ZBrushでのディテール彫刻、Substance 3D PainterでのPBR質感制作、Unityでのリアルタイムライティングまで全工程を単独で構築しました。",
      en: "Full 3D environment pipeline: hard-surface modeling in Blender, detail sculpting in ZBrush, weathered PBR texturing in Substance 3D Painter, and real-time lighting in Unity."
    },
    role: { vi: "3D Environment & Prop Artist", jp: "3D環境・プロップアーティスト", en: "3D Environment & Prop Artist" },
    tools: ["Blender", "ZBrush", "Substance 3D Painter", "Unity"],
    driveUrl: "https://drive.google.com/drive/folders/1MO9fqGVeGb4hJlRllycTpyy4xUfBWmXT",
    files: ["LeVanCan_Portfolio_2026.pdf (Page 5)"]
  },
  {
    id: "jewelry-3d",
    track: "3d",
    year: "2024–Present",
    client: "3D Jewelry Design",
    badge: "BLENDER 3D",
    accent: "gold",
    thumbnail: "assets/jewelry-thumb.jpg",
    gallery: [
      { label: "Collection Sheet", src: "assets/jewelry-thumb.jpg" },
      { label: "01 Skull Ring", src: "assets/ring-01.jpg" },
      { label: "02 Jar Warrior", src: "assets/ring-02.jpg" },
      { label: "03 Rose Ring", src: "assets/ring-03.jpg" },
      { label: "04 Leaf Pendant", src: "assets/ring-04.jpg" },
      { label: "05 Onion Knight", src: "assets/ring-05.jpg" },
      { label: "06 Winged Dragon", src: "assets/ring-06.jpg" },
      { label: "07 Flame Creature", src: "assets/ring-07.jpg" },
      { label: "08 Thorn Crown", src: "assets/ring-08.jpg" },
      { label: "09 Eastern Dragon", src: "assets/ring-09.jpg" }
    ],
    title: {
      vi: "Jewelry Model Collection (3D Modeling)",
      jp: "ジュエリー3Dモデルコレクション",
      en: "Jewelry Model Collection (3D Modeling)"
    },
    summary: {
      vi: "Bộ sưu tập thiết kế mô hình trang sức 3D chi tiết cao trên Blender (Charm & Pendant, Bold Pieces, Rings & Fantasy Collection).",
      jp: "Blenderで造形した高精細3Dジュエリーモデルコレクション（チャーム・ペンダント・リング・ファンタジー造形）。",
      en: "Intricate 3D jewelry modeling collection in Blender spanning Charm & Pendant, Bold Pieces, and Fantasy Rings."
    },
    jobDesc: {
      vi: "Dựng hình chi tiết các mẫu mặt dây chuyền rồng/fantasy, nhẫn chạm khắc và phụ kiện bạc trên Blender với tỷ lệ chuẩn chế tác và render ánh kim chân thực.",
      jp: "ドラゴン・ファンタジー系ペンダントトップや彫刻リングをBlenderで精密モデリングし、金属シェーダーによるリアルなプロダクトレンダリングまで仕上げました。",
      en: "Modeled intricate dragon/fantasy pendants, engraved rings, and silver accessories in Blender with production-ready proportions and realistic metallic shaders."
    },
    role: { vi: "3D Jewelry Modeler", jp: "3Dジュエリーモデラー", en: "3D Jewelry Modeler" },
    tools: ["Blender", "3D Modeling", "Rendering"],
    driveUrl: "https://drive.google.com/drive/folders/1MO9fqGVeGb4hJlRllycTpyy4xUfBWmXT",
    files: ["LeVanCan_Portfolio_2026.pdf (Page 4)"]
  },
  {
    id: "interior-3d",
    track: "3d",
    year: "2025",
    client: "Real-time Environment Art",
    badge: "BLENDER + UNITY",
    accent: "teal",
    thumbnail: "assets/interior-thumb.jpg?v=20261230v3",
    gallery: [
      { label: "Full Dashboard", src: "assets/interior-thumb.jpg?v=20261230v3" },
      { label: "Driver Cockpit", src: "assets/interior-1.jpg" },
      { label: "Steering & EV UI", src: "assets/interior-2.jpg" },
      { label: "Cabin Trim", src: "assets/interior-4.jpg" }
    ],
    title: {
      vi: "Car Interior Visualization (Real-time 3D)",
      jp: "車内空間ビジュアライゼーション (リアルタイム3D)",
      en: "Car Interior Visualization (Real-time 3D)"
    },
    summary: {
      vi: "Dựng cảnh nội thất xe hơi real-time bằng Blender & Unity với hệ thống vật liệu da, kim loại và ánh sáng tự nhiên.",
      jp: "BlenderとUnityを用いた車内空間のリアルタイム3Dビジュアライゼーション。レザー・金属質感と自然光ライティングを構築。",
      en: "Real-time automotive interior visualization in Blender & Unity featuring leather/metal shaders and natural lighting."
    },
    jobDesc: {
      vi: "Thiết kế mô hình khoang nội thất ô tô, tối ưu lưới đa giác cho real-time rendering, thiết lập vật liệu PBR da/nhôm/kính và ánh sáng trong Unity.",
      jp: "車内コックピット・シート周りの3Dモデリングとリアルタイム向けメッシュ最適化を行い、Unity上でPBRマテリアルとライティングを構築しました。",
      en: "Built automotive cabin geometry, optimized meshes for real-time performance, and authored PBR leather, metal, and glass lighting in Unity."
    },
    role: { vi: "3D Environment & Lighting Artist", jp: "3D環境・ライティング", en: "3D Environment & Lighting Artist" },
    tools: ["Blender", "Unity"],
    driveUrl: "https://drive.google.com/drive/folders/1MO9fqGVeGb4hJlRllycTpyy4xUfBWmXT",
    files: ["LeVanCan_Portfolio_2026.pdf (Page 3)"]
  },
  {
    id: "storyboard-series",
    track: "storyboard",
    year: "2024–2025",
    client: "Bitget & YouTube Animation",
    badge: "6 STORYBOARDS",
    accent: "gold",
    posterKanji: "絵コンテ",
    posterSub: "STORYBOARD // 06 DECKS",
    title: {
      vi: "Commercial & Animation Storyboards",
      jp: "絵コンテ (Ekonte) コレクション",
      en: "Commercial & Animation Storyboards"
    },
    summary: {
      vi: "6 bộ Storyboard hoàn chỉnh từ quảng cáo fintech (Bitget Wallet Card) đến series hoạt hình giải trí quốc tế.",
      jp: "Fintech広告（Bitget Wallet Card）から海外向けアニメシリーズまで全6作品の絵コンテを担当。",
      en: "6 complete storyboard decks spanning fintech commercials (Bitget Wallet Card) and international animated episodes."
    },
    jobDesc: {
      vi: "Đọc kịch bản, phân tích nhịp điệu (timing), phác thảo góc máy (camera angle), biểu cảm nhân vật và ghi chú chuyển động cho team animation triển khai sản xuất hàng loạt.",
      jp: "脚本を読み解き、カット割り・カメラアングル・キャラクターの演技・タイミング指示を整理した絵コンテを作成し、量産アニメチームへのスムーズな引き継ぎを実現しました。",
      en: "Translated scripts into shot-by-shot visual boards detailing camera angles, character acting, timing notes, and transitions for production teams."
    },
    role: { vi: "Storyboard Artist", jp: "絵コンテアーティスト", en: "Storyboard Artist" },
    tools: ["Photoshop", "Storyboard", "Visual Storytelling"],
    driveDocs: [
      { label: "01. Bitget Wallet Card", id: "1hcAekobcCfNnazRh1nNKsrR-zMFvy4ED" },
      { label: "02. EP21 Eat Vegetables", id: "13Ng-YfKBjGFbdHlJI1eZNYRc2WQ8AVVh" },
      { label: "03. EP23 Follow Me", id: "1gSmw9ID-ZRoLfcgpL5Med7JWfx4iQ8iL" },
      { label: "04. EP26 A Tisket A Tasket", id: "1YqzHjmODpdiSqxy2kFU34K0Jocx28S7y" },
      { label: "05. MY BABY IS SUPERHERO", id: "1gYCZFi8TDr5CURWDYouEgUMhYYFlo0j6" },
      { label: "06. WOOLY becomes VENOM", id: "1IiP6Lq-l5TksBL4-PNHyV_X1YmHjQz2E" }
    ],
    driveUrl: "https://drive.google.com/drive/folders/1VZ_t1i6F5bbnEeLZR4fZpGnmEgnbp4ch",
    files: [
      "Bitget Wallet Card - Upgrade Your Life.pdf",
      "EP21 Eat Vegetables Song_UPDATE.pdf",
      "EP23 Follow Me.pdf",
      "EP26 A Tisket A Tasket_UPDATE.pdf",
      "MY BABY IS SUPERHERO.pdf",
      "WOOLY becomes VENOM ! ...pdf"
    ]
  },
  {
    id: "mihama-brand",
    track: "storyboard",
    year: "2024",
    client: "Mihamakan (三浜館)",
    badge: "RYOKAN BRANDING",
    accent: "teal",
    theme: "ryokan",
    thumbnail: "assets/mihama-thumb.jpg?v=20261230mihama",
    gallery: [
      { label: "Exterior & Noren", src: "assets/mihama-thumb.jpg?v=20261230mihama" },
      { label: "MIHAMA Emblem", src: "assets/mihama-logo.jpg?v=20261230mihama" }
    ],
    websiteUrl: "https://travel.rakuten.co.jp/HOTEL/188958/188958.html",
    websiteLabel: {
      vi: "Trang chủ Mihamakan (Rakuten Travel) ↗",
      jp: "三浜館 公式ページ (楽天トラベル) ↗",
      en: "Mihamakan Official Site (Rakuten Travel) ↗"
    },
    title: {
      vi: "Mihama (三浜館) - Brand Identity",
      jp: "三浜館 (Mihama) - ブランドアイデンティティ",
      en: "Mihama (三浜館) - Brand Identity"
    },
    summary: {
      vi: "Thiết kế bộ nhận diện thương hiệu chuẩn Nhật cho Mihamakan: Logo, hệ font Noto Serif JP & Cinzel, rèm noren và bảng hiệu.",
      jp: "三浜館のロゴマーク・和欧タイポグラフィ（Noto Serif JP / Cinzel）・暖簾・看板サイン等のブランド統括デザイン。",
      en: "Japanese hospitality brand identity for Mihamakan: logo mark, Noto Serif JP & Cinzel typography, noren & signage."
    },
    jobDesc: {
      vi: "Thiết kế logo mark, lựa chọn hệ font Nhật–Latin (Noto Serif JP & Cinzel), xây dựng bảng màu truyền thống Nhật Bản và mockup ứng dụng thực tế trên rèm noren, biển hiệu đèn gỗ và ấn phẩm cho Mihamakan.",
      jp: "三浜館のロゴマーク設計、和欧フォント選定（Noto Serif JP・Cinzel）、日本の伝統色カラーパレット策定および暖簾・木製行灯看板・各種サインモックアップを制作しました。",
      en: "Designed the logo mark, paired Noto Serif JP & Cinzel typography, established a traditional Japanese color palette, and produced noren, wooden lantern signage, and brand collateral mockups."
    },
    role: { vi: "Brand & Graphic Designer", jp: "ブランド・グラフィックデザイナー", en: "Brand & Graphic Designer" },
    tools: ["Illustrator", "Photoshop", "Figma"],
    driveUrl: "https://drive.google.com/drive/folders/1MO9fqGVeGb4hJlRllycTpyy4xUfBWmXT",
    files: ["LeVanCan_Portfolio_2026.pdf (Page 11)"]
  },
  {
    id: "do-it-dad",
    track: "storyboard",
    year: "2022",
    client: "Do It Dad (Chơi Đi Ba)",
    badge: "POP PUNK • MERCH",
    accent: "gold",
    theme: "pop-punk",
    thumbnail: "assets/doitdad-thumb.jpg",
    gallery: [
      { label: "Splatter Vinyl", src: "assets/doitdad-vinyl.jpg" },
      { label: "Stickers & Picks", src: "assets/doitdad-stickers.jpg" },
      { label: "Street Poster", src: "assets/doitdad-poster.jpg" },
      { label: "Band Tee", src: "assets/doitdad-tee.jpg" },
      { label: "Mascot Logo", src: "assets/doitdad-thumb.jpg" }
    ],
    title: {
      vi: "Do It Dad - Mascot & Brand Visual",
      jp: "Do It Dad - マスコット & ロゴデザイン",
      en: "Do It Dad - Mascot & Brand Visual"
    },
    summary: {
      vi: "Thiết kế logo cá tính, nhân vật mascot, bảng phối màu tương phản cao và bộ ấn phẩm merch cho thương hiệu Do It Dad.",
      jp: "Do It Dad向けの個性的なロゴ・マスコットキャラクター・ハイコントラスト配色・グッズ展開デザイン。",
      en: "Bold hand-drawn logo, mascot artwork, high-contrast color variations, and merch mockups for Do It Dad."
    },
    jobDesc: {
      vi: "Phát triển biểu trưng chữ viết tay phá cách, sáng tác nhân vật mascot đại diện, xây dựng các phiên bản phối màu (lime/purple/monochrome) và triển khai mockup lên áo thun, sticker & bao bì.",
      jp: "勢いのある手書き風ロゴとオリジナルマスコットキャラクターを制作し、複数カラーバリエーションおよびアパレル・ステッカー等のグッズモックアップを展開しました。",
      en: "Crafted expressive hand-lettered logo mark and mascot character, developed multi-color variations, and applied the identity across apparel, stickers, and merch mockups."
    },
    role: { vi: "Brand & Mascot Designer", jp: "ブランド・キャラクターデザイナー", en: "Brand & Mascot Designer" },
    tools: ["Illustrator", "Photoshop"],
    driveUrl: "https://drive.google.com/drive/folders/1MO9fqGVeGb4hJlRllycTpyy4xUfBWmXT",
    files: ["LeVanCan_Portfolio_2026.pdf (Page 10)"]
  },
  {
    id: "ichi-animation",
    track: "animation",
    year: "2025",
    client: "ICHI Project",
    badge: "ANIMATION",
    accent: "teal",
    thumbnail: "assets/ichi-thumb.jpg",
    title: {
      vi: "ICHI - Character Animation",
      jp: "ICHI - キャラクターアニメーション",
      en: "ICHI - Character Animation"
    },
    summary: {
      vi: "Dự án diễn hoạt nhân vật ICHI với chuyển động mượt mà và nhịp dựng giàu cảm xúc.",
      jp: "滑らかな動きと感情豊かな演出で仕上げたキャラクターアニメーション「ICHI」。",
      en: "Character animation showcase ICHI with expressive motion and refined compositing."
    },
    jobDesc: {
      vi: "Diễn hoạt nhân vật 2D/Live2D, xử lý lip-sync, ánh sáng và hậu kỳ hoàn chỉnh cho dự án ICHI.",
      jp: "2D/Live2Dキャラクターアニメーション、リップシンク、ライティング・コンポジットを一貫して担当しました。",
      en: "2D/Live2D character animation, lip-sync, lighting, and final compositing for ICHI."
    },
    role: { vi: "2D Animator & Compositor", jp: "2Dアニメーター・コンポジター", en: "2D Animator & Compositor" },
    tools: ["After Effects", "Live2D", "Premiere Pro"],
    driveVideoId: "1pj_LeJuneGUp1XMDVsQt24at435SKddO",
    driveUrl: "https://drive.google.com/drive/folders/1-9ZtYS3JW5nalzNXWt4itlYVeS-nqIVw",
    files: ["ICHI.mp4"]
  },
  {
    id: "ai-web3-brand",
    track: "ai",
    year: "2025",
    client: "Web3 & Creative AI",
    badge: "AI COMMERCIAL",
    accent: "teal",
    thumbnail: "assets/aiweb3-thumb.jpg",
    title: {
      vi: "$HYPER Rebrand, CoinFlip & The Builder Awakens",
      jp: "$HYPER・CoinFlip・The Builder Awakens (AI映像)",
      en: "$HYPER Rebrand, CoinFlip & The Builder Awakens"
    },
    summary: {
      vi: "Loạt video thương hiệu Web3 & phim ngắn ý tưởng sản xuất bằng workflow AI kết hợp chỉnh màu, VFX và sound design.",
      jp: "生成AIワークフローと実務ポスプロ・VFXを組み合わせたWeb3ブランド映像＆コンセプト短編。",
      en: "Web3 brand films and cinematic concept trailers crafted with AI generation, VFX, and sound design."
    },
    jobDesc: {
      vi: "Xây dựng kịch bản hình ảnh, điều khiển prompt & chuyển động camera trên Higgsfield AI để giữ tính nhất quán nhân vật, sau đó hậu kỳ ghép logo, chỉnh màu điện ảnh và mix SFX.",
      jp: "Higgsfield AIを用いてカメラワークとキャラクターの一貫性を制御しながら映像生成を行い、後工程でロゴ合成・カラーグレーディング・音響仕上げを実施しました。",
      en: "Directed visual scripts and camera motion in Higgsfield AI for character consistency, followed by logo compositing, film grading, and SFX mixing."
    },
    role: { vi: "AI Creative Director & Editor", jp: "AIクリエイティブディレクター", en: "AI Creative Director & Editor" },
    tools: ["Higgsfield AI", "After Effects", "Premiere Pro"],
    driveVideos: [
      { label: "$HYPER Rebrand", id: "1qst07C0od0C5Rb6LSr8cieRObHhySrNp" },
      { label: "CoinFlip", id: "1AXGPZx852p3i-lWyJbb17TQaeKCjyihe" },
      { label: "CoinFlip #2", id: "1ZHr8UGJ86an2He7dTM2DgYMzhhGptMZB" },
      { label: "The Builder Awakens", id: "1w09fk4ATWs6zlK0gYU59US70em_Kiqu2" }
    ],
    driveUrl: "https://drive.google.com/drive/folders/1kOwZn1eviAAXyBRpQ4P_qdqgZKNuZUPH",
    files: ["$HYPER Rebrand Video.mp4", "CoinFlip.mp4", "CoinFlip Video #2.mp4", "The Builder Awakens.mp4"]
  },
  {
    id: "setsubi-pro-ai",
    track: "ai",
    year: "2025",
    client: "Setsubi Pro (設備プロ)",
    badge: "JP CLIENT AI",
    accent: "gold",
    thumbnail: "assets/aijp-thumb.jpg",
    title: {
      vi: "設備プロ (Setsubi Pro) - AI Commercial",
      jp: "設備プロ (Setsubi Pro) - AIプロモーション映像",
      en: "Setsubi Pro - AI Commercial"
    },
    summary: {
      vi: "Video quảng cáo doanh nghiệp thiết bị Nhật Bản (設備プロ) ứng dụng AI kết hợp hậu kỳ và lời thoại tiếng Nhật.",
      jp: "日本の設備関連企業「設備プロ」向けAI活用プロモーション映像シリーズ。",
      en: "Japanese industrial service commercial spots (Setsubi Pro) crafted with AI workflows and post-production."
    },
    jobDesc: {
      vi: "Làm việc trực tiếp bằng tiếng Nhật với doanh nghiệp kỹ thuật 設備プロ, dựng chuỗi video ngắn dọc 9:16 giới thiệu dịch vụ thiết bị & quy trình vận hành.",
      jp: "日本の設備系クライアント「設備プロ」と日本語で直接連携し、サービス紹介用の縦型9:16プロモーション映像を制作しました。",
      en: "Collaborated directly in Japanese with Setsubi Pro to produce vertical 9:16 AI service promo videos."
    },
    role: { vi: "AI Video Producer & JP Bridge", jp: "AI映像プロデューサー・日越ブリッジ", en: "AI Video Producer & JP Bridge" },
    tools: ["Higgsfield AI", "After Effects", "Japanese"],
    driveVideos: [
      { label: "設備プロ 1", id: "1C8hGjqQvZwW938b99FQ-3SVj4XSBXqBO", aspect: "9:16" },
      { label: "設備プロ 2", id: "1H-aJ_aiwFmgqpRAZRvQAJdZvHGuaj4CO", aspect: "9:16" }
    ],
    driveUrl: "https://drive.google.com/drive/folders/1kOwZn1eviAAXyBRpQ4P_qdqgZKNuZUPH",
    files: ["設備プロ 1 260307.mp4", "設備プロ 2.mp4"]
  },
  {
    id: "construction-ai",
    track: "ai",
    year: "2025",
    client: "Construction AI Series",
    badge: "AI TIMELAPSE",
    accent: "teal",
    thumbnail: "assets/construction-thumb.jpg",
    title: {
      vi: "Construction Timelapse (AI Architecture)",
      jp: "建設タイムラプス (AI建築映像)",
      en: "Construction Timelapse (AI Architecture)"
    },
    summary: {
      vi: "Chuỗi video timelapse kiến trúc ứng dụng AI mô phỏng quá trình thi công công trình từ đất trống đến hoàn thiện.",
      jp: "更地から完成までの建築施工プロセスをAIで再現したタイムラプス映像シリーズ。",
      en: "AI-generated architectural construction timelapse series transforming empty lots into finished structures."
    },
    jobDesc: {
      vi: "Thiết lập chuỗi keyframe tiến độ xây dựng, điều khiển chuyển động camera ổn định bằng AI và hậu kỳ ghép nhịp chuyển cảnh mượt mà.",
      jp: "施工段階ごとのキーフレーム設計とAIカメラ制御を行い、滑らかな建築タイムラプス映像として仕上げました。",
      en: "Designed staged construction keyframes, controlled camera continuity with AI, and edited seamless timelapse transitions."
    },
    role: { vi: "AI Video Producer", jp: "AI映像プロデューサー", en: "AI Video Producer" },
    tools: ["Higgsfield AI", "After Effects", "Premiere Pro"],
    driveVideos: [
      { label: "Timelapse 1", id: "1Gyz41AIH1tg3e3lQ4DbXDxWZqHirjt5G" },
      { label: "Timelapse 2", id: "1uCx8qN5cycBGt6Jx2nS02p30wbgZxMpj" },
      { label: "Timelapse 3", id: "1hSzipALAegU4sbgCqENQWGJOxUGHB_9E" }
    ],
    driveUrl: "https://drive.google.com/drive/folders/1kOwZn1eviAAXyBRpQ4P_qdqgZKNuZUPH",
    files: ["Construction Timelapse 1.mp4", "Construction Timelapse 2.mp4", "Construction Timelapse 3.mp4"]
  }
];

const PIPELINE_STEPS = [
  {
    num: "01",
    level: "ADVANCED",
    title: { vi: "Giao tiếp khách hàng Nhật", jp: "日本語クライアント折衝", en: "Japanese Client Communication" },
    desc: {
      vi: "Nghe hiểu brief trực tiếp bằng tiếng Nhật, phản hồi tiến độ và truyền tải sắc thái văn hóa chính xác.",
      jp: "日本語での要件定義から進行管理・修正対応まで、直接コミュニケーションを行います。",
      en: "Direct Japanese briefing, feedback loops, and accurate cultural nuance alignment."
    }
  },
  {
    num: "02",
    level: "ADVANCED",
    title: { vi: "Phát triển Concept", jp: "コンセプト立案", en: "Concept Development" },
    desc: {
      vi: "Định hình visual direction, moodboard và phong cách kể chuyện phù hợp mục tiêu thương hiệu.",
      jp: "ブランド目的に合わせたビジュアル方向性・ムードボードの策定を行います。",
      en: "Defining visual direction, moodboards, and storytelling angles tailored to brand goals."
    }
  },
  {
    num: "03",
    level: "ADVANCED",
    title: { vi: "Vẽ Storyboard", jp: "絵コンテ作成", en: "Storyboarding" },
    desc: {
      vi: "Phân cảnh góc máy, nhịp điệu và bố cục khung hình trước khi bước vào sản xuất hàng loạt.",
      jp: "カメラワーク・テンポ・画面構成を精密に設計するプリプロダクション工程です。",
      en: "Structuring camera angles, pacing, and shot compositions before full production."
    }
  },
  {
    num: "04",
    level: "ADVANCED",
    title: { vi: "Hậu kỳ Video", jp: "映像ポスプロ・編集", en: "Video Post-Production" },
    desc: {
      vi: "Dựng phim, chỉnh màu, đồng bộ âm thanh và tối ưu nhịp điệu trên Premiere Pro & After Effects.",
      jp: "Premiere ProとAfter Effectsを用いた編集・カラー・音響のトータル仕上げです。",
      en: "Editorial pacing, color grading, and audio sync across Premiere Pro & After Effects."
    }
  },
  {
    num: "05",
    level: "EXPERT (AE)",
    title: { vi: "Kỹ xảo Explosion & VFX", jp: "爆発・VFX演出 (AE)", en: "Explosion VFX & Compositing" },
    desc: {
      vi: "Thế mạnh mũi nhọn trên After Effects: particle, cháy nổ, kinetic 3D text và ghép cảnh phức tạp.",
      jp: "After Effectsを軸とした爆発・パーティクル・3Dテキスト等の高度なVFX合成です。",
      en: "Signature After Effects strength: particles, explosions, 3D kinetic typography & compositing."
    }
  },
  {
    num: "06",
    level: "INTERMEDIATE",
    title: { vi: "2D Animation & AI", jp: "2Dアニメ & AI統合", en: "2D Animation & AI Integration" },
    desc: {
      vi: "Diễn hoạt 2D, Live2D kết hợp AI Video (Higgsfield) để tăng tốc độ sản xuất mà vẫn giữ chất riêng.",
      jp: "2D作画・Live2Dと生成AI（Higgsfield）を融合し、高品質かつスピーディに制作します。",
      en: "2D animation & Live2D paired with AI Video (Higgsfield) for rapid, distinctive delivery."
    }
  }
];

const TOOL_ECOSYSTEM = [
  {
    title: { vi: "THIẾT KẾ & ĐỒ HỌA 2D", jp: "2Dデザイン・絵コンテ", en: "2D GRAPHICS & STORYBOARD" },
    sub: { vi: "Thiết kế 2D & Tiền kỳ", jp: "2Dデザイン・プリプロ", en: "2D Design & Pre-Production" },
    items: [
      { badge: "Ps", color: "#31A8FF", name: "Photoshop", level: 4.5, desc: { vi: "Chỉnh sửa ảnh & Matte Painting", jp: "画像編集・マットペイント", en: "Image Editing & Matte Painting" } },
      { badge: "Ai", color: "#FF9A00", name: "Illustrator", level: 4.5, desc: { vi: "Đồ họa Vector & Tài nguyên 2D", jp: "ベクターイラスト・素材制作", en: "Vector Illustration & Assets" } },
      { badge: "Fg", color: "#A259FF", name: "Figma", level: 4.5, desc: { vi: "Thiết kế UI/UX & Hệ thống hình ảnh", jp: "UI/UX・ビジュアル設計", en: "UI/UX & Visual Systems" } },
      { badge: "SB", color: "#68D391", name: "Toon Boom Storyboard Pro", level: 4.5, desc: { vi: "Vẽ Storyboard & Animatics", jp: "絵コンテ・アニマティクス制作", en: "Storyboarding & Animatics" } }
    ]
  },
  {
    title: { vi: "HOẠT ẢNH, VFX & HẬU KỲ", jp: "アニメ・VFX・ポスプロ", en: "ANIMATION & POST-PRODUCTION" },
    sub: { vi: "Diễn hoạt, Kỹ xảo & Dựng phim", jp: "アニメーション・VFX・編集", en: "Animation, VFX & Editing" },
    items: [
      { badge: "Ae", color: "#9999FF", name: "After Effects", level: 5.0, desc: { vi: "Motion Graphics & Kỹ xảo VFX", jp: "モーショングラフィックス・VFX", en: "Motion Graphics & VFX" }, expert: true },
      { badge: "Pr", color: "#9999FF", name: "Premiere Pro", level: 4.5, desc: { vi: "Dựng phim & Đồng bộ âm thanh", jp: "映像編集・音響同期", en: "Video Editing & Audio Sync" } },
      { badge: "TB", color: "#7CC6FE", name: "Toon Boom Harmony", level: 3.0, desc: { vi: "Rigging 2D & Vẽ từng khung hình", jp: "2Dリギング・手描き作画", en: "2D Rigging & Frame-by-Frame" } },
      { badge: "L2", color: "#38BDF8", name: "Live2D", level: 3.0, desc: { vi: "Rigging nhân vật 2D & Chuyển động", jp: "2Dキャラクターリギング", en: "2D Character Rigging & Motion" } }
    ]
  },
  {
    title: { vi: "MÔ HÌNH 3D & TEXTURE", jp: "3Dモデリング・質感制作", en: "3D & CGI PRODUCTION" },
    sub: { vi: "Dựng hình 3D & Vật liệu", jp: "3Dモデリング・マテリアル", en: "3D Modeling & Materials" },
    items: [
      { badge: "Bl", color: "#F5792A", name: "Blender", level: 3.0, desc: { vi: "Dựng hình 3D, Rigging & Animation", jp: "3D造形・リギング・アニメ", en: "3D Modeling, Rigging & Animation" } },
      { badge: "ZB", color: "#E5E5E5", name: "ZBrush", level: 3.0, desc: { vi: "Điêu khắc chi tiết 3D", jp: "デジタルスカルプト造形", en: "Digital Sculpting" } },
      { badge: "Sp", color: "#95C93D", name: "Substance 3D Painter", level: 4.0, desc: { vi: "Vẽ Texture 3D & Vật liệu PBR", jp: "3Dテクスチャ・PBR質感制作", en: "3D Texturing & Materials" } }
    ]
  },
  {
    title: { vi: "GAME ENGINE & CÔNG NGHỆ AI", jp: "ゲームエンジン・AI映像", en: "GAME & AI INNOVATION" },
    sub: { vi: "Real-time & AI Sáng tạo", jp: "リアルタイム・生成AI", en: "Real-time & Generative AI" },
    items: [
      { badge: "Un", color: "#E5E5E5", name: "Unity", level: 3.0, desc: { vi: "Dựng cảnh 3D Real-time & Tương tác", jp: "リアルタイム3D空間・開発", en: "Real-time 3D & Interactive" } },
      { badge: "Hf", color: "#FFFFFF", name: "Higgsfield AI", level: 3.0, desc: { vi: "Video AI & Chuyển động tạo sinh", jp: "AI映像生成・モーション", en: "AI Video & Generative Motion" } },
      { badge: "Cl", color: "#E2A374", name: "Claude", level: 2.5, desc: { vi: "Kịch bản sáng tạo & Quy trình AI", jp: "脚本構成・AIワークフロー", en: "Creative Scripting & AI Workflow" } },
      { badge: "Ag", color: "#7CC6FE", name: "Antigravity", level: 2.5, desc: { vi: "AI Agentic Workflow & Tự động hóa", jp: "AI自動化・制作パイプライン補助", en: "AI Agentic Workflow & Automation" } }
    ]
  }
];

const TIMELINE = [
  {
    active: true,
    period: "08/2026 - PRESENT",
    role: { vi: "Freelance Creative Director • Animator & VFX", jp: "フリーランス・クリエイティブディレクター / 映像制作", en: "Freelance Creative Director • Animator & VFX" },
    org: { vi: "Dự án Quốc tế & Nhật Bản", jp: "日本・グローバル案件", en: "International & Japan Clients" },
    tags: ["Global Projects", "Creative Direction"],
    details: {
      vi: "Điều phối và trực tiếp sản xuất các dự án 2D Animation, After Effects VFX, AI Commercial Video (Higgsfield) và 3D Environment cho khách hàng Nhật Bản & Quốc tế; phụ trách từ khâu nhận brief tiếng Nhật, storyboard đến hậu kỳ hoàn chỉnh.",
      jp: "日本および海外クライアント向けに、2Dアニメ、After Effects VFX、AI商業映像（Higgsfield）、3D空間制作を統括・実制作。日本語でのヒアリングから絵コンテ、最終ポスプロまで一貫して担当。",
      en: "Directing and producing 2D Animation, After Effects VFX, AI Commercials (Higgsfield), and 3D Environments for Japanese and global clients-owning the pipeline from Japanese briefing and storyboarding to final post-production."
    }
  },
  {
    period: "06/2025 - 08/2026",
    role: { vi: "Technical Leader", jp: "テクニカルリーダー", en: "Technical Leader" },
    org: { vi: "B productions", jp: "B productions", en: "B productions" },
    tags: ["Technical Direction", "Production Pipeline"],
    details: {
      vi: "Quản lý tiến độ, phân công nhân sự và kiểm duyệt chất lượng (QC) cho team sản xuất Animation, Video Editing và VFX; tối ưu quy trình làm việc và trực tiếp xử lý các shot kỹ thuật phức tạp.",
      jp: "アニメーション・映像編集・VFX制作チームの進行管理、タスク配分、品質チェック（QC）を統括。制作ワークフローの改善と高難度VFXカットの実制作を担当。",
      en: "Led production scheduling, task delegation, and quality control across Animation, Video Editing, and VFX teams while streamlining workflows and executing complex hero shots."
    }
  },
  {
    period: "06/2024 - 04/2025",
    role: { vi: "2D Animator • Graphic Designer • Editor • JP Comtor", jp: "2Dアニメ・デザイン・映像編集・日本語通訳", en: "2D Animator • Graphic Designer • Editor • JP Comtor" },
    org: { vi: "FPT Software Innovation", jp: "FPT Software Innovation", en: "FPT Software Innovation" },
    tags: ["Innovation Lab"],
    details: {
      vi: "Đảm nhiệm đa vai trò trong bộ phận Innovation: diễn hoạt 2D, thiết kế đồ họa UI/UX & ấn phẩm, dựng video giới thiệu công nghệ và làm cầu nối giao tiếp/thông dịch tiếng Nhật cho các dự án R&D.",
      jp: "イノベーション部門にて2Dアニメーション、グラフィックデザイン、技術紹介映像の編集に加え、R&Dプロジェクトの日越コミュニケーション・通訳ブリッジを担当。",
      en: "Multi-disciplinary role in the Innovation Lab: 2D animation, graphic design, tech showcase video editing, and Japanese–Vietnamese client communication for R&D initiatives."
    }
  },
  {
    period: "05/2023 - 04/2024",
    role: { vi: "Storyboard Artist", jp: "絵コンテアーティスト", en: "Storyboard Artist" },
    org: { vi: "Wemo Media", jp: "Wemo Media", en: "Wemo Media" },
    tags: ["Pre-Production"],
    details: {
      vi: "Phân tích kịch bản và vẽ Storyboard chi tiết (góc máy, bố cục, diễn xuất nhân vật, timing) cho các series video hoạt hình giải trí và dự án thương mại.",
      jp: "エンターテインメント向けアニメシリーズや商業映像の脚本を読み解き、カメラワーク・構図・キャラクター演技・タイミング指示を含む絵コンテを制作。",
      en: "Translated scripts into detailed shot-by-shot storyboards specifying camera angles, staging, character acting, and timing for animated series and commercial spots."
    }
  },
  {
    period: "2018 - 2021 (Tokyo)",
    role: { vi: "Illustration Course & Japanese Language", jp: "イラストレーション科・日本語学校", en: "Illustration Course & Japanese Language" },
    org: { vi: "Tokyo Designer Gakuin • Tokyo Ikuei", jp: "東京デザイナー学院・東京育英日本語学院", en: "Tokyo Designer Gakuin • Tokyo Ikuei" },
    tags: ["Tokyo Study"],
    details: {
      vi: "4 năm học tập và rèn luyện tại Tokyo: hoàn thành chương trình Nhật ngữ tại Tokyo Ikuei (2018–2020) và chuyên ngành Illustration tại Tokyo Designer Gakuin (2020–2021).",
      jp: "東京での4年間の留学生活。東京育英日本語学院（2018–2020）を経て、東京デザイナー学院イラストレーション科（2020–2021）を修了。",
      en: "4 years studying in Tokyo: completed Japanese language studies at Tokyo Ikuei (2018–2020) and the Illustration program at Tokyo Designer Gakuin (2020–2021)."
    }
  }
];
