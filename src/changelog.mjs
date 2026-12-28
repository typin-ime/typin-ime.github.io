// 最新的放最上面。`date` 是 YYYY-MM-DD，還沒發布就寫 null。
export const releases = [
  { version: '0.1.1 Beta', date: '2026-12-29', url: 'https://github.com/typin-ime/typin/releases/tag/v0.1.1', groups: [
    ['修正', [
      '自動更新不再每次檢查都重新下載同樣的小檔案',
      '組字時按 Ctrl+A，在開始功能表、Windows 設定和傳統文字欄位也會全選',
      '在傳統文字欄位送出一句後，按 Win+/ 可以重新選字',
      '工作列的ㄅ圖示變細',
    ]],
  ] },
  { version: '0.1.0 Beta', date: '2026-12-28', url: 'https://github.com/typin-ime/typin/releases/tag/v0.1.0', groups: [
    ['第一個公開版本', [
      '整句選字，模型在電腦裡執行',
      '主題詞庫：動漫與遊戲、台灣地名與路名、流行語，也能匯入自己的',
      '表情符號、顏文字與快速片語',
      '中文大寫數字、日期與民國年',
      '鄰鍵容錯、模糊音與自動補聲調',
      '重新選字與中英混打',
      '學習紀錄可以逐筆刪除',
      '匯入新酷音、小麥注音、威注音與微軟注音的使用者詞庫',
    ]],
  ] },
];
