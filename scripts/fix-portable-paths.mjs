import fs from 'node:fs'
import path from 'node:path'

const distDir = path.resolve('.vitepress/dist')

function walkHtml(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name !== 'pagefind' && entry.name !== 'assets') {
        walkHtml(full, files)
      }
    } else if (entry.name.endsWith('.html')) {
      files.push(full)
    }
  }
  return files
}

function toRelHref(targetPath, prefix) {
  if (targetPath === '/') return `${prefix}index.html`
  if (targetPath.endsWith('/')) return `${prefix}${targetPath.slice(1)}index.html`
  if (/\.[a-z0-9]+$/i.test(targetPath)) return `${prefix}${targetPath.slice(1)}`
  return `${prefix}${targetPath.slice(1)}.html`
}

const htmlFiles = walkHtml(distDir)

for (const file of htmlFiles) {
  const relFromDist = path.relative(distDir, file).replace(/\\/g, '/')
  const depth = relFromDist.split('/').length - 1
  const prefix = depth === 0 ? './' : '../'.repeat(depth)

  let html = fs.readFileSync(file, 'utf8')

  // 1. Ensure stylesheets load cleanly under both file:// and http(s)://
  html = html.replace(/rel="preload stylesheet"/g, 'rel="stylesheet"')

  // 2. Rewrite root-relative /assets/ and /vp-icons.css to relative paths
  html = html.replace(/(href|src)="\/(assets\/[^"]+|vp-icons\.css)"/g, (_, attr, p) => {
    return `${attr}="${prefix}${p}"`
  })

  // 3. Rewrite internal navigation href="/..." (excluding // protocol-relative)
  html = html.replace(/href="\/(?!\/)([^"#?]*)([#?][^"]*)?"/g, (_, p, suffix = '') => {
    const clean = `/${p}`
    return `href="${toRelHref(clean, prefix)}${suffix}"`
  })

  // 4. Inject lightweight non-module fallback for file:// offline preview
  const fileFallback = `<script id="tz-file-fallback">if(location.protocol==="file:"){document.addEventListener("DOMContentLoaded",function(){document.querySelectorAll(".tz-hs-tab").forEach(function(btn){btn.addEventListener("click",function(){var key=btn.getAttribute("data-tab");document.querySelectorAll(".tz-hs-tab").forEach(function(b){b.classList.remove("active")});btn.classList.add("active");document.querySelectorAll(".tz-hs-item").forEach(function(li){li.style.display=(key==="ALL"||li.getAttribute("data-cat")===key)?"":"none"})})});document.querySelectorAll(".tz-promo-btn").forEach(function(btn){btn.addEventListener("click",function(){var txt=btn.textContent||"";var m=txt.match(/[a-zA-Z0-9]+/);if(m&&navigator.clipboard){navigator.clipboard.writeText(m[0])}var old=btn.textContent;btn.textContent="✓ 已复制!";setTimeout(function(){btn.textContent=old},1500)})});var lbLine="ALL",lbPrice=100,lbPromo=false,lbQ="";function applyLb(){document.querySelectorAll(".tz-brand-row").forEach(function(row){var ok=(lbLine==="ALL"||row.getAttribute("data-line")===lbLine)&&(Number(row.getAttribute("data-price"))<=lbPrice)&&(!lbPromo||row.getAttribute("data-promo")==="1")&&(!lbQ||(row.getAttribute("data-search")||"").indexOf(lbQ)!==-1);row.style.display=ok?"":"none"})}document.querySelectorAll("[data-line-filter]").forEach(function(b){b.addEventListener("click",function(){lbLine=b.getAttribute("data-line-filter");document.querySelectorAll("[data-line-filter]").forEach(function(x){x.classList.remove("active")});b.classList.add("active");applyLb()})});document.querySelectorAll("[data-price-filter]").forEach(function(b){b.addEventListener("click",function(){lbPrice=Number(b.getAttribute("data-price-filter"));document.querySelectorAll("[data-price-filter]").forEach(function(x){x.classList.remove("active")});b.classList.add("active");applyLb()})});var lbCb=document.querySelector(".tz-leaderboard input[type='checkbox']");if(lbCb){lbCb.addEventListener("change",function(){lbPromo=lbCb.checked;applyLb()})}var lbIn=document.querySelector(".tz-leaderboard input[type='search']");if(lbIn){lbIn.addEventListener("input",function(){lbQ=lbIn.value.trim().toLowerCase();applyLb()})};document.querySelectorAll(".VPNavBarMenuGroup .button").forEach(function(b){b.addEventListener("click",function(e){e.stopPropagation();var g=b.closest(".VPFlyout");if(g){var open=g.classList.contains("open");document.querySelectorAll(".VPFlyout.open").forEach(function(x){x.classList.remove("open")});if(!open)g.classList.add("open")}})});document.addEventListener("click",function(){document.querySelectorAll(".VPFlyout.open").forEach(function(x){x.classList.remove("open")})})})}</script>`
  if (!html.includes('id="tz-file-fallback"')) {
    html = html.replace('</body>', `${fileFallback}</body>`)
  }

  fs.writeFileSync(file, html, 'utf8')
}

// Sync .vitepress/dist to workspace root
fs.cpSync(distDir, '.', { recursive: true, force: true })
console.log(`Processed ${htmlFiles.length} HTML files for portable file:// & http(s):// support and synced to root.`)
