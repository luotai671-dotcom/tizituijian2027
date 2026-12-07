---
title: Shadowrocket（小火箭）iOS 下载、VLESS 订阅导入与 AI 分流教程（2027）
description: 2027 最新 iPhone / iPad 小火箭 Shadowrocket 完整教程：非大陆区 Apple ID 下载、VLESS 节点导入、连通性测试、全局/配置模式区别及 ChatGPT/Claude 分流规则。
---

# Shadowrocket（小火箭）iOS 完整使用教程（2027）

**Shadowrocket（俗称“小火箭”）** 是 iOS / iPadOS 上装机量最高、对 **VLESS** 与 IEPL/IPLC 专线支持最完善的代理客户端，同时也可在搭载 Apple Silicon（M 系列芯片）的 macOS 电脑上运行。

## 一、下载前准备（Apple ID 与正版获取）

1. **获取方式**：Shadowrocket 为 App Store 付费买断制应用（售价 `$2.99`），中国大陆区 App Store 已下架，需使用**美区、港区、日区或台区 Apple ID** 登录 App Store 搜索下载。
2. **防坑提醒**：切勿在浏览器点击来历不明的「免费企业签/破解版小火箭」，或登录他人提供的共享 Apple ID 到 iCloud（极易导致锁机风险）；如需登录共享账号，仅限在 **App Store 商店内** 切换，绝不登录系统「设置」中的 iCloud。

## 二、一键导入 VLESS 机场订阅

1. 登录您的机场官网面板（如[闪电鼠](/brands/shandianshu)、[大佬云](/brands/dalaoyun)或[环球梯](/brands/huanqiuti)）。
2. 点击「一键导入 Shadowrocket」；若无一键按钮，点击「复制订阅链接」。
3. 打开小火箭 → 点击右上角 `+` 号 → 类型选择 `Subscribe` → 在 `URL` 栏粘贴订阅链接 → 备注填写品牌名 → 点击右上角「完成」。
4. 开启「订阅自动更新」：进入小火箭底部「设置」→「订阅」→ 打开「打开时更新」与「自动后台更新」。

## 三、全局路由模式选择（关键）

在小火箭首页点击「全局路由」，共有四种模式：
- **配置（推荐日常使用）**：依据分流规则自动判断，国内网站（微信、支付宝、抖音、B站）直连，境外网站与 AI 工具走代理，既省电又不拖慢国内网速。
- **代理（全局）**：所有流量全部走机场节点，适合排查分流规则失效或特定海外 App 无法联网时临时切换。
- **直连**：所有流量不走代理，相当于暂时关闭分流。

## 四、针对 ChatGPT / Claude / Gemini 的小火箭配置技巧

- **锁定单一日本/新加坡/美国节点**：不要长期开启「延迟最低自动切换」，避免出口 IP 跳变触发 OpenAI / Anthropic 风控。
- **使用分流规则**：在「配置」页面下载支持 AI 分流的规则集（如 ACL4SSR / 机场自带规则），将 `OpenAI`、`Anthropic`、`Gemini` 策略组手动固定到单一低延迟节点。

## 五、iOS 端其他优质客户端对比

除了小火箭，iOS 端还有 **Stash**（支持 Clash YAML 规则无缝同步）、**Quantumult X（圈X）**、**Loon**、**Surge** 以及免费开源的 **Karing** / **Hiddify**，详情查看：[iOS / Android 手机端客户端大全 →](/clients/mobile)
