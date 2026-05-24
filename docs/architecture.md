# DemoCodex0525 前端架構

目前專案採用 React + TypeScript + Vite，先完成餐廳網站前端體驗。後端 API 尚未納入本階段交付，未來若新增 .NET 8 專案，將依照 `AGENTS.md` 放置於 `src/backend`。

## 前端結構

- 首頁主要體驗位於 `src/frontend/src/App.tsx`。
- 菜單資料集中於 `src/frontend/src/services/menuItems.ts`。
- 營業資訊集中於 `src/frontend/src/services/restaurantHours.ts`。
- 菜單輪播元件位於 `src/frontend/src/features/menu/MenuCarousel.tsx`。
- 餐點視覺資產位於 `src/frontend/src/assets/dishes`，目前使用實際照片風格的方形 PNG，並在元件中以 `150 x 150` 顯示。

## 後端規劃

目前訂位表單是前端互動示意，尚未送出至 API。後續若加入 .NET 8 API，應補上訂位請求與回應契約、輸入驗證、服務層與測試。
