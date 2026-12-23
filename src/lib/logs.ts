import {TVersion} from "@/types/about-types.ts";


export const CHANGE_LOGS: Array<TVersion> = [
  {
    version: '1.1.6',
    date: '1151223',
    logs: [
      {type: 'new', text: '【全站】全新圖標。'},
    ]
  },
  {
    version: '1.1.5',
    date: '1151221',
    logs: [
      {type: 'new', text: '【回饋】加入上傳圖片功能。'},
      {type: 'info', text: '【全站】加入外觀套件 pigeon-daisyui-2.8.0。'},
    ]
  },
  {
    version: '1.1.4',
    date: '1151022',
    logs: [
      {type: 'info', text: '【全站】遷移多個 API 至 V3 版。'},
      {type: 'delete', text: '【全站】移除舊的檔案預覽頁面。'},
    ]
  },
  {
    version: '1.1.3',
    date: '1150929',
    logs: [
      {type: 'info', text: '【全站】改善關聯法條樣式。'},
    ]
  },
  {
    version: '1.1.2',
    date: '1150923',
    logs: [
      {type: 'new', text: '【全站】加入新的載入頁面。'},
      {type: 'info', text: '【全站】改善整體載入速度。'},
      {type: 'info', text: '【法規】關聯法規功能改用新版。'},
      {type: 'fix', text: '【全站】修復篩選元件無法使用的問題。'},
      {type: 'delete', text: '【全站】移除所有檔案關聯功能。'},
    ]
  },
  {
    version: '1.1.1',
    date: '1150818',
    logs: [
      {type: 'info', text: '【會員】更換登入、驗證相關 API。'},
      {type: 'fix', text: '【會員】修復註冊未能導向正確註冊頁面的問題。'},
    ]
  },
  {
    version: '1.1.0',
    date: '1150814',
    logs: [
      {type: 'info', text: '【全站】移除錯誤回報機制。'},
    ]
  },
  {
    version: '1.0.1',
    date: '1150331',
    logs: [
      {type: 'fix', text: '【測驗】修復測驗儲存後，作答選項與儲存結果不符合的問題。'},
    ]
  },
  {
    version: '1.0.0',
    date: '1150327',
    logs: [
      {type: 'new', text: '【全站】將所有功能從鴿手網站中遷移過來。'},
      {type: 'new', text: '【選擇題】【學生】出題加入「排除作答過的題目」及「只選曾作錯的題目」進階選項。'},
      {type: 'new', text: '【選擇題】【學生】現在單題作答也會儲存紀錄。'},
      {type: 'new', text: '【選擇題】【學生】加入作答紀錄瀏覽功能。'},
      {type: 'new', text: '【申論題】【學生】回答加入「公開」及「匿名」的選項。'},
      {type: 'info', text: '【申論題】【學生】回答格式改為純文字，並支援 MD 格式預覽。'},
      {type: 'info', text: '【申論題】【老師】對學生的作答紀錄加入評分及評語功能。'},
      {type: 'delete', text: '【申論題】【學生】移除按讚功能。'},
      {type: 'delete', text: '【測驗】【學生】之前的紀錄因格式不共通，無法續用，所有紀錄轉移至選擇題。'},
      {type: 'new', text: '【統計分析】【學生】加入作答統計、答題趨勢、AI 分析功能。'},
    ]
  }
]

export const APP_VER = CHANGE_LOGS[0].version;
export const UPDATE_AT = CHANGE_LOGS[0].date;