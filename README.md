# 2027 中国大陆 / 台湾 / 香港法定节假日、二十四节气与每日老黄历 ICS 订阅源

[简体中文](./README.md) · [繁體中文（台灣／香港版）](./README.zh-Hant.md)

> **零广告 · 自动更新 · 全天「空闲」不打扰会议日程 · 5 重公开权威源自动化 0 偏差核验**
>
> Verified 2027 Mainland China, Taiwan (ROC 116, 0 make-up workdays), and Hong Kong (17 General Holidays) RFC 5545 `.ics` calendar feeds, structured JSON schedules, 24 Solar Terms, and daily Chinese Almanac feeds maintained by **[腕上老黄历 / Huangli (huangli.wristtale.com)](https://huangli.wristtale.com)**.

[![在线订阅中心](https://img.shields.io/badge/在线订阅中心-huangli.wristtale.com%2Fsubscribe-B91C1C)](https://huangli.wristtale.com/subscribe)
[![繁體台灣香港版](https://img.shields.io/badge/繁體台灣／香港版-zh--hant%2Fsubscribe-B91C1C)](https://huangli.wristtale.com/zh-hant/subscribe)
[![2027 工作日计算器](https://img.shields.io/badge/含调休工作日计算器-date--calc-0F766E)](https://huangli.wristtale.com/date-calc)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

---

## 一、2027 全年一键订阅地址（推荐通过 URL 订阅自动更新）

> 建议在 Apple 日历 / Google Calendar / Outlook 中通过订阅链接添加（而非仅下载静态 `.ics` 导入），未来若官方临时调整补假或上线 2028 放假安排，日历客户端会自动同步更新。

| 日历源 | 内容说明 | HTTPS 订阅地址（Google 日历 / Outlook / 飞书） | Apple 日历一键订阅（`webcal://`） | 仓库本地镜像 |
|---|---|---|---|---|
| **中国大陆 2027 放假调休 + 24 节气** | 国办发明电〔2026〕10号（29 天放假 + 5 天补班）+ 24 节气 | `https://huangli.wristtale.com/ics/cn-holidays-2027.ics` | `webcal://huangli.wristtale.com/ics/cn-holidays-2027.ics` | [cn-holidays-2027.ics](./ics/cn-holidays-2027.ics) |
| **台湾 2027 国定假日（民国 116 年）+ 24 节气** | 人事行政总处 116 年办公日历表（**0 补班**、121 天休假、9 个连假）+ 24 节气 | `https://huangli.wristtale.com/ics/tw-holidays-2027.ics` | `webcal://huangli.wristtale.com/ics/tw-holidays-2027.ics` | [tw-holidays-2027.ics](./ics/tw-holidays-2027.ics) |
| **香港 2027 公众假期（17 日）+ 24 节气** | 香港政府 1823 官方 17 日公众假期 + 24 节气 | `https://huangli.wristtale.com/ics/hk-holidays-2027.ics` | `webcal://huangli.wristtale.com/ics/hk-holidays-2027.ics` | [hk-holidays-2027.ics](./ics/hk-holidays-2027.ics) |
| **2026/12–2027 每日农历与老黄历（简体）** | 396 天每日农历、干支、建除黄黑道与精选宜忌，事件附当日详情链接 | `https://huangli.wristtale.com/ics/lunar-almanac-2027-hans.ics` | `webcal://huangli.wristtale.com/ics/lunar-almanac-2027-hans.ics` | [lunar-almanac-2027-hans.ics](./ics/lunar-almanac-2027-hans.ics) |
| **2026/12–2027 每日農曆與農民曆（繁體）** | 396 天每日農曆、干支、黃黑道與宜忌速覽，附當日雙流派農民曆連結 | `https://huangli.wristtale.com/ics/lunar-almanac-2027-hant.ics` | `webcal://huangli.wristtale.com/ics/lunar-almanac-2027-hant.ics` | [lunar-almanac-2027-hant.ics](./ics/lunar-almanac-2027-hant.ics) |

---

## 二、5 重权威公开源自动化核验（0 偏差）

每次发布前均自动执行逐日交叉核验，任何 1 天或 1 条 RFC 5545 规范出错即阻断发布：

| 核验维度 | 公开权威参考源 | 2027 校验结果 |
|---|---|---|
| 公农历对照 & 24 节气 | 香港天文台官方 `T2027c.txt` | **365/365 天 · 24/24 节气 0 偏差** |
| 长期历法黄金基线 | 香港天文台 + 紫金山天文台 1900–2100 对照集 | **365/365 天 0 偏差** |
| 中国大陆放假调休 | 国务院办公厅《国办发明电〔2026〕10号》 | **29 天放假 + 5 天补班 完全一致** |
| 台湾国定假日 | 行政院人事行政总处 116 年办公日历表 | **全年 121 天休假 + 0 补班 完全一致** |
| 香港公众假期 | 香港政府 1823 官方 `tc.ics` | **17/17 日 逐日一致** |
| ICS 规范性 | CRLF、UTF-8 ≤ 75 字节折行、唯一 UID、`TRANSP:TRANSPARENT` | **5/5 份日历源全部通过** |

克隆本仓库后可零依赖本地复检所有 `.ics` 文件：

```bash
node scripts/verify-ics.mjs
```

---

## 三、开发者结构化 JSON 数据

仓库同时提供经核验的 [`data/2027-holidays.json`](./data/2027-holidays.json)，包含：
- `regions.CN.days`（34 条：29 天放假 + 5 天调休补班）
- `regions.TW.days`（24 条：民国 116 年国定假日与补假，0 补班）
- `regions.HK.days`（17 条：香港 2027 公众假期）
- `solarTerms2027`（24 条：精确到秒的 UTC+8 交节时刻）

---

## 四、如何订阅到手机与电脑日历？

- **iPhone / iPad / Mac（Apple 日历）**：在 Safari 打开 [在线订阅中心](https://huangli.wristtale.com/subscribe)，点对应日历的 **「一键订阅（Apple 日历）」** → 确认订阅，即自动同步至 iCloud 与 Apple Watch。
- **Google Calendar**：网页端左侧 **「其他日历」** 点 **`+`** → **「通过网址添加」** → 粘贴上方 `https://huangli.wristtale.com/ics/...` 链接。
- **Outlook**：日历视图 → **「添加日历」** → **「从 Web 订阅」** → 粘贴对应 `https://` 链接保存。

> **隐私与日程提示**：所有事件均设为全天透明（`TRANSP:TRANSPARENT`），在日历中默认显示为「空闲」，不会占用你的忙碌时段，也不影响会议邀约。

---

## 五、配套免费在线工具（零广告、纯静态秒开）

- [2027 日历一键订阅中心](https://huangli.wristtale.com/subscribe) · [繁體台灣／香港訂閱中心](https://huangli.wristtale.com/zh-hant/subscribe)
- [2027 中国大陆放假安排与拼假表](https://huangli.wristtale.com/holidays/2027) · [2027 台灣行事曆（民國 116 年）](https://huangli.wristtale.com/zh-hant/holidays/tw-2027) · [2027 香港公眾假期](https://huangli.wristtale.com/zh-hant/holidays/hk-2027)
- [日期天数与法定工作日计算器（含大陆调休 / 台湾 0 补班 / 香港假期）](https://huangli.wristtale.com/date-calc)
- [2027 二十四节气精确交节时刻表](https://huangli.wristtale.com/solar-terms/2027)
- [今日老黄历（《协纪辨方书》×《董公择日》双流派）](https://huangli.wristtale.com/today) · [今日十二时辰吉凶](https://huangli.wristtale.com/shichen) · [1900–2100 公历农历互转](https://huangli.wristtale.com/convert) · [2027 择吉分类](https://huangli.wristtale.com/jiri/2027)

---

## License

MIT License © 2026 [WristTale](https://wristtale.com) / [腕上老黄历](https://huangli.wristtale.com)。欢迎媒体、博客、Notion 与电子手帐模板创作者自由引用（注明来源链接即可）。
