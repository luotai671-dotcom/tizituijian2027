---
title: 规则分流与TUN模式配置原理｜为什么开了代理Cursor和终端仍连不上？
description: 彻底搞懂代理客户端两大核心机制：Rule规则分流（国内外自动分流省流量）与TUN虚拟网卡模式（解决终端Git、npm、Docker与Cursor/Claude桌面端不走代理的问题）。
howTo:
  - name: 保持客户端代理模式为规则模式（Rule）
    text: 在 Clash Verge Rev 或小火箭中选用规则/配置模式，确保微信、淘宝、B站等国内流量走 DIRECT 直连，海外流量走 PROXY 专线。
  - name: 为 AI 与流媒体配置独立策略组
    text: 将 OpenAI/Claude 策略组手动锁定在单一美国/日本/新加坡节点，避免自动切换导致 IP 漂移。
  - name: 开发者与桌面 AI 用户开启 TUN 模式
    text: 在 Clash Verge Rev 设置中安装服务并开启 TUN 模式，接管不读取系统代理的终端命令行与桌面端应用。
faq:
  - q: 为什么浏览器能打开 Google 和 ChatGPT，但终端里的 Git、curl、npm 或 Cursor 却报错超时？
    a: 因为 Windows 和 macOS 的「系统代理（HTTP/SOCKS5）」只对浏览器和少数支持读取系统代理的软件生效；终端命令行和许多桌面编程工具默认直连，必须开启「TUN 模式（虚拟网卡模式）」才能在网络层全盘接管。
  - q: 开启 TUN 模式后，国内微信、网银和游戏也会走机场流量吗？
    a: 不会！TUN 模式只是把流量“捕获”进 Clash 内核，真正决定走直连还是走代理的依然是你选中的「规则 (Rule)」模式。国内 IP 和域名依然走直连，不会浪费流量，但竞技类国内网游建议临时关闭或加规则绕过。
  - q: 系统代理和 TUN 模式可以同时开着吗？
    a: 在 Clash Verge Rev 中通常建议二选一：纯浏览网页开「系统代理」更省资源；需要跑终端、Docker 或 Cursor/Claude Desktop 时开启「TUN 模式」并关闭系统代理即可，同时开一般也不冲突但开 TUN 已全覆盖。
  - q: Windows 开启 TUN 模式提示权限不足或开启失败怎么办？
    a: 请先在 Clash Verge Rev 设置中点击「服务模式 (Service Mode)」右侧的盾牌图标安装系统服务并重启客户端，或以管理员身份运行一次客户端。
---

<nav aria-label="breadcrumb" style="font-size:0.84rem;color:var(--vp-c-text-3);margin-bottom:0.75rem;">
  <a href="/">首页</a> &gt; <a href="/tech/">协议、线路与客户端教程</a> &gt; <span>规则分流与 TUN 模式配置原理</span>
</nav>

# 规则分流与 TUN 模式配置原理：打通浏览器与终端开发工具的最后一公里

<div class="tz-disclosure">
  <strong>核心结论（TL;DR）：</strong> 很多新手只知道打开客户端的「系统代理」，结果发现网页能上、<strong>Cursor / Claude Code / Git / Docker 却全部连接超时</strong>。原因很简单：<strong>「系统代理」只管浏览器，「TUN 虚拟网卡模式」才能管住所有终端和桌面软件</strong>；而只要保持客户端处于<strong>「规则模式 (Rule)」</strong>，开启 TUN 模式同样能实现国内直连、国外走专线。
</div>

## 一、系统代理 vs TUN 虚拟网卡模式流量路径图（CSS/SVG）

