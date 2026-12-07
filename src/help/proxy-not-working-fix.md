---
title: 客户端已开启但软件不走代理｜系统代理冲突、TUN模式与终端环境变量排查
description: 明明打开了Clash或小火箭开关，为什么浏览器依然打不开Google、或者Cursor/Git/Telegram提示连不上？全面排查系统代理冲突、TUN模式与浏览器插件劫持。
howTo:
  - name: 检查是否开启了「系统代理」或「TUN 模式」
    text: 仅打开客户端主程序但不打开设置里的「系统代理」开关，流量不会进入代理端口；桌面 IDE 与终端还需开启 TUN 模式。
  - name: 清理浏览器冲突扩展与安全浏览器限制
    text: 停用浏览器内的旧代理插件（如 SwitchyOmega 残留、其他 VPN 扩展），并在设置中确认使用系统代理设置。
  - name: 核对独立软件（Telegram/终端）的代理端口或环境变量
    text: 若未开 TUN 模式，可在 Telegram 内手动填写本地 Mixed 端口（如 7897），或直接开启 Clash Verge Rev TUN 模式一键全接管。
faq:
  - q: 为什么 Clash Verge Rev 已经打开了，Chrome 却还是提示无法访问 Google？
    a: 第一，检查「设置」里的「系统代理 (System Proxy)」开关是否真的点亮了（只开软件没开系统代理等于没开）；第二，检查 Chrome 是否装了其他第三方 VPN 插件抢占了代理控制权。
  - q: 浏览器能上 Google，但 Telegram、Cursor、Git 和 Python 脚本不走代理怎么办？
    a: 这是最典型的「系统代理覆盖盲区」。这些软件默认不读取系统代理设置，直接在 Clash Verge Rev 中安装服务并开启「TUN 模式」，即可全盘接管无需逐个软件配置端口。
  - q: 国产浏览器（如 360、QQ、UC）开了代理还是打不开海外网站怎么办？
    a: 部分国产浏览器内置了云加速或独立代理配置。除了建议使用原生 Chrome / Edge / Firefox / Safari 外，在 Clash Verge Rev 中开启「TUN 模式」也能强制接管所有浏览器流量。
  - q: 怎么快速确认当前电脑的代理到底有没有生效？
    a: 打开浏览器访问海外测试页，或在 Clash Verge Rev 左侧点击「连接 (Connections)」，观察发起网页请求时面板里是否有实时连接记录以及走的是 DIRECT 还是节点名称。
---

<nav aria-label="breadcrumb" style="font-size:0.84rem;color:var(--vp-c-text-3);margin-bottom:0.75rem;">
  <a href="/">首页</a> &gt; <a href="/risks/">故障排查与站点服务</a> &gt; <span>客户端已开启但软件不走代理</span>
</nav>

# 客户端已开启但软件不走代理：系统代理冲突与 TUN 接管全排查

<div class="tz-disclosure">
  <strong>核心结论（TL;DR）：</strong> 客户端明明开着且节点测速也是绿的，但软件就是不走代理，95% 归因于三件事：<strong>1. 只开了软件没点亮「系统代理」开关；2. 浏览器扩展或第三方加速器劫持了代理设置；3. 你正在使用的桌面 IDE / 终端 / Telegram 默认不读系统代理，需要开启「TUN 模式」。</strong>
</div>

## 一、软件不走代理接管排查流程图（CSS/SVG）

<div class="tz-card" style="margin:1rem 0 1.5rem 0;overflow-x:auto;">
  <svg viewBox="0 0 740 150" style="width:100%;min-width:580px;height:auto;display:block;" aria-label="客户端开启但不走代理排查图">
    <rect x="10" y="25" width="165" height="95" rx="8" fill="#fef2f2" stroke="#DC2626" stroke-width="1.8"/>
    <text x="92" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#DC2626">软件不走代理</text>
    <text x="92" y="75" text-anchor="middle" font-size="10" fill="#7F1D1D">节点测速绿色正常</text>
    <text x="92" y="93" text-anchor="middle" font-size="10" fill="#7F1D1D">但浏览器/终端仍直连</text>

    <line x1="175" y1="72" x2="205" y2="72" stroke="#1E3A8A" stroke-width="1.8"/>
    <polygon points="205,68 213,72 205,76" fill="#1E3A8A"/>

    <rect x="213" y="25" width="175" height="95" rx="8" fill="var(--vp-c-bg-alt)" stroke="#1E3A8A" stroke-width="1.8"/>
    <text x="300" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#1E3A8A">1. 查浏览器与插件</text>
    <text x="300" y="75" text-anchor="middle" font-size="10" fill="var(--vp-c-text-2)">点亮「系统代理」开关</text>
    <text x="300" y="93" text-anchor="middle" font-size="10" fill="#D97706">停用 SwitchyOmega 等插件</text>

    <line x1="388" y1="72" x2="418" y2="72" stroke="#0F766E" stroke-width="1.8"/>
    <polygon points="418,68 426,72 418,76" fill="#0F766E"/>

    <rect x="426" y="25" width="300" height="95" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
    <text x="576" y="54" text-anchor="middle" font-size="12" font-weight="700" fill="#059669">2. 桌面软件与终端必开 TUN 模式</text>
    <text x="576" y="75" text-anchor="middle" font-size="10" fill="#065F46">安装服务并开启 TUN 虚拟网卡</text>
    <text x="576" y="93" text-anchor="middle" font-size="10" fill="#065F46">核对 Clash「连接 (Connections)」面板验证流量</text>
  </svg>
</div>

## 二、三步定位与修复清单（Step 1 – Step 3）

