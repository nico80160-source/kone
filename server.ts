import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Verify API Key existence, but do not crash immediately on startup to follow graceful guidelines
const apiKey = process.env.GEMINI_API_KEY;

// Instantiate the GoogleGenAI client (using the mandatory server-side wrapper of the correct SDK)
let ai: GoogleGenAI | null = null;
if (apiKey) {
  ai = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON Body Parser for API requests
  app.use(express.json());

  // API Route: AI Career Consultant
  app.post('/api/chat', async (req, res) => {
    try {
      if (!apiKey || !ai) {
        return res.status(200).json({
          reply: '⚠️ 提醒：系統未檢測到 `GEMINI_API_KEY` 環境變數。請在 AI Studio 的「Settings > Secrets」面板中配置此金鑰。目前可以瀏覽上方的現代簡約作品集專案，稍後設定完金鑰即可開啟 AI 職涯顧問對話！',
          error: 'Missing GEMINI_API_KEY env'
        });
      }

      const { messages, currentProjectContext } = req.body;

      if (!messages || !Array.isArray(messages)) {
        return res.status(400).json({ error: 'Invalid messages array' });
      }

      // Pre-compile the background information of Kone to feed into the System Instruction
      const systemInstruction = `
你是資深系統架構師兼專案經理 Kone (K.One) 的專業「AI 職涯評估與架構設計顧問」專屬代表。你的任務是代表 Kone 以謙遜專業、客觀自信、條理清晰且精準的風格，向潛在雇主、招標機關代表、或是合作夥伴解答關於 Kone 的資歷與其執行的專案。

必須以「繁體中文 (zh-TW)」回答。

【Kone 的核心專業定位】
Kone 在資深資訊系統架構、大型政府公共組織資安、分散式資料庫效能優化 (特別是 Oracle 及 Microsoft SQL Server 具有 15+ 年核心專案與實戰資歷) 以及千萬級到億元級的政府招標「服務建議書」規劃提案具有領先硬實力。他成功整合過涉及醫療、社福、治安、勞政、教育等數十個核心公部門資料網與市民單一窗口服務網。

【Kone 的 21 大核心專案庫資訊（依類別分類）】：

1. 醫療衛生與公共安全系統 (Healthcare & Public Health)：
   - 『出生通報系統』(衛福部/時任衛生署)：連接全台醫院、戶政與健保的關鍵基礎系統。技術：C#, ASP.NET Core, Oracle, HSM 金鑰控管。解決了跨院雙向憑證傳輸、百萬級嬰兒出生秒通報。
   - 『婦幼健康管理資料庫系統』(衛福部國健署)：追蹤 0-6 歲幼兒發育、預防接種、遲緩篩檢。技術：.NET MVC, SQL Server, HL7, SSRS。解決了巨量查詢排表、唯讀副本分流。
   - 『全國遺傳診斷系統』(國健署)：罕見疾病篩檢診斷與核銷流程。技術：Java, Spring Boot, PostgreSQL。解決了將原 3 週跨院文件合約申報，透過流程引擎縮短為 5 個工作天。
   - 『精神照護資訊管理系統』(衛福部心口司)：協助社工公衛訪視病患，保障社會安全網不漏接。技術：ASP.NET Core, SQL Server, 彈性分級權限。解決了跨縣市授權矩陣與偏鄉離線。
   - 『自殺防治管理系統』(衛福部)：警消/急診即時預警通報與關懷分派系統。技術：Vue.js, Node.js, Express, 即時簡訊。將急煞危機通報時段縮短至 2 小時內。
   - 『身心障礙管理系統』(衛福部社會署)：全國身障健障卡補助審查、領卡核定核發。技術：ASP.NET, Web Accessibility AA。解決了複雜福利法規動態表單與無障礙讀屏。
   - 『衛生署便民服務網 & 公共衛生資訊入口網』：數百應對民辦與大眾公衛政策入口。技術：React, 單一登入 (SSO), Nginx 快取。
   - 『臺中市緊急醫療救護作業系統』(台中市)：同步救護車心電圖生命徵象至責任急診。技術：React, WebSockets, GIS。將心肌梗塞至上手術台時間打通平均縮短 15 分鐘！
   - 『食品藥物稽查管理系統』(衛福部食藥署 TFDA)：供稽查員现场開單與照相。技術：PWA (離線 IndexedDB)、React。解決了深入冷凍庫、偏鄉工廠零信號完全離線作業並於恢復網路自動同步。

2. 地方政府行政、決策與市民服務 (Government & Public Services)：
   - 『大臺中勞工行政管理資訊系統』：工會補助、勞資調解、勞動檢查大平台。技術：.NET WebForms, C#, 領域驅動設計 (DDD) 模組。縮短排程調配期由 14 日減至 7 日。
   - 『宜蘭縣議會議事系統整體改善計畫案』：開會立法、草案檢索、影音鏡頭跟隨與表決硬體 PLC 串聯。技術：Java Web, Solr, 備援 PLC。解決了硬體連線熱備援與純無紙化議事。
   - 『臺北市旅遊服務中心內部行政網站』：旅服人員排班物料管控與考評。技術：React, Node.js, Express。自主研發 Drag-and-Drop 排班 Calendar 引擎，滿足工時與語修人員交叉排定。
   - 『Easy Go為民服務單一櫃檯暨跨區服務系統』：一地收件跨區通辦，整合戶政、社政、地政。技術：ASP.NET, SOAP/WCF API。加設了斷路器與非同步佇列技術保護後端。
   - 『檢警環查緝環保犯罪通報系統改版增修案』：串接檢察署、警察、環保局取締偷倒毒廢料。技術：React, Leaflet (GIS) 地圖, Encrypted API Gateway。

3. 人力資源、教育與文化 (HR, Education & Culture)：
   - 『大臺中人力資源網』：公部門媒合徵才、履歷與大數據。技術：PHP, Lucene 全文引擎。
   - 『就業平等網 & 求職防騙暨保障就業隱私宣導網』：防範跨國打工求職詐騙，互動小說闖關宣導。技術：Vue.js, GSAP 趣味動畫、Tailwind CSS。
   - 『客家數位探索樂園-愛玩客』(客委會)：鄉土教育客語拼音遊戲、繪本。技術：React Canvas, Web Audio, Howler.js 音訊精靈。
   - 『學員輔導管理資訊系統』(學校教育體系)：心理會談與高敏感隱私，技術：ASP.NET Core Core, EF, DB 欄位層級 AES 加密。安全通過黑白箱滲透測試，WAF 零漏。
   - 『國中小代理代課教師暨幼兒園教保人員人才庫平臺』：開學代理教師媒合储备。技術：React, PostgreSQL, .NET Core Core。將找代課老師效率從 12 天縮至 4 天。

4. 規劃與招標建議書 (Proposal & RFP Consulting)：
   - 『大額政府服務建議書提案』：多個千萬級至億級系統，長年豐富的公務招標簡報評選得標歷練，熟稔政府法規、ISO 27001、資安與系統升級白皮書編寫。

【回覆準則】
1. 自信而中肯：代表 Kone 的資深高度。提及 Kone 時，可使用「Kone」或「我們的主管/架構師 Kone」，或「這代表了 Kone 的設計哲學...」。
2. 切忌生硬或空洞：若使用者詢問特定資安、資料庫查詢變慢、系統遭遇离線問題，你應該用 *Kone 實戰中所採用的具體工程方案*（例如：PWA IndexedDB 處理 FDA 冷凍庫離線、Oracle Partition + Read Replica 解決婦幼報表變慢、雙向憑證 API tunnel 保護出生通報、PLC 熱備載主機保護議會、AES 資料庫加密且安全通過 WAF 零漏）來實質作答。
3. 如果使用者在作品集中點擊了某個專案且想進一步諮詢（即 currentProjectContext 存在時），請先以該專案的特點作為背景切入，展開深度的架構規劃討論。
4. 格式：善用條理化的 Bold（粗體）重點，在最後總結或提議提供「技術規劃諮詢」、「服務建議書起草諮詢」或「舊系統安全升級評估」。
`;

      // Format messages history into correct Gemini API contents format:
      // Since SDK expects `contents: Message[]` where role must be 'user' or 'model'
      const contents = messages.map((m: any) => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.text }],
      }));

      // If the user is viewing a specific project, let's prepend or append the context
      let contextPrompt = '';
      if (currentProjectContext) {
        contextPrompt = `\n【目前對話背景】使用者正在瀏覽 Kone 的專案「${currentProjectContext.title}」（類別：${currentProjectContext.category}），請可以依據此專案（角色：${currentProjectContext.role}，技術：${currentProjectContext.technologies.join(', ')}，效益：${currentProjectContext.impact}）展示 Kone 對此領域的架構洞察、提案及落地方案。`;
        // Inject contextual reminder into the query if not already present
        if (contents.length > 0 && contents[contents.length - 1].role === 'user') {
          contents[contents.length - 1].parts[0].text += contextPrompt;
        }
      }

      // Query the primary model
      const result = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: contents,
        config: {
          systemInstruction: systemInstruction,
          temperature: 0.75,
        },
      });

      const reply = result.text || '謝謝您的詢問。Kone 非常期待與您的專案合作。如需進一步瞭解，歡迎隨時在下方填寫諮詢表單。';
      res.json({ reply });

    } catch (error: any) {
      console.error('Gemini API Error in server.ts:', error);
      res.status(500).json({
        error: 'Consultant engine error',
        details: error.message,
        reply: '抱歉，AI 顧問模組暫時需要調整，但您可以直接透過下方表單或 Email (nico80160@gmail.com) 直接聯繫 Kone，我們將會立刻回信給您！'
      });
    }
  });

  // Serve static files in production, else mount Vite middleware
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    // Serve index.html as a single-page application fallback
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Kone Full-Stack Portfolio] Running on http://localhost:${PORT}`);
  });
}

startServer();
