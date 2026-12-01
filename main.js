/* fuyun_tools — 官网脚本
   1) 中英切换（?lang / localStorage / 浏览器语言）
   2) 导航滚动描边
   3) 克制的滚动淡入
*/

const I18N = {
  zh: {
    nav_features: '能力',
    nav_interface: '界面',
    nav_shortcuts: '快捷键',
    nav_specs: '规格',
    nav_download: '下载',

    hero_eyebrow: 'Windows 10 / 11 · 本地优先 · GPL-2.0',
    hero_title: '把 Windows 变成<br>一台键盘优先的机器',
    hero_lede: '七个高频动作，一套快捷键。剪贴板、AI 划词、截图 OCR、录屏、投屏、启动器、文档管理——收进一个 30 MB 的托盘应用。',
    hero_download: '下载 Windows 版',
    hero_source: '查看源码',
    hero_meta: '30 MB · 无需账号 · 数据不出本机 · 覆盖安装保留配置',
    hero_caption: '设置中心 · 三栏结构，所有能力一屏可达',

    why_title: '为什么用它',
    why_1_title: '一次按键，而不是七次点击',
    why_1_desc: '每个能力都有全局快捷键，从任何窗口直接唤起，手指不用离开键盘。',
    why_2_title: '全部本地，没有账号',
    why_2_desc: '剪贴板、文档索引、OCR 都在本机处理。不注册、不订阅、不上传。',
    why_3_title: '按需启用，不打扰系统',
    why_3_desc: '功能默认关闭，用哪个开哪个；关掉的入口不会占用快捷键或后台资源。',

    cap_title: '七项能力',
    cap_1_title: '文字剪贴板',
    cap_1_desc: '三层去重、分类置顶、容量保护。选中条目按 T 翻译、E 解释，结果可一键回写。',
    cap_2_title: '图片剪贴板',
    cap_2_desc: '异步缩略图、磁盘配额、全屏预览，拖拽即可批量导入。',
    cap_3_title: '截图与 OCR',
    cap_3_desc: '区域 / 长截图、几何标注与马赛克、取色器，双引擎离线 OCR。',
    cap_4_title: '屏幕录制',
    cap_4_desc: 'WGC 采集 + WASAPI 音轨，多显示器选择，悬浮胶囊随时暂停。',
    cap_5_title: '手机投屏',
    cap_5_kbd: '设置开启',
    cap_5_desc: 'USB 或 WiFi 直连，反向控制、独立应用投屏、息屏投屏。',
    cap_6_title: '应用启动器',
    cap_6_desc: '全盘扫描 + 模糊搜索，回车即开；支持自定义命令与分类。',
    cap_7_title: '文档管理',
    cap_7_desc: '索引与仓库双模式，FTS5 全文检索，标签治理与批量打标。',
    cap_more_kbd: '还有',
    cap_more_title: '备份、主题、自定义命令',
    cap_more_desc: '设置与历史可整体导出恢复；深浅主题跟随系统；启动器支持自定义命令。',

    ui_title: '界面',
    ui_lede: '所有窗口共用一套视觉语言：中性灰阶、1px 发丝线、墨色主按钮。没有毛玻璃，没有渐变。',
    ui_caption: '设置项行式排布：标签在左，控件右对齐，说明写在标签下方',
    ui_d1_title: '深浅两套主题',
    ui_d1_desc: '跟随系统或手动固定；切换即时生效，不需要重启任何窗口。',
    ui_d2_title: '键盘可达',
    ui_d2_desc: '统一的焦点环、完整的 Tab 顺序，所有操作都能只用键盘完成。',

    sc_title: '快捷键',
    sc_lede: '默认值如下，全部可以在设置中重新绑定。',
    sc_1: '文字剪贴板',
    sc_2: '图片剪贴板',
    sc_3: '截图与标注',
    sc_4: '文档管理',
    sc_5: '开始 / 停止录屏',
    sc_6: '应用启动器',

    spec_title: '规格',
    spec_os_k: '系统',
    spec_os_v: 'Windows 10 1809+ / Windows 11（64 位）',
    spec_size_k: '安装体积',
    spec_size_v: '安装包 31 MB，安装后约 120 MB（含 OCR 模型）',
    spec_stack_k: '技术栈',
    spec_data_k: '数据位置',
    spec_data_v: '全部保存在本机；覆盖安装与升级不会清除历史',
    spec_net_k: '联网行为',
    spec_net_v: '仅在你主动使用 AI 或检查更新时联网',
    spec_license_k: '许可',

    cta_title: '现在下载',
    cta_desc: '免费开源，无广告、无账号、无订阅。',
    cta_download: '下载 Windows 版',
    cta_gitee: 'Gitee 镜像',

    footer_releases: '版本记录',
    footer_issues: '问题反馈',
    footer_video: '演示视频'
  },

  en: {
    nav_features: 'Capabilities',
    nav_interface: 'Interface',
    nav_shortcuts: 'Shortcuts',
    nav_specs: 'Specs',
    nav_download: 'Download',

    hero_eyebrow: 'Windows 10 / 11 · Local-first · GPL-2.0',
    hero_title: 'Turn Windows into<br>a keyboard-first machine',
    hero_lede: 'Seven high-frequency actions, one set of shortcuts. Clipboard, AI selection, screenshot OCR, recording, mirroring, launcher and documents — in a 30 MB tray app.',
    hero_download: 'Download for Windows',
    hero_source: 'View source',
    hero_meta: '30 MB · No account · Data stays local · Upgrades keep your settings',
    hero_caption: 'Settings · three columns, every capability one shortcut away',

    why_title: 'Why it exists',
    why_1_title: 'One key, not seven clicks',
    why_1_desc: 'Every capability has a global shortcut. Call it from any window without leaving the keyboard.',
    why_2_title: 'All local, no account',
    why_2_desc: 'Clipboard, document index and OCR run on your machine. No sign-up, no subscription, no upload.',
    why_3_title: 'Off until you need it',
    why_3_desc: 'Features are opt-in. Disabled entries never take a shortcut or a background process.',

    cap_title: 'Seven capabilities',
    cap_1_title: 'Text clipboard',
    cap_1_desc: 'Layered dedupe, pinning and quota protection. Press T to translate or E to explain, then write the result back.',
    cap_2_title: 'Image clipboard',
    cap_2_desc: 'Async thumbnails, disk quota, full-screen preview, drag to import in bulk.',
    cap_3_title: 'Screenshot & OCR',
    cap_3_desc: 'Region or long capture, shapes and mosaic, color picker, dual offline OCR engines.',
    cap_4_title: 'Screen recording',
    cap_4_desc: 'WGC capture with WASAPI audio, monitor selection, a floating capsule to pause anytime.',
    cap_5_title: 'Phone mirroring',
    cap_5_kbd: 'Enable in settings',
    cap_5_desc: 'Connect over USB or WiFi with reverse control, per-app mirroring and screen-off mode.',
    cap_6_title: 'App launcher',
    cap_6_desc: 'Full-disk scan and fuzzy search; hit Enter to launch. Custom commands and groups.',
    cap_7_title: 'Documents',
    cap_7_desc: 'Index and repository modes, FTS5 full-text search, tags and bulk labelling.',
    cap_more_kbd: 'Also',
    cap_more_title: 'Backups, themes, custom commands',
    cap_more_desc: 'Export and restore settings with history, follow the system theme, and extend the launcher with your own commands.',

    ui_title: 'Interface',
    ui_lede: 'Every window shares one visual language: neutral grays, 1px hairlines, ink primary buttons. No frosted glass, no gradients.',
    ui_caption: 'Settings rows: label on the left, control aligned right, hint under the label',
    ui_d1_title: 'Light and dark',
    ui_d1_desc: 'Follow the system or pin a theme; it applies instantly without restarting any window.',
    ui_d2_title: 'Keyboard reachable',
    ui_d2_desc: 'One focus ring, a complete tab order — everything can be done without a mouse.',

    sc_title: 'Shortcuts',
    sc_lede: 'Defaults below. All of them are rebindable in settings.',
    sc_1: 'Text clipboard',
    sc_2: 'Image clipboard',
    sc_3: 'Screenshot & annotate',
    sc_4: 'Documents',
    sc_5: 'Start / stop recording',
    sc_6: 'App launcher',

    spec_title: 'Specs',
    spec_os_k: 'System',
    spec_os_v: 'Windows 10 1809+ / Windows 11 (64-bit)',
    spec_size_k: 'Size',
    spec_size_v: '31 MB installer, about 120 MB installed (with OCR models)',
    spec_stack_k: 'Stack',
    spec_data_k: 'Data',
    spec_data_v: 'Everything stays on this machine; upgrades keep your history',
    spec_net_k: 'Network',
    spec_net_v: 'Only when you use AI or check for updates',
    spec_license_k: 'License',

    cta_title: 'Download',
    cta_desc: 'Free and open source. No ads, no account, no subscription.',
    cta_download: 'Download for Windows',
    cta_gitee: 'Gitee mirror',

    footer_releases: 'Releases',
    footer_issues: 'Issues',
    footer_video: 'Demo video'
  }
}