<div class="tz-card" style="margin:1rem 0 1.5rem 0;overflow-x:auto;">
  <svg viewBox="0 0 760 185" style="width:100%;min-width:600px;height:auto;display:block;" aria-label="系统代理与TUN模式工作原理对比图">
    <!-- Row 1: Browser -->
    <rect x="10" y="22" width="145" height="60" rx="8" fill="var(--vp-c-bg-alt)" stroke="#1E3A8A" stroke-width="1.8"/>
    <text x="82" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Chrome / Edge</text>
    <text x="82" y="66" text-anchor="middle" font-size="10" fill="var(--vp-c-text-2)">遵守系统代理设置</text>

    <line x1="155" y1="52" x2="230" y2="52" stroke="#1E3A8A" stroke-width="2"/>
    <polygon points="230,48 238,52 230,56" fill="#1E3A8A"/>

    <rect x="238" y="22" width="160" height="60" rx="8" fill="#eff6ff" stroke="#1E3A8A" stroke-width="1.8"/>
    <text x="318" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="#1E3A8A">系统代理端口 (7897)</text>
    <text x="318" y="66" text-anchor="middle" font-size="10" fill="#334155">HTTP / SOCKS5 转发</text>

    <!-- Row 2: Terminal/Cursor -->
    <rect x="10" y="108" width="145" height="60" rx="8" fill="var(--vp-c-bg-alt)" stroke="#0F766E" stroke-width="1.8"/>
    <text x="82" y="134" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Cursor / Git / 终端</text>
    <text x="82" y="152" text-anchor="middle" font-size="10" fill="#D97706">默认无视系统代理</text>

    <line x1="155" y1="138" x2="230" y2="138" stroke="#0F766E" stroke-width="2.2"/>
    <polygon points="230,134 238,138 230,142" fill="#0F766E"/>

    <rect x="238" y="108" width="160" height="60" rx="8" fill="#ecfdf5" stroke="#0F766E" stroke-width="2"/>
    <text x="318" y="134" text-anchor="middle" font-size="12" font-weight="700" fill="#0F766E">TUN 虚拟网卡层</text>
    <text x="318" y="152" text-anchor="middle" font-size="10" fill="#065F46">全系统 IP 包无死角接管</text>

    <!-- Merge to Rule Engine -->
    <line x1="398" y1="52" x2="455" y2="95" stroke="#1E3A8A" stroke-width="1.8"/>
    <line x1="398" y1="138" x2="455" y2="95" stroke="#0F766E" stroke-width="1.8"/>

    <rect x="455" y="55" width="145" height="80" rx="10" fill="var(--vp-c-bg-alt)" stroke="#1E3A8A" stroke-width="2"/>
    <text x="527" y="85" text-anchor="middle" font-size="12" font-weight="700" fill="#1E3A8A">Rule 分流引擎</text>
    <text x="527" y="105" text-anchor="middle" font-size="10" fill="#059669">国内 IP/域名 → DIRECT</text>
    <text x="527" y="121" text-anchor="middle" font-size="10" fill="#1E3A8A">海外域名 → IEPL专线</text>

    <line x1="600" y1="95" x2="640" y2="95" stroke="#059669" stroke-width="2"/>
    <polygon points="640,91 648,95 640,99" fill="#059669"/>
    <text x="698" y="99" text-anchor="middle" font-size="11" font-weight="700" fill="#059669">精准出网</text>
  </svg>
</div>

## 二、正确配置分流与 TUN 模式的三步操作（Step 1 – Step 3）

<div class="tz-steps-grid">
  <div class="tz-step-card">
    <div class="tz-step-num">STEP 01 · 确认规则模式</div>
    <strong>切勿误选「全局 (Global)」</strong>
    <p style="font-size:0.84rem;color:var(--vp-c-text-2);margin:0.4rem 0 0 0;">打开 Clash Verge Rev 的「代理」页，确保顶部选中 <strong>规则 (Rule)</strong>，国内流量才会自动走 DIRECT 直连。</p>
  </div>
  <div class="tz-step-card">
    <div class="tz-step-num">STEP 02 · 安装服务并开 TUN</div>
    <strong>一键打通终端与 IDE</strong>
    <p style="font-size:0.84rem;color:var(--vp-c-text-2);margin:0.4rem 0 0 0;">进入「设置」，先安装并启用「服务模式 (Service Mode)」，再打开「TUN 模式」开关即可让 Cursor / Git / Python 正常联网。</p>
  </div>
  <div class="tz-step-card">
    <div class="tz-step-num">STEP 03 · 策略组防漂移</div>
    <strong>AI 分组锁定单节点</strong>
    <p style="font-size:0.84rem;color:var(--vp-c-text-2);margin:0.4rem 0 0 0;">在订阅策略组中，将 AI/OpenAI 分组固定在单一日本/新加坡/美国节点，不要开自动测速乱跳。</p>
  </div>
