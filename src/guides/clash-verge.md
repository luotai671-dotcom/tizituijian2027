---
title: Clash Verge Rev 配置教程：Mihomo 内核、TUN 模式与分流规则详解
description: 2027 最新 Clash Verge Rev (Windows/macOS/Linux) 完整配置指南，涵盖 VLESS 订阅导入、TUN 模式接管终端流量及 AI 固定分流策略。
---

# Clash Verge Rev 配置与分流教程（2027）

**Clash Verge Rev** 是目前桌面端（Windows / macOS / Linux）最主流的开源代理客户端，内置 **Mihomo (Clash Meta)** 内核，原生支持本站全库 23 家机场所采用的 **VLESS** 协议。

## 一、为什么选择 Clash Verge Rev？

1. **内核先进**：原生支持 VLESS、XTLS-Reality、Hysteria 2 等现代协议。
2. **内存占用低**：基于 Tauri 架构，相比早期 Electron 客户端更轻快。
3. **分流与 TUN 模式完善**：支持规则分流（Rule）、全局（Global）以及虚拟网卡 TUN 模式。

## 二、标准配置流程

### 1. 导入 VLESS 订阅
- 在机场面板复制订阅 URL（例如在[闪电鼠](/brands/shandianshu)面板点击「复制订阅链接」）。
- 打开 Clash Verge Rev → 左侧「订阅 (Profiles)」→ 粘贴链接并点击「导入」。
- 若提示格式错误，确认机场官网是否提供了专门的 `Clash / Mihomo` 订阅格式。

### 2. 开启系统代理 vs TUN 模式
- **日常浏览器上网**：开启「系统代理 (System Proxy)」即可，国内网站走直连，境外网站自动走代理。
- **开发工具 / 桌面 AI 客户端 / 游戏**：终端（Git、npm、curl、Python）和部分桌面应用默认不走系统代理，此时需在设置中开启 **TUN 模式**（Windows 首次开启需授权安装虚拟网卡驱动）。

### 3. 规则模式（Rule）与固定节点
- 保持默认 **规则模式 (Rule)**，国内域名（如微信、淘宝、B站）直连，不消耗机场流量。
- 对于 ChatGPT / Claude / Gemini 等账号敏感服务，建议在代理策略组中**手动固定一个日本、新加坡或美国节点**，避免自动测速组来回切换 IP。

## 三、常见问题速查

- **打开系统代理后国内网页变慢？** 检查是否误选了「全局 (Global)」模式，请切回「规则 (Rule)」。
- **订阅更新失败？** 先关闭代理再点击更新订阅，或检查机场官网是否更换了备用订阅域名。更多排查见[故障排查手册](/guides/troubleshooting)。