<div class="tz-steps-grid">
  <div class="tz-step-card">
    <div class="tz-step-num">STEP 01 · 确认开关与模式</div>
    <strong>点亮系统代理 + 选规则模式</strong>
    <p style="font-size:0.84rem;color:var(--vp-c-text-2);margin:0.4rem 0 0 0;">打开 Clash Verge Rev 的「设置」，确认「系统代理」已开启（Windows 系统设置→网络和 Internet→代理中应自动填入 <code>127.0.0.1:7897</code>）；代理页保持在「规则 (Rule)」。</p>
  </div>
  <div class="tz-step-card">
    <div class="tz-step-num">STEP 02 · 清理扩展与安全软件拦截</div>
    <strong>卸载冲突插件与关闭多余 VPN</strong>
    <p style="font-size:0.84rem;color:var(--vp-c-text-2);margin:0.4rem 0 0 0;">停用浏览器里以前装过的其他免费 VPN 扩展或 SwitchyOmega；如果同时开着某款游戏加速器，请先退出后再测试代理。</p>
  </div>
  <div class="tz-step-card">
    <div class="tz-step-num">STEP 03 · 终端与 IDE 开启 TUN</div>
    <strong>一劳永逸解决不走代理</strong>
    <p style="font-size:0.84rem;color:var(--vp-c-text-2);margin:0.4rem 0 0 0;">针对 Cursor、Git、Docker、npm 或 Telegram，安装系统服务并直接开启 <a href="/wiki/rules-and-tun-mode.html">TUN 模式</a>，通过客户端「连接」日志即可看到实时流量是否已走专线。</p>
  </div>
</div>

## 三、不同软件不走代理的常见症状对照表

<div class="tz-table-scroll">

| 不走代理的软件 | 常见原因 | 最快修复方式 |
| :--- | :--- | :--- |
| **Chrome / Edge 浏览器** | 没开「系统代理」或被其他扩展插件覆盖 | 打开客户端「系统代理」，停用浏览器代理扩展 |
| **Cursor / VS Code / 终端** | 命令行与 IDE 默认忽略系统 HTTP 代理 | 安装服务并开启 **TUN 模式** |
| **Telegram 桌面端** | 未开启 TUN 时需单独在 TG 设置代理 | 开启 TUN 模式，或在 TG 设置填入 `127.0.0.1` + SOCKS5 端口 |
| **iPhone 某 App 仍提示地区限制** | 开了代理但首页路由选了「直连」或未杀后台 | 全局路由切为「配置」，划掉该 App 后台后重开 |

</div>

## 四、高频常见问题（FAQ）

<details class="tz-faq-item" style="border:1px solid var(--vp-c-divider);border-radius:10px;padding:0.85rem 1rem;margin-bottom:0.65rem;" open>
  <summary style="font-weight:700;cursor:pointer;">为什么 Clash Verge Rev 已经打开了，Chrome 却还是提示无法访问 Google？</summary>
  <p style="margin:0.6rem 0 0 0;font-size:0.88rem;color:var(--vp-c-text-2);line-height:1.65;">第一，检查「设置」里的「系统代理 (System Proxy)」开关是否真的点亮了（只开软件没开系统代理等于没开）；第二，检查 Chrome 是否装了其他第三方 VPN 插件抢占了代理控制权。</p>
</details>

<details class="tz-faq-item" style="border:1px solid var(--vp-c-divider);border-radius:10px;padding:0.85rem 1rem;margin-bottom:0.65rem;">
  <summary style="font-weight:700;cursor:pointer;">浏览器能上 Google，但 Telegram、Cursor、Git 和 Python 脚本不走代理怎么办？</summary>
  <p style="margin:0.6rem 0 0 0;font-size:0.88rem;color:var(--vp-c-text-2);line-height:1.65;">这是最典型的「系统代理覆盖盲区」。这些软件默认不读取系统代理设置，直接在 Clash Verge Rev 中安装服务并开启「TUN 模式」，即可全盘接管无需逐个软件配置端口。</p>
</details>

<details class="tz-faq-item" style="border:1px solid var(--vp-c-divider);border-radius:10px;padding:0.85rem 1rem;margin-bottom:0.65rem;">
  <summary style="font-weight:700;cursor:pointer;">国产浏览器（如 360、QQ、UC）开了代理还是打不开海外网站怎么办？</summary>
  <p style="margin:0.6rem 0 0 0;font-size:0.88rem;color:var(--vp-c-text-2);line-height:1.65;">部分国产浏览器内置了云加速或独立代理配置。除了建议使用原生 Chrome / Edge / Firefox / Safari 外，在 Clash Verge Rev 中开启「TUN 模式」也能强制接管所有浏览器流量。</p>
</details>

<details class="tz-faq-item" style="border:1px solid var(--vp-c-divider);border-radius:10px;padding:0.85rem 1rem;">
  <summary style="font-weight:700;cursor:pointer;">怎么快速确认当前电脑的代理到底有没有生效？</summary>
  <p style="margin:0.6rem 0 0 0;font-size:0.88rem;color:var(--vp-c-text-2);line-height:1.65;">打开浏览器访问海外测试页，或在 Clash Verge Rev 左侧点击「连接 (Connections)」，观察发起网页请求时面板里是否有实时连接记录以及走的是 DIRECT 还是节点名称。</p>
</details>

## 五、相关专题延伸阅读

- [规则分流与 TUN 模式配置原理 →](/wiki/rules-and-tun-mode.html)
- [Clash Verge Rev 安装与配置教程 →](/wiki/clash-verge-tutorial.html)
- [ChatGPT / Claude / Gemini 终端与网页防风控网络设置 →](/wiki/ai-network-setup.html)
- [机场连不上 / 节点全部超时排查 →](/help/connection-timeout-fix.html)
