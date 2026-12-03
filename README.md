# DSA Studio

結合**互動動畫視覺化**、**結構化演算法筆記**與 **Python / C++ 雙語手寫練習**的資料結構與演算法知識庫（Harbor 專案級別：公開級，部署於 Cloudflare Workers Static Assets）。

## 特色

- **每個主題皆附互動動畫**：支援播放／暫停、單步前後（鍵盤 `←` / `→`）、倍速、時間軸拖曳與偽碼同步高亮。
- **觀念筆記 + 辨識訊號 + 常見坑**：以 VitePress 建置，支援深淺色主題、手機閱讀、本地搜尋與 Python / C++ 程式碼分頁對照。
- **可反覆重刷的雙語手寫區**：每個主題提供 `skeleton`、`solution`、`reference` 與邊界單元測試；CI 驗證 `reference`，本機練習測 `solution`。
- **AI 蘇格拉底／教練模式**：定義於 `AGENTS.md`，練習時只給提示與反例，不直接劇透完整解答。

## 快速開始

```bash
# 安裝依賴
npm install

# 啟動本機筆記與互動動畫網站
npm run dev

# 執行完整驗證（型別檢查 + 動畫引擎測試 + Python/C++ 參考解測試 + 靜態建置）
npm run check
```

## 本機手寫與重刷流程

```bash
# 1. 將某主題的 solution 重置為空白骨架
npm run practice:reset -- sorting/quick-sort

# 2. 編輯 practice/sorting/quick-sort/python/solution.py 或 cpp/solution.hpp

# 3. 驗證自己的手寫實作
npm run test:py:practice -- sorting/quick-sort
npm run test:cpp:practice -- sorting/quick-sort
```

## 專案文件

- [`docs/01-project-plan.md`](docs/01-project-plan.md)：專案目標、範圍與分期規劃
- [`docs/03-system-design.md`](docs/03-system-design.md)：系統架構、零月費評估、安全與效能驗收指標
- [`AGENTS.md`](AGENTS.md)：Harbor 共用規範與 AI 教練模式規則
