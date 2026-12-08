# 2027 台灣行事曆（民國 116 年 0 補班）、香港公眾假期、大陸調休與農民曆 ICS 日曆訂閱源

[繁體中文（台灣／香港）](./README.zh-Hant.md) · [简体中文](./README.md)

> **零廣告 · 自動更新 · 全天「有空」不影響會議邀請 · 5 重官方資料源自動化 0 偏差核驗**
>
> 由 **[腕上老黃曆（huangli.wristtale.com/zh-hant）](https://huangli.wristtale.com/zh-hant)** 維護，支援 **Apple 日曆（iPhone / Mac / Apple Watch）**、**Google Calendar** 與 **Outlook**。

[![2027 台灣香港訂閱中心](https://img.shields.io/badge/線上訂閱中心-huangli.wristtale.com%2Fzh--hant%2Fsubscribe-B91C1C)](https://huangli.wristtale.com/zh-hant/subscribe)
[![2027 台灣行事曆](https://img.shields.io/badge/2027_台灣行事曆-民國116年_0補班-0F766E)](https://huangli.wristtale.com/zh-hant/holidays/tw-2027)
[![台灣工作日計算機](https://img.shields.io/badge/工作日與連假倒數計算機-date--calc-B91C1C)](https://huangli.wristtale.com/zh-hant/date-calc)

---

## 一、2027 一鍵訂閱連結

| 日曆源 | 收錄內容 | HTTPS 訂閱網址（Google 日曆 / Outlook） | Apple 日曆一鍵訂閱（`webcal://`） | 倉庫備份檔 |
|---|---|---|---|---|
| **2027 台灣國定假日（民國 116 年）+ 24 節氣** | 行政院人事行政總處 116 年辦公日曆表（**全年 121 天休假、9 個連假、0 補班**）+ 24 節氣 | `https://huangli.wristtale.com/ics/tw-holidays-2027.ics` | `webcal://huangli.wristtale.com/ics/tw-holidays-2027.ics` | [tw-holidays-2027.ics](./ics/tw-holidays-2027.ics) |
| **2027 香港公眾假期（17 日）+ 24 節氣** | 與香港政府 1823 官方 `tc.ics` 17 日公眾假期逐日一致 + 24 節氣 | `https://huangli.wristtale.com/ics/hk-holidays-2027.ics` | `webcal://huangli.wristtale.com/ics/hk-holidays-2027.ics` | [hk-holidays-2027.ics](./ics/hk-holidays-2027.ics) |
| **2026/12–2027 每日農曆與農民曆（繁體）** | 396 天每日農曆、干支、建除黃黑道與宜忌速覽，點擊事件連結直達雙流派完整農民曆 | `https://huangli.wristtale.com/ics/lunar-almanac-2027-hant.ics` | `webcal://huangli.wristtale.com/ics/lunar-almanac-2027-hant.ics` | [lunar-almanac-2027-hant.ics](./ics/lunar-almanac-2027-hant.ics) |
| **2027 中國大陸法定假日與調休補班 + 24 節氣** | 國辦發明電〔2026〕10 號（29 天放假 + 5 天補班）+ 24 節氣 | `https://huangli.wristtale.com/ics/cn-holidays-2027.ics` | `webcal://huangli.wristtale.com/ics/cn-holidays-2027.ics` | [cn-holidays-2027.ics](./ics/cn-holidays-2027.ics) |

---

## 二、資料準確度保證

所有 `.ics` 與 [`data/2027-holidays.json`](./data/2027-holidays.json) 均於發布前自動通過以下核驗（0 偏差）：
- **香港天文台 `T2027c.txt`**：365/365 天農曆與 24/24 節氣日期 100% 一致；
- **行政院人事行政總處 116 年辦公日曆表**：台灣 2027 全年 121 天休假、0 補班完全一致；
- **香港政府 1823 官方 `tc.ics`**：17/17 日銀行公眾假期完全一致；
- **國務院辦公廳《國辦發明電〔2026〕10 號》**：29 天放假 + 5 天補班完全一致；
- **RFC 5545 格式驗證**：所有事件皆為透明全天事件（`TRANSP:TRANSPARENT`，預設顯示「有空」），可在本機執行 `node scripts/verify-ics.mjs` 自行復核。

---

## 三、相關免費線上工具（免註冊、零廣告）

- [2027 台灣／香港日曆訂閱中心（含圖文步驟）](https://huangli.wristtale.com/zh-hant/subscribe)
- [2027 台灣行事曆（民國 116 年連假與請假攻略）](https://huangli.wristtale.com/zh-hant/holidays/tw-2027)
- [2027 香港公眾假期（17 日對照表）](https://huangli.wristtale.com/zh-hant/holidays/hk-2027)
- [日期天數與台灣工作日計算機（含 2027 連假倒數）](https://huangli.wristtale.com/zh-hant/date-calc)
- [今日農民曆／通勝（協紀辨方書 × 董公擇日）](https://huangli.wristtale.com/zh-hant/today) · [今日吉時查詢](https://huangli.wristtale.com/zh-hant/jishi) · [國曆轉農曆（1900–2100）](https://huangli.wristtale.com/zh-hant/convert) · [2027 擇吉好日子（結婚／入厝／交車／理髮）](https://huangli.wristtale.com/zh-hant/jiri/2027)

## License

MIT License © 2026 [WristTale](https://wristtale.com) / [腕上老黃曆](https://huangli.wristtale.com/zh-hant)