</div>

## 三、常见代理模式与接管能力对照表

<div class="tz-table-scroll">

| 模式 / 开关名称 | 接管范围 | 国内网速与流量消耗 | 适用场景 |
| :--- | :--- | :--- | :--- |
| **系统代理 + 规则 (Rule)** | Chrome / Edge / 支持系统代理的软件 | 国内直连，**不耗机场流量** | 纯浏览器查资料、看 YouTube |
| **TUN 模式 + 规则 (Rule)** | **全系统所有软件、终端与游戏** | 国内直连，**不耗机场流量** | **Cursor / Claude Code / Git / Docker 必备** |
| **全局模式 (Global)** | 所有软件全部强行走同一代理节点 | 国内网站变慢且**白白耗流量** | 仅用于临时排查分流规则失效 |

</div>

## 四、高频常见问题（FAQ）

<details class="tz-faq-item" style="border:1px solid var(--vp-c-divider);border-radius:10px;padding:0.85rem 1rem;margin-bottom:0.65rem;" open>
  <summary style="font-weight:700;cursor:pointer;">为什么浏览器能打开 Google 和 ChatGPT，但终端里的 Git、curl、npm 或 Cursor 却报错超时？</summary>
  <p style="margin:0.6rem 0 0 0;font-size:0.88rem;color:var(--vp-c-text-2);line-height:1.65;">因为 Windows 和 macOS 的「系统代理（HTTP/SOCKS5）」只对浏览器和少数支持读取系统代理的软件生效；终端命令行和许多桌面编程工具默认直连，必须开启「TUN 模式（虚拟网卡模式）」才能在网络层全盘接管。</p>
</details>

<details class="tz-faq-item" style="border:1px solid var(--vp-c-divider);border-radius:10px;padding:0.85rem 1rem;margin-bottom:0.65rem;">
  <summary style="font-weight:700;cursor:pointer;">开启 TUN 模式后，国内微信、网银和游戏也会走机场流量吗？</summary>
  <p style="margin:0.6rem 0 0 0;font-size:0.88rem;color:var(--vp-c-text-2);line-height:1.65;">不会！TUN 模式只是把流量“捕获”进 Clash 内核，真正决定走直连还是走代理的依然是你选中的「规则 (Rule)」模式。国内 IP 和域名依然走直连，不会浪费流量，但竞技类国内网游建议临时关闭或加规则绕过。</p>
</details>

<details class="tz-faq-item" style="border:1px solid var(--vp-c-divider);border-radius:10px;padding:0.85rem 1rem;margin-bottom:0.65rem;">
  <summary style="font-weight:700;cursor:pointer;">系统代理和 TUN 模式可以同时开着吗？</summary>
  <p style="margin:0.6rem 0 0 0;font-size:0.88rem;color:var(--vp-c-text-2);line-height:1.65;">在 Clash Verge Rev 中通常建议二选一：纯浏览网页开「系统代理」更省资源；需要跑终端、Docker 或 Cursor/Claude Desktop 时开启「TUN 模式」并关闭系统代理即可，同时开一般也不冲突但开 TUN 已全覆盖。</p>
</details>

<details class="tz-faq-item" style="border:1px solid var(--vp-c-divider);border-radius:10px;padding:0.85rem 1rem;">
  <summary style="font-weight:700;cursor:pointer;">Windows 开启 TUN 模式提示权限不足或开启失败怎么办？</summary>
  <p style="margin:0.6rem 0 0 0;font-size:0.88rem;color:var(--vp-c-text-2);line-height:1.65;">请先在 Clash Verge Rev 设置中点击「服务模式 (Service Mode)」右侧的盾牌图标安装系统服务并重启客户端，或以管理员身份运行一次客户端。</p>
</details>

## 五、相关专题延伸阅读

- [Clash Verge Rev 安装与配置教程 →](/wiki/clash-verge-tutorial.html)
- [ChatGPT / Claude / Gemini 终端与网页防风控网络设置 →](/wiki/ai-network-setup.html)
- [订阅链接是什么及如何转换 →](/wiki/subscription-guide.html)
- [AI 工具专用机场推荐 →](/tags/ai-jichang.html)
