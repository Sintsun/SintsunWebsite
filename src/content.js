export const links = {
  email: 'mailto:sintsun01@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sin-tsun-tang-291676268/',
  github: 'https://github.com/Sintsun',
  instagram: 'https://www.instagram.com/sintsun01',
}
const gh = (repo) => `https://github.com/Sintsun/${repo}`

export const copy = {
  en: {
    skip: 'Skip to content',
    nav: { projects: 'Projects', stack: 'Stack', about: 'About', contact: 'Contact' },
    switchLabel: '中文',
    headline: ['I connect AI to the tools you already use.'],
    intro: 'I’m Steven Tang, an AI engineer in Hong Kong. I build automations and data tools, and sometimes the hardware underneath them.',
    seeProjects: 'See my projects',
    emailMe: 'Email me',
    game: {
      label: 'Connect Four against the computer',
      column: (n) => `Drop a disc in column ${n}`,
      puzzle: 'You’re red, and one move wins. See it?',
      start: 'You’re red. Pick a column.',
      yours: 'Your move.',
      thinking: 'The computer is choosing.',
      win: 'Four in a row. You win!',
      lose: 'The computer got four in a row.',
      draw: 'The board is full. It’s a draw.',
      reset: 'New game',
      note: ['The computer looks five moves ahead. I’ve also built this game in ', ' and ', '.'],
    },
    projectsTitle: 'What I’ve built',
    stackTitle: 'My stack',
    stackIntro: 'Seven columns, like the board. These are the tools I’ve built with.',
    aboutTitle: 'Learning by building',
    about: [
      'I studied computer and data engineering, and I now work as an AI engineer on integrations and automated workflows. I learn by building, which is why the projects here run from language models to Arduino circuits.',
      'I’m learning Node.js at the moment. If you’re thinking about a website or an AI automation, I’m happy to talk it through.',
    ],
    certTitle: 'AWS certifications',
    certLink: 'View on Credly',
    contactTitle: 'Four ways to connect',
    contactText: 'Pick any of them. I’m open to interesting projects and collaboration.',
    portraitAlt: 'Steven’s avatar, an illustrated character with grey hair and cat ears taking a mirror photo',
  },
  zh: {
    skip: '跳到主要內容',
    nav: { projects: '作品', stack: '技術', about: '關於我', contact: '聯絡' },
    switchLabel: 'English',
    headline: ['把 AI 接上', '你常用的工具。'],
    intro: '我是 Steven Tang，香港的 AI 工程師。我做自動化流程和數據工具，有時也會動手做背後的硬件。',
    seeProjects: '看看我的作品',
    emailMe: '寄電郵給我',
    game: {
      label: '與電腦對戰四子棋',
      column: (n) => `在第 ${n} 欄放下棋子`,
      puzzle: '你是紅色，一步就能贏。看到了嗎？',
      start: '你是紅色，請選一欄。',
      yours: '輪到你了。',
      thinking: '電腦正在選擇。',
      win: '四子連線，你贏了！',
      lose: '電腦連成四子了。',
      draw: '棋盤已滿，打成平手。',
      reset: '新的一局',
      note: ['電腦會預想之後五步。我也用 ', ' 和 ', ' 寫過這個遊戲。'],
    },
    projectsTitle: '我做過的作品',
    stackTitle: '我的技術',
    stackIntro: '像棋盤一樣分成七欄，都是我做專案時用過的工具。',
    aboutTitle: '邊做邊學',
    about: [
      '我讀計算機與數據工程，現職 AI 工程師，負責系統整合和自動化流程。我習慣邊做邊學，所以這裏的作品由語言模型到 Arduino 電路都有。',
      '我最近在學 Node.js。如果你正在考慮做網站或 AI 自動化，歡迎找我聊聊。',
    ],
    certTitle: 'AWS 證書',
    certLink: '在 Credly 查看',
    contactTitle: '四個方法找到我',
    contactText: '選哪一個都可以。歡迎有趣的專案和合作。',
    portraitAlt: 'Steven 的頭像：灰髮貓耳角色對鏡自拍的插畫',
  },
}

