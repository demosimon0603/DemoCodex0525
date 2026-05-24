# AGENTS.md

本專案是一個餐廳網站，前端採用 React；後端預計採用 .NET 8，但目前階段先不納入後端實作。所有代理與開發者在修改本專案時，必須遵守本文件定義的架構、命名、測試、Git 與交付規範。

## 專案目標

- 建立可正式上線的餐廳網站。
- 提供清楚的餐廳品牌形象、菜單、營業資訊、訂位或聯絡入口。
- 前端需具備良好的使用者體驗、響應式版面與可維護的元件架構。
- 後端未來需提供穩定、安全、可測試的 .NET 8 API；目前階段先以前端網站為交付範圍。
- 每次修改都必須經過建置與單元測試驗證後，才能推送到 GitHub；初始 `main` 以外的後續變更必須開立 Pull Request。

## 目前階段

- 目前先不考慮後端，交付範圍以 React 前端網站為主。
- 前端需完成餐廳品牌形象、菜單、營業資訊、訂位或聯絡入口。
- 餐點與營業資訊可先集中於前端資料檔管理；待後端需求明確後，再新增 .NET 8 API。
- 在尚未建立後端專案前，推送與交付檢查不要求執行 `dotnet restore`、`dotnet build`、`dotnet test`。

## 技術架構

### 前端

- 使用 React。
- 建議使用 TypeScript。
- 建議使用 Vite 作為前端建置工具。
- 介面需採用元件化設計，避免把過多邏輯集中在單一頁面。
- API 呼叫需集中管理，不得散落在多個元件中重複實作。

### 後端

- 目前階段先不建立後端；以下規範僅在後續新增後端時適用。
- 使用 .NET 8。
- 建議使用 ASP.NET Core Web API。
- API 必須有明確的請求與回應契約。
- 商業邏輯不得直接寫在 Controller，需放在服務層或應用層。
- 資料存取需透過 Repository、DbContext 或明確的資料存取層集中管理。

### 建議目錄結構

```text
src/
  frontend/
    src/
      assets/
      components/
      features/
      hooks/
      pages/
      routes/
      services/
      styles/
      types/
  backend/
    Restaurant.Api/
    Restaurant.Application/
    Restaurant.Domain/
    Restaurant.Infrastructure/
tests/
  frontend/
  backend/
docs/
```

## 命名規則

### 通用規則

- 命名必須清楚表達用途，不得使用模糊縮寫，例如 `tmp`、`data1`、`obj`。
- 檔案、類別、方法、變數名稱需與業務語意一致。
- 英文命名使用完整單字，除非是業界通用縮寫，例如 `Id`、`Url`、`Api`、`Dto`。
- 避免使用過度泛用名稱，例如 `Manager`、`Helper`、`Common`，除非有明確責任邊界。

### React 命名

- React 元件使用 `PascalCase`，例如 `MenuCard.tsx`、`ReservationForm.tsx`。
- Hook 使用 `use` 開頭並採 `camelCase`，例如 `useRestaurantHours.ts`。
- 一般函式與變數使用 `camelCase`，例如 `formatMenuPrice`。
- TypeScript 型別與介面使用 `PascalCase`，例如 `MenuItem`、`ReservationRequest`。
- 功能資料夾使用 `kebab-case` 或既有專案慣例，並保持一致，例如 `menu-management`。
- CSS module 檔名需對應元件名稱，例如 `MenuCard.module.css`。

### .NET 8 命名

- 類別、record、enum、interface 使用 `PascalCase`。
- Interface 使用 `I` 前綴，例如 `IMenuService`。
- Method 使用 `PascalCase`，例如 `GetAvailableTablesAsync`。
- 區域變數與參數使用 `camelCase`。
- 非同步方法必須以 `Async` 結尾。
- DTO 使用明確後綴，例如 `CreateReservationRequest`、`MenuItemResponse`。
- Controller 使用複數資源命名，例如 `MenusController`、`ReservationsController`。
- 測試類別使用 `{TargetClassName}Tests`，例如 `MenuServiceTests`。
- 測試方法建議使用 `{MethodName}_{Scenario}_{ExpectedResult}`，例如 `CreateAsync_WhenTableUnavailable_ReturnsError`。

### API 命名

- REST endpoint 使用複數名詞與 `kebab-case`。
- 範例：

```text
GET    /api/menu-items
GET    /api/menu-items/{id}
POST   /api/reservations
GET    /api/restaurant-hours
```

- 請求與回應的 JSON 欄位使用 `camelCase`。
- HTTP status code 必須符合語意。

## Git 與 GitHub 流程

- 主要分支使用 `main`。
- 若 GitHub repository 尚未有任何資料，第一次推送必須先建立並推送 `main` 作為初始基準。
- 初始 `main` 建立完成後，後續每次修正、功能、重構或文件更新都必須建立新分支。
- 分支命名格式：