const STORAGE_KEY = 'fuyun-site-lang'

function detectLang() {
  const fromQuery = new URLSearchParams(location.search).get('lang')
  if (fromQuery === 'zh' || fromQuery === 'en') return fromQuery
  const stored = localStorage.getItem(STORAGE_KEY)
  if (stored === 'zh' || stored === 'en') return stored
  return (navigator.language || 'zh').toLowerCase().startsWith('zh') ? 'zh' : 'en'
}

let currentLang = detectLang()

function applyLang(lang) {
  const dict = I18N[lang] || I18N.zh
  for (const node of document.querySelectorAll('[data-i18n]')) {
    const key = node.getAttribute('data-i18n')
    const value = dict[key]
    if (!value) continue
    if (value.includes('<br>')) {
      node.innerHTML = value
    } else {
      node.textContent = value
    }
  }
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
  const toggle = document.getElementById('langToggle')
  if (toggle) toggle.textContent = lang === 'zh' ? 'EN' : '中文'
  localStorage.setItem(STORAGE_KEY, lang)
  currentLang = lang
}

applyLang(currentLang)

document.getElementById('langToggle')?.addEventListener('click', () => {
  const next = currentLang === 'zh' ? 'en' : 'zh'
  applyLang(next)
  const url = new URL(location.href)
  url.searchParams.set('lang', next)
  history.replaceState(null, '', url)
})

/* 导航：滚动后出现下边框 */
const nav = document.getElementById('nav')
const onScroll = () => {
  if (!nav) return
  nav.classList.toggle('is-scrolled', window.scrollY > 8)
}
onScroll()
window.addEventListener('scroll', onScroll, {passive: true})

/* 滚动淡入：只给区块与图，避免满屏动效 */
const revealTargets = document.querySelectorAll('.section > .wrap > *, .shot-hero')
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-in')
        io.unobserve(entry.target)
      }
    },
    {rootMargin: '0px 0px -8% 0px', threshold: 0.05}
  )
  for (const el of revealTargets) {
    el.classList.add('reveal')
    io.observe(el)
  }
}

/* 年份 */
const year = document.getElementById('year')
if (year) year.textContent = String(new Date().getFullYear())