export const groups = [
  {
    title: { en: 'AI and automation', zh: 'AI 與自動化' },
    color: 'yellow',
    projects: [
      {
        id: 'earnings', image: 'earnings.svg', title: { en: 'Earnings Grok Agent', zh: '業績分析助手' },
        text: {
          en: 'Gathers market news, Reddit posts, and price history, then has Grok write an earnings view in Traditional Chinese.',
          zh: '收集市場新聞、Reddit 討論和股價走勢，再由 Grok 以繁體中文寫出業績分析。',
        },
        tools: 'LangGraph, FastAPI, xAI Grok', links: [['GitHub', gh('EarningsGrokAgent')]],
      },
      {
        id: 'jobs', image: 'jobs.svg', title: { en: 'Daily AI Job Scout', zh: '每日 AI 職位搜尋' },
        text: {
          en: 'Searches Hong Kong and remote tech jobs, filters them with AWS Bedrock, and emails a report every day.',
          zh: '搜尋香港及遙距科技職位，用 AWS Bedrock 篩選，每日以電郵寄出報告。',
        },
        tools: 'n8n, AWS Bedrock, DynamoDB, SerpApi', links: [['GitHub', gh('Daily-Ai-Job-Scout')]],
      },
      {
        id: 'whatsapp', image: 'whatsapp.svg', title: { en: 'WhatsApp to Vector Database', zh: 'WhatsApp 對話轉向量資料庫' },
        text: {
          en: 'Turns exported customer chats into question-and-answer sessions, ready to summarise and search.',
          zh: '把匯出的客服對話整理成一問一答，方便之後做摘要和搜尋。',
        },
        tools: 'Python, n8n, pgvector', links: [['GitHub', gh('Whatsapp-To-Vector-DataBase')]],
      },
      {
        id: 'email', image: 'email.svg', title: { en: 'n8n Email Automation', zh: 'n8n 電郵自動整理' },
        text: {
          en: 'Sorts each day’s Gmail with Grok, checks for attachments, and files the results in Notion.',
          zh: '每日用 Grok 分類 Gmail 電郵、檢查附件，再把結果存入 Notion。',
        },
        tools: 'n8n, xAI Grok, Gmail API, Notion API', links: [['GitHub', gh('n8nEmailAutomationWorkflow')]],
      },
    ],
  },
  {
    title: { en: 'Vision, health, and hardware', zh: '電腦視覺、健康與硬件' },
    color: 'red',
    projects: [
      {
        id: 'retail', image: 'retail.webp', title: { en: 'Retail Customer Analysis', zh: '零售顧客分析' },
        text: {
          en: 'Tracks which way shoppers face with a depth camera and draws heatmaps from a 3D model of the store.',
          zh: '用深度鏡頭追蹤顧客面向的位置，再配合店舖 3D 模型畫出熱力圖。',
        },
        tools: 'Python, OpenCV, MediaPipe, Intel RealSense', links: [['GitHub', gh('Retail-CustomerAnalysisSystemUsingRealSense')]],
      },
      {
        id: 'telemedical', image: 'telemedical.webp', title: { en: 'Elderly Health Telemedical System', zh: '長者遙距醫療系統' },
        text: {
          en: 'Measures heart rate, blood oxygen, temperature, and blood pressure. Users sign in with an RFID card and readings go to the cloud.',
          zh: '量度心率、血氧、體溫和血壓。長者拍 RFID 卡登入，數據會上傳雲端。',
        },
        tools: 'Arduino, C++, RFID, ThingSpeak', links: [['GitHub', gh('Elderly-Health-Telemedical-System')]],
      },
      {
        id: 'pupil', image: 'pupil.webp', title: { en: 'Smart Health Monitoring', zh: '智能健康監測' },
        text: {
          en: 'My final-year project. It tests whether a phone camera can read stress from pupil size, using two Tetris experiments.',
          zh: '我的畢業專題。透過兩次俄羅斯方塊實驗，測試手機鏡頭能否從瞳孔大小看出壓力。',
        },
        tools: { en: 'R, statistical testing', zh: 'R, 統計檢定' }, links: [['GitHub', gh('Smart-health-monitoring-by-detecting-human-eyes-irises-and-pupils')]],
      },
      {
        id: 'receipts', image: 'receipts.svg', title: { en: 'Receipt Detection Tool', zh: '收據偵測工具' },
        text: { en: 'Finds every receipt in a photo and crops each one out.', zh: '在相片中找出每張收據，再逐張裁切出來。' },
        tools: 'Python, OpenCV', links: [['GitHub', gh('Receipt_Detection_Tool')]],
      },
    ],
  },
  {
    title: { en: 'Games and design', zh: '遊戲與設計' },
    color: 'yellow',
    projects: [
      {
        id: 'connect-four', image: 'connect-four.svg', title: { en: 'Connect Four', zh: '四子棋' },
        text: {
          en: 'A terminal version in C++ and a windowed version in Java Swing. The board at the top of this page is their descendant.',
          zh: '用 C++ 寫了終端機版本，也用 Java Swing 寫了圖形介面版本。頁頂的棋盤就是由此而來。',
        },
        tools: 'C++, Java', links: [['C++', gh('Connect-4-CPP')], ['Java', gh('Connect-4-Java')]],
      },
      {
        id: 'money-flash', image: 'money-flash.webp', title: { en: 'Money Flash', zh: 'Money Flash 理財 App' },
        text: {
          en: 'An iOS budgeting app designed to help young people in Hong Kong track spending and build a savings habit.',
          zh: '為香港年輕人設計的 iOS 理財 App，幫他們記錄開支、分析預算和養成儲蓄習慣。',
        },
        tools: 'Figma', links: [
          [{ en: 'Design file', zh: '設計稿' }, 'https://www.figma.com/design/oCEslslnSZ2KlZI5veVsbR/UI-design-Money-Fresh?node-id=0-1&t=RgzXCYHTLehzeSPu-1'],
          [{ en: 'Prototype', zh: '互動原型' }, 'https://www.figma.com/proto/oCEslslnSZ2KlZI5veVsbR/UI-design-Money-Fresh?node-id=0-1&t=RgzXCYHTLehzeSPu-1'],
        ],
      },
    ],
  },
]