```text
codex/feature-short-description
codex/fix-short-description
codex/docs-short-description
codex/refactor-short-description
```

- 不得直接在 `main` 上提交功能修改。
- 例外：空 repository 的第一次初始化提交可直接建立於 `main`。
- 每次推送前必須確認：
  - 前端建置成功。
  - 若本次範圍包含後端，後端建置成功。
  - 前端單元測試成功。
  - 若本次範圍包含後端，後端單元測試成功。
  - Git 工作樹只包含本次任務相關變更。
- 初始 `main` 推送後可不開 Pull Request；後續分支推送到 GitHub 後，必須開立 Pull Request。
- Pull Request 標題需清楚描述變更目的。
- Pull Request 內容需包含：
  - 變更摘要。
  - 測試結果。
  - 風險或注意事項。
  - 相關 issue 或需求來源，如有。

## 建置與測試規範

### 前端建置與測試

常用指令依實際 package script 為準，建議至少提供：

```powershell
npm install
npm run build
npm test
```

若專案有 lint，也需執行：

```powershell
npm run lint
```

### 後端建置與測試

目前階段先不考慮後端，以下指令僅在後續建立 .NET 8 後端後適用：

建議指令：

```powershell
dotnet restore
dotnet build
dotnet test
```

### Pull Request 檢查門檻

目前前端-only 階段，Pull Request 前必須至少通過：

```powershell
npm run build
npm test
```

若專案有 lint，也必須通過：

```powershell
npm run lint
```

後續若本次變更包含後端，Pull Request 前必須至少通過：

```powershell
npm run build
npm test
dotnet build
dotnet test
```

若目前專案尚未建立前端或後端測試，必須在 Pull Request 中明確說明尚未建立的原因與後續補齊計畫。

## 程式品質

- 優先使用既有架構與慣例。
- 修改範圍需聚焦在本次任務，不做無關重構。
- 重複邏輯超過兩次時，需評估抽出共用函式、元件或服務。
- 錯誤處理需清楚，不得吞掉 exception。
- 使用者可見文字需一致且可維護，避免散落硬編碼。
- 密碼、API key、connection string 不得提交到 Git。
- 設定值需透過 environment variables、user secrets 或安全設定來源管理。

## 介面與使用者體驗規範

- 首頁必須直接呈現餐廳品牌、核心特色、主要餐點或用餐情境。
- 網站需支援 desktop、tablet、mobile。
- 必須提供清楚的導覽。
- 菜單頁需支援分類、價格與餐點描述。
- 訂位或聯絡流程需簡潔、明確。
- 視覺風格需符合餐廳定位，不使用與品牌無關的裝飾。
- 互動元件需具備 hover、focus、disabled 與 loading 狀態。
- 表單需有驗證訊息與可理解的錯誤提示。

## 安全規範

- 後端 API 必須驗證輸入資料。
- 不得信任前端傳入的價格、權限或狀態。
- CORS 設定需限制允許來源。
- 若有登入或後台管理功能，需使用安全的驗證與授權機制。
- 所有錯誤回應不得洩漏 stack trace 或敏感資訊。

## 文件規範

- 重要架構決策需記錄在 `docs/`。
- 新增環境變數時，需同步更新 README 或相關文件。
- API contract 變更需提供清楚說明。
- 若新增第三方服務，需記錄用途、設定方式與本機開發需求。
- 若後端尚未納入本次範圍，文件需明確說明目前為前端-only 階段。

## 代理工作守則

- 修改前先檢查 `git status`，避免覆蓋他人變更。
- 優先閱讀現有檔案與慣例，再進行修改。
- 修改檔案前需先說明即將修改的範圍。
- 不得回復或刪除使用者未要求移除的變更。
- 完成後需回報：
  - 修改了哪些檔案。
  - 執行了哪些建置與測試指令。
  - 是否已推送 GitHub。
  - 是否已建立 Pull Request。
- 若因缺少 GitHub remote、權限、環境工具或測試尚未建立而無法完成推送或驗證，需明確說明阻礙與下一步。

## 完成定義

一個任務只有在以下條件全部滿足時，才視為完成：

- 功能符合需求。
- 命名符合本文件規範。
- 前端建置成功。
- 若本次範圍包含後端，後端建置成功。
- 單元測試成功。
- 無明顯介面破版或互動錯誤。
- 無敏感資訊被提交。
- 空 repository 的第一次初始化提交已推送到 `main`；後續變更需提交到新分支。
- 分支或初始 `main` 已推送到 GitHub。
- 初始 `main` 推送可不建立 Pull Request；後續分支需建立 Pull Request 並附上測試結果。