export const stack = [
  [{ en: 'Languages', zh: '程式語言' }, ['python', 'cplusplus', 'openjdk']],
  [{ en: 'Web', zh: '網頁' }, ['javascript', 'react', 'nodedotjs', 'electron']],
  [{ en: 'AI', zh: 'AI' }, ['pytorch', 'tensorflow', 'opencv']],
  [{ en: 'Data', zh: '數據' }, ['r', 'mysql', 'n8n']],
  [{ en: 'Cloud', zh: '雲端' }, ['amazonaws', 'docker', 'linux']],
  [{ en: 'Workflow', zh: '開發流程' }, ['git', 'github', 'githubactions', 'visualstudiocode']],
  [{ en: 'Making', zh: '設計與硬件' }, ['figma', 'arduino', 'raspberrypi']],
]

export const certificates = [
  { title: 'AWS Certified AI Practitioner', image: 'aws-certified-ai-practitioner.png', link: 'https://www.credly.com/badges/107757e2-4d51-44d1-b447-7252db3deebb/linked_in?t=t4cj23' },
  { title: 'AWS Certified Cloud Practitioner', image: 'aws-certified-cloud-practitioner.png', link: 'https://www.credly.com/badges/9b5ef6e4-5dce-444e-959a-b136bc73bd0a' },
]
