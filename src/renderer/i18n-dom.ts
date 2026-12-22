/**
 * Comprehensive English UI localization pass for Muse Switcher.
 * Ensures switching Language -> English translates the entire desktop shell
 * (Settings, Sidebar, Subbar, Group Chat, Skills/Plugins, Sync, Modals, Tooltips)
 * while leaving user-authored names, emails, and chat contents untouched.
 */

const EXACT_PHRASES: Record<string, string> = {
  // Topbar & navigation tooltips
  "加密备份与 WebDAV 同步": "Encrypted Backup & WebDAV Sync",
  "偏好设置与检查更新": "Settings & Updates",
  "切换深浅色主题": "Toggle Light / Dark Theme",
  "折叠或展开侧边栏": "Toggle Sidebar",
  "后退": "Back",
  "前进": "Forward",
  "新建对话 / 回到 Muse 首页": "New Chat / Muse Home",
  "复制当前页面链接": "Copy Current URL",
  "刷新当前页面": "Reload Current Page",
  "打开 Muse Spaces": "Open Muse Spaces",
  "导出当前 Muse 对话为 Markdown": "Export Conversation as Markdown",
  "同步当前账号额度": "Sync Account Quota",
  "自动切换到剩余额度最充裕的账号": "Switch to Account with Most Quota",
  "提取当前对话上下文，切到额度最充裕账号继续聊": "Continue Conversation on Best-Quota Account",
  "最充裕号": "Best Quota",
  "额度将满 · 切充裕号": "Quota Low · Switch",
  "续聊": "Handoff",
  "导出": "Export",
  "额度": "Quota",
  "常用指令": "Quick Prompts",
  "管理": "Manage",
  "管理自定义常用指令": "Manage Quick Prompts",
  "快捷注入 Skill…": "Inject Skill…",

  // Sidebar & account cards
  "筛选账号 / 邮箱 / 标签…": "Filter accounts / email / tags…",
  "全部": "All",
  "配置": "Config",
  "配置账号": "Configure Account",
  "置顶账号": "Pin Account",
  "取消置顶": "Unpin Account",
  "复制 Cookie (Netscape)": "Copy Cookies (Netscape)",
  "打开 Meta 账户中心识别邮箱": "Open Meta Account Center",
  "清理容器并重新登录": "Clear Session & Re-login",
  "删除账号": "Delete Account",
  "独立代理": "Custom Proxy",
  "工作中": "Working",
  "待授权": "Needs Approval",
  "在线": "Warm",
  "同步中": "Syncing",
  "等待确认 / 批准 · 点击前往处理": "Awaiting approval · Click to open",
  "前往 →": "Open →",
  "提 Issue": "Report Issue",
  "喜欢请在 GitHub 点个 Star": "Star on GitHub",
  "需要更多功能？请提 Issue": "Feature request or bug? Open an Issue",
  "关闭提示": "Dismiss",
  "刷新全部账号额度": "Refresh All Account Quotas",
  "刷新列表": "Refresh",
  "免费版": "Free",
  "专业版": "Pro",
  "额外的使用额度": "Extra Usage",
  "基础已满": "Base Full",
  "未登录": "Signed Out",
  "待登录": "Not Signed In",
  "会话 Cookie": "Session",
  "有效期未知": "Unknown",
  "Cookie 已过期": "Expired",

  // Settings page
  "软件更新与自动升级": "Software Updates",
  "已是最新": "Up to Date",
  "从 GitHub Releases 检查新版本，并支持一键下载、自动替换与重启。":
    "Check GitHub Releases for new versions with one-click download and update.",
  "检查中…": "Checking…",
  "检查更新": "Check for Updates",
  "立即自动更新": "Update Now",
  "正在更新…": "Updating…",
  "启动时自动检查更新": "Check for Updates on Startup",
  "后台静默检测 GitHub Releases 新版本，有更新时在顶部栏轻提示。":
    "Silently check GitHub Releases on launch and show a subtle badge when an update is ready.",
  "常规与保活": "General & Memory",
  "工具权限自动审批（Muse 前台与后台保活账号）": "Auto-Approve Tool Permissions (Active & Warm Accounts)",
  "自动点击单次授权按钮（「允许一次」「允许」等），严格拦截删除、退出、支付、改密等高危操作。":
    "Automatically click one-time allow buttons while blocking destructive, sign-out, payment, and password actions.",
  "同网络最大预热账号数": "Max Warm Accounts on Same Network",
  "未单独配置代理的账号共用同一网络出口；默认最多预热 2 个最近使用的账号，兼顾秒切与账号安全。配置了独立代理的账号不受此上限限制。":
    "Accounts without dedicated proxies share one network exit. Default keeps at most 2 recent accounts warm; accounts with custom proxies are unaffected.",
  "仅当前 1 个（最稳妥）": "Active only (1 · Lowest RAM)",
  "最多 2 个（推荐）": "Up to 2 (Recommended)",
  "设为 0 表示仅手动刷新。": "Set to 0 for manual refresh only.",
  "Muse 站点选择器适配器覆盖（高级）": "Muse Site Selector Adapter Overrides (Advanced)",
  "当 muse.ai 前端 DOM 更新导致群聊无法定位输入框或回复区域时，可在此覆盖选择器配置（JSON 数组）。":
    "Override DOM selectors (JSON arrays) if muse.ai frontend updates break composer or reply detection in group chat.",
  "保存适配覆盖": "Save Overrides",
  "喜欢欢迎点个 Star 支持，有新需求或问题欢迎提交 Issue。":
    "Star on GitHub if you like Muse Switcher, or open an Issue for feedback & feature requests.",
  "开源仓库与反馈": "Open Source & Feedback",
  "数据目录：": "Data Dir:",
  "Skills 目录：": "Skills Dir:",
  "本地加密备份文件（.musebackup）": "Local Encrypted Backup (.musebackup)",
  "导入并增量合并": "Import & Merge",
  "WebDAV 端到端加密云同步": "WebDAV E2EE Cloud Sync",
  "加密上传": "Encrypt & Upload",
  "拉取合并": "Pull & Merge",
  "从旧版 Chrome 扩展迁移": "Migrate from Legacy Chrome Extension",
  "导入旧版扩展 JSON": "Import Legacy JSON",
  "登录或导入 Muse 账号": "Sign In or Import Muse Account",
  "迁移旧版扩展备份": "Migrate Legacy Backup",
  "反馈": "Feedback",
  "已保存": "Saved",
  "沉淀上下文": "Pin Context",
  "沉淀本轮": "Pin Round",
  "@Muse 自动选号": "@Muse Auto-Route",
  "发给 Muse": "Send to Muse",
  "挂到群聊": "Attach to Group",
  "技能": "Skills",
  "安装自定义插件": "Install Custom Plugin",
  "● 公网加密中继已连接": "● Public E2EE Relay Connected",
  "手机互联 · Muse Relay": "Mobile Relay · Muse Relay",
  "重新检查": "Recheck",
  "添加成员": "Add Member",
  "更新中": "Updating",
  "已删除常用指令": "Quick prompt deleted",
  "已打开 Meta 账户中心（将自动同步真实登录邮箱）": "Opened Meta Account Center (email will sync automatically)",
  "已重置配对密钥，旧设备需重新扫码配对": "Pairing secret reset — re-scan QR on previously paired devices",
  "已沉淀到共享上下文": "Pinned to shared context",
  "Webhook 结果已复制": "Webhook result copied",
  "Webhook 结果已填入 Muse 输入框": "Webhook result inserted into composer",
  "已更新站点适配规则": "Site adapter overrides updated",
  "已恢复默认 Muse 站点适配规则": "Restored default Muse site adapter rules",
  "已同步当前账号额度、头像与状态": "Synced current account quota, avatar & status",
  "正在逐个同步所有账号的额度、邮箱与状态…": "Syncing quota, email & status across all accounts…",
  "已复制当前 Muse 页面链接": "Copied current Muse page URL",
  "已删除账号及其隔离数据目录": "Deleted account and its isolated data directory",
  "准备中…": "Preparing…",
  "正在同步额度…": "Syncing quota…",
  "已登录 · 正在同步邮箱与额度…": "Signed in · Syncing email & quota…",
  "已登录（点邮箱图标识别）": "Signed in (click mail icon to detect email)",
  "状态异常": "Error",
  "同步额度中…": "Syncing quota…",
  "点击切换": "Click to switch",
  "Muse Bot 工作中": "Muse Bot working",
  "等待授权确认": "Awaiting approval",
  "在资源管理器中显示": "Reveal in Explorer",
  "在访达中显示": "Reveal in Finder",
  "排队中…": "Queued…",
  "发送中…": "Sending…",
  "生成中…": "Generating…",
  "失败": "Failed",
  "正在等待回复…": "Waiting for reply…",
  "无说明": "No description",
  "仅手动 (0)": "Manual only (0)",
  "正在连接公网中继…": "Connecting to public relay…",
  "未填写中继地址": "Relay URL not configured",
  "已开启 · 点击关闭": "Running · Click to stop",
  "立即开启": "Enable Now",
  "检测中…": "Testing…",
  "测试中继": "Test Relay",
  "未知错误": "Unknown error",
  "已取消": "Cancelled",
  "正在自动更新…": "Auto-updating…",
  "网络连接中断，下载未完成": "Network interrupted; download incomplete",
  "重试自动更新": "Retry Auto-Update",
  "立即自动更新并重启": "Update & Restart Now",
  "账号设置与 Cookie 导入": "Account Settings & Cookie Import",
  "新增 Muse 账号": "Add Muse Account",
  "保存修改": "Save Changes",
  "创建并打开": "Create & Open",
  "编辑指令名称": "Edit Prompt Name",
  "新增指令名称": "New Prompt Name",
  "添加指令": "Add Prompt",
  "编辑群聊": "Edit Group Chat",
  "新建群聊": "New Group Chat",
  "-p 或 exec {prompt}": "-p or exec {prompt}",
  "编辑 Skill": "Edit Skill",
  "新建自定义 Skill": "New Custom Skill",
  "注入失败": "Injection failed",
  "请先选中并打开一个 Muse 账号": "Select and open a Muse account first",
  "端口范围需在 1024 ~ 65535 之间": "Port must be between 1024 and 65535",
  "请先输入中继地址": "Enter a relay URL first",
  "填好 Cloudflare Worker 地址后再点测试，或点下方排障助手粘贴部署日志。":
    "Enter your Cloudflare Worker URL first, or paste deploy logs below to diagnose.",
  "检测执行失败": "Connectivity check failed",
  "已复制修复命令到剪贴板": "Copied fix command to clipboard",
  "已复制局域网配对链接": "Copied LAN pairing URL",
  "已复制公网加密配对链接": "Copied public E2EE pairing URL",
  "正在测速…": "Testing latency…",
  "已添加外部 Agent": "External agent added",
  "已保存群聊知识与技能": "Group knowledge & skills saved",
  "已保存 Skill": "Skill saved",
  "标准一键部署命令如下：": "Standard one-line deploy command:",
  "检测到终端报错": "Terminal error detected",
  "未识别到具体错误或中继域名": "No specific error or relay URL detected",
  "部署目录或命令不对（误触发了静态网站检测）": "Wrong directory or command (triggered static Pages detection)",
  "Cloudflare 免费版需使用 SQLite Durable Object 迁移": "Cloudflare Free plan requires SQLite Durable Object migration",
  "Cloudflare 账号尚未开通 workers.dev 子域名": "Cloudflare workers.dev subdomain not enabled yet",
  "尚未登录 Cloudflare 账号或登录已过期": "Not logged in to Cloudflare or session expired",
  "当前目录缺少中继配置文件（wrangler.toml）": "Missing relay config (wrangler.toml) in current directory",
  "终端网络无法连接 Cloudflare 接口": "Terminal cannot reach Cloudflare API",
  "日志显示已部署成功！正在自动为你实测连通性…": "Deploy succeeded! Running live connectivity test…",
  "已识别到中继地址，正在自动实测是否可用…": "Relay URL detected — running live connectivity test…",

  // Empty states, onboarding & shortcuts
  "二维码生成失败": "Failed to generate QR code",
  "正在同步额度与状态…": "Syncing quota & status…",
  "待确认": "Pending",
  "秒切": "Instant",
  "暂无 Muse 账号。": "No Muse accounts yet.",
  "点击右上角「添加账号」开始使用。": 'Click "Add Account" in the top-right to get started.',
  "未找到匹配的账号。": "No matching accounts found.",
  "暂无群聊。": "No group chats yet.",
  "将多个 Muse 账号或外部 Agent 拉入同一群聊协作。":
    "Bring multiple Muse accounts and external agents into one collaborative group chat.",
  "群聊列表": "Group Chats",
  "可直接呼出 Skill 快捷补全。": "to trigger quick Skill autocomplete.",
  "在一个桌面里，": "In one desktop app,",
  "并行驾驭多个 Muse": "Command Multiple Muse Accounts",
  "告别浏览器反复扫码与 Cookie 串号。为每个 Meta Muse 账号分配独立 WebKit 容器、独立代理与额度探测，同时支持多号群聊与 SKILL.md 扩展。":
    "No more repeated logins or cookie mix-ups. Every Meta Muse account runs in its own isolated container with dedicated proxy, live quota tracking, multi-account group chat, and SKILL.md support.",
  "原生容器隔离": "Native Container Isolation",
  "每个账号独占独立 WKWebsiteDataStore、Cookie、代理与时区，无刷新秒切不串号。":
    "Dedicated storage, cookies, proxy, and timezone per account for instant switching.",
  "多号协同群聊": "Multi-Account Group Chat",
  "将多个 Muse 与外部 API/CLI 拉入同一群聊，支持并行讨论、评审流与按额度智能选号。":
    "Collaborate across Muse accounts and external API/CLI agents with parallel, review pipeline, and quota-aware routing.",
  "技能与插件工作流": "Skills & Plugins Workflow",
  "兼容标准 SKILL.md、页内 /slash 技能补全、工具权限自动审批与对话一键导出。":
    "SKILL.md library, in-page /slash completion, auto-approve permissions, and Markdown export.",
  "快捷键：": "Shortcuts:",
  "⌘1–9 切号": "⌘1–9 Switch",
  "⌘[ / ] 上下号": "⌘[ / ] Prev/Next",
  "⌘\\ 侧栏": "⌘\\ Sidebar",
  "⌘\\\\ 侧栏": "⌘\\ Sidebar",
  "Ctrl+1–9 切号": "Ctrl+1–9 Switch",
  "Ctrl+[ / ] 上下号": "Ctrl+[ / ] Prev/Next",
  "Ctrl+\\ 侧栏": "Ctrl+\\ Sidebar",
  "Ctrl+\\\\ 侧栏": "Ctrl+\\ Sidebar",

  // Group chat & skills & plugins
  "将多个独立隔离的 Muse 账号与 OpenAI 兼容 API / 本地 CLI Agent 拉入群聊，支持并行讨论、评审流水线、A2A 接力与按额度自动选号。":
    "Combine isolated Muse accounts with OpenAI-compatible API or local CLI agents for parallel discussions, review pipelines, A2A relay, and quota-aware routing.",
  "在下方输入问题，可点名特定成员、使用「@Muse 自动选号」按剩余额度智能路由，或直接发给全体成员。":
    "Ask below — mention specific members, use @Muse for quota-aware auto-routing, or send to everyone.",
  "协作模式": "Workflow",
  "并行": "Parallel",
  "评审流": "Review",
  "A2A接力": "A2A Relay",
  "接力上限": "Max Hops",
  "@全体成员": "@Everyone",
  "插件附带": "From Plugin",
  "内置预设：": "Built-in Presets:",
  "目录：": "Directory:",
  "没有匹配的技能。": "No matching skills.",
  "内置": "Built-in",
  "自定义": "Custom",

  // Sync & Backup
  "加密备份与云同步": "Encrypted Backup & Cloud Sync",
  "所有账号 Cookie、代理配置、群聊记录与 Skill/插件均采用本地 AES-256-GCM 端到端加密。":
    "All account cookies, proxies, group chats, skills, and plugins are encrypted locally with AES-256-GCM.",
  "口令仅在本地用于 PBKDF2-SHA256 密钥派生与加解密，绝不上传。导入采用增量合并，不会覆盖本地已有数据。":
    "Passphrase is used locally for PBKDF2-SHA256 key derivation and never uploaded. Imports merge incrementally.",
  "加密 / 解密口令（至少 4 位）": "Encryption / Decryption Passphrase (min 4 chars)",
  "兼容坚果云、Nextcloud、AList / OpenList、NAS 等标准 WebDAV 服务（公网强制 HTTPS，局域网支持 HTTP）。":
    "Compatible with Nextcloud, Jianguoyun, AList/OpenList, and NAS WebDAV (HTTPS required for public endpoints).",
  "WebDAV 目录地址": "WebDAV Directory URL",
  "用户名": "Username",
  "应用密码": "App Password",
  "同步文件名": "Sync Filename",
  "测试连接": "Test Connection",
  "选择旧版扩展导出的": "Select legacy extension export",
  "，一键迁移全部账号与登录态到独立桌面容器。": "to migrate all accounts and sessions in one click.",

  // Mobile Relay modal
  "未开启": "Off",
  "正在启动局域网服务…": "Starting LAN relay server…",
  "启用手机端远程连接": "Enable Mobile Remote Connection",
  "电脑保持开机时，手机浏览器扫码即可像 App 一样控制所有 Muse 账号与群聊":
    "Scan the QR code on your phone to control all desktop Muse accounts and group chats over E2EE.",
  "局域网 / Tailscale 直连": "LAN / Tailscale Direct",
  "公网加密中继 (4G/5G)": "Public E2EE Relay (4G/5G)",
  "手机相机扫码即用（可添加到主屏幕）": "Scan with phone camera (Add to Home Screen for PWA)",
  "复制配对链接": "Copy Pairing URL",
  "本机浏览器预览": "Preview in Browser",
  "点击上方「立即开启」后，将自动生成局域网 / Tailscale 扫码配对二维码。":
    'Enable the toggle above to generate a LAN / Tailscale pairing QR code.',
  "监听端口": "Listen Port",
  "应用端口": "Apply Port",
  "手机需与电脑在同一 Wi-Fi 或 Tailscale 虚拟局域网":
    "Phone and computer must be on the same Wi-Fi or Tailscale network",
  "Cloudflare Worker 中继地址（AES-256-GCM 端到端加密，服务器看不到明文）":
    "Cloudflare Worker Relay URL (AES-256-GCM E2EE; server never sees plaintext)",
  "保存并连接": "Save & Connect",
  "查看 1 分钟部署说明": "View 1-min Deploy Guide",
  "🔧 部署报错 / 不确定好没好？粘贴终端输出一键排障":
    "🔧 Deploy issue? Paste terminal output for instant diagnosis",
  "自动识别常见部署报错，或自动提取网址并实测连通性":
    "Automatically detects common deploy errors or extracts URL and tests connectivity",
  "立即诊断": "Diagnose",
  "原因：": "Cause:",
  "解决：": "Fix:",
  "复制命令": "Copy Command",
  "4G / 5G 外网端到端加密配对码": "4G / 5G Public E2EE Pairing QR",
  "加密密钥仅保存在二维码与本地设备中，中继服务器仅转发密文。":
    "Encryption keys stay only in the QR code and your devices; relay only forwards ciphertext.",
  "复制外网配对链接": "Copy Public Pairing URL",
  "填入你的 Cloudflare Worker 中继地址并开启服务后，这里会生成外网端到端加密配对二维码。":
    "Enter your Cloudflare Worker URL and enable relay to generate the public E2EE QR code.",
  "重置配对密钥": "Reset Pairing Secret",
  "完成": "Done",

  // Downloads & Update modals
  "当前没有下载记录": "No downloads yet",
  "下载管理 · 保存至「下载」文件夹": "Downloads · Saved to Downloads folder",
  "清空已完成": "Clear Finished",
  "打开下载文件夹": "Open Downloads Folder",
  "软件更新 · Muse Switcher": "Software Update · Muse Switcher",
  "⚠️ 自动更新失败（未重启）": "⚠️ Auto-update failed (not restarted)",
  "点击下方「重试自动更新」将自动启用兼容通道重试；若网络仍受限，可点「前往 GitHub」手动下载安装包覆盖安装。":
    'Click "Retry Update" below, or open GitHub Releases to download and install manually.',
  "前往 GitHub": "Open GitHub",
  "稍后再说": "Later",
  "知道了": "Got It",

  // Account, Quick Prompts, Group, Agent, Skill, Plugin modals
  "账号名称 / 备注名（留空则自动识别邮箱）": "Account Alias (leave blank to auto-detect email)",
  "登录关联邮箱（修改后自动锁定，不会被 Muse 内绑定的收发信邮箱覆盖）":
    "Login Email (locked once edited; won't be overwritten by in-app mail)",
  "备注说明（选填）": "Notes (optional)",
  "分组标签（选填，多个标签用逗号分隔）": "Tags (optional, comma-separated)",
  "独立代理（选填，支持 HTTP / SOCKS5，如 http://127.0.0.1:7890）":
    "Dedicated Proxy (optional, HTTP / SOCKS5, e.g. http://127.0.0.1:7890)",
  "自定义时区（选填，如 America/Los_Angeles、Asia/Shanghai）":
    "Custom Timezone (optional, e.g. America/Los_Angeles)",
  "导入 Cookie（可选，支持 JSON 数组 / Netscape cookies.txt / HTTP Cookie 请求头）":
    "Import Cookies (optional: JSON array / Netscape cookies.txt / HTTP Cookie header)",
  "提示：同时包含 .muse.ai 与 .meta.com Cookie 时，可自动识别真实邮箱。":
    "Tip: Include both .muse.ai and .meta.com cookies to auto-detect account email.",
  "管理常用 Prompt 快捷指令": "Manage Quick Prompts",
  "暂无常用指令，可在下方新增。": "No quick prompts yet. Add one below.",
  "指令内容（点击胶囊填入 Muse 输入框，Shift+点击直接发送）":
    "Prompt Content (click pill to insert, Shift+Click to send immediately)",
  "群聊名称": "Group Chat Name",
  "选择群成员（可多选 Muse 账号与外部 API/CLI Agent）":
    "Select Members (Muse accounts and external API/CLI agents)",
  "暂无可选账号或外部 Agent，请先添加。": "No accounts or external agents available yet.",
  "保存群聊": "Save Group Chat",
  "尚未添加外部 API 或 CLI Agent。": "No external API or CLI agents added yet.",
  "外部 API / 本地 CLI Agent 管理": "External API / Local CLI Agents",
  "快速填充：": "Quick Fill:",
  "Ollama 本地": "Ollama Local",
  "类型": "Type",
  "OpenAI 兼容 API": "OpenAI-Compatible API",
  "本地 CLI 工具": "Local CLI Tool",
  "成员名称": "Member Name",
  "CLI 命令": "CLI Command",
  "工作目录（选填）": "Working Directory (optional)",
  "共享背景上下文（自动同步给所有群成员）": "Shared Background Context (synced to all members)",
  "从全局 Skill 库一键引入：": "Attach from Global Skill Library:",
  "当前群聊暂未挂载技能，点击上方按钮从 Skill 库引入。":
    "No skills attached to this group yet. Pick one above.",
  "群聊知识库、技能与角色": "Group Knowledge, Skills & Roles",
  "共享上下文": "Shared Context",
  "成员角色": "Member Roles",
  "技能名称": "Skill Name",
  "Slash 触发词 (/slug)": "Slash Trigger (/slug)",
  "分类": "Category",
  "生效范围": "Scope",
  "全局（Muse 对话 + 群聊）": "Global (Muse + Group Chat)",
  "仅 Muse 对话": "Muse Chat Only",
  "仅群聊": "Group Chat Only",
  "简短描述": "Short Description",
  "保存 Skill": "Save Skill",
  "安装自定义 Muse 插件（JSON 清单）": "Install Custom Muse Plugin (JSON Manifest)",
  "支持声明": "Supports declaring",
  "与": "and",
  "填入示例插件": "Fill Example Plugin",
  "验证并安装": "Validate & Install",
  "点击冷却时间（毫秒）": "Click Cooldown (ms)",
  "额外拦截高危关键词（逗号分隔，命中则绝不自动点击）":
    "Extra Dangerous Keywords (comma-separated, never auto-clicked)",
  "后台巡检间隔（分钟，0 为仅手动）": "Background Check Interval (minutes, 0 = manual)",
  "注入到 Muse 页面的自定义 CSS": "Custom CSS Injected into Muse Pages",

  // Placeholders & Tooltips
  "输入群聊问题（⌘/Ctrl + Enter 发送，支持 @成员名 或 @Muse）…":
    "Ask the group (⌘/Ctrl + Enter to send, @member or @Muse)…",
  "搜索技能名 / slug / 分类…": "Search skills by name / slug / category…",
  "输入自定义口令…": "Enter custom passphrase…",
  "例如 https://dav.jianguoyun.com/dav/muse-switcher/":
    "e.g. https://dav.example.com/dav/muse-switcher/",
  "留空表示使用内置 Muse 适配规则…": "Leave blank to use built-in Muse selectors…",
  "例如：wss://muse-switcher-relay.your-name.workers.dev":
    "e.g. wss://muse-switcher-relay.your-name.workers.dev",
  "把终端的报错信息（如 ✘ [ERROR] ...）或部署后打印的网址整段粘贴到这里…":
    "Paste terminal error output or deployed Worker URL here…",
  "例如 Muse 主号 / work@gmail.com": "e.g. Primary Muse / work@gmail.com",
  "留空则重新从 Meta 账户中心自动识别": "Leave blank to auto-detect from Meta Account Center",
  "如：Plus 订阅 / 备用号": "e.g. Pro account / backup",
  "例如：主力, 调研, 免费备用": "e.g. primary, research, backup",
  "留空则跟随系统代理": "Leave blank to follow system proxy",
  "留空跟随系统时区": "Leave blank to follow system timezone",
  "粘贴 muse.ai（及可选 meta.com）Cookie，系统自动过滤其他域名…":
    "Paste muse.ai (and optional meta.com) cookies; other domains are filtered out…",
  "例如：翻译成英文 / 生成周报": "e.g. Translate to English / Weekly Summary",
  "输入完整提示词…": "Enter full prompt text…",
  "例如：架构评审组 / Muse 讨论群": "e.g. Architecture Review / Muse Squad",
  "如 DeepSeek / Claude-Code": "e.g. DeepSeek / Claude Code",
  "输入项目背景、目标约束或已沉淀的讨论结论…":
    "Enter project context, constraints, or pinned conclusions…",
  "例如：资深架构师 / 安全审计官 / 产品经理":
    "e.g. Principal Architect / Security Auditor / PM",
  "如：代码安全审查": "e.g. Code Security Review",
  "如：sec-review": "e.g. sec-review",
  "工程 / 调研 / 写作": "Engineering / Research / Writing",
  "一句话说明这个技能做什么": "One-line summary of what this skill does",
  "输入详细的提示词或工作流指令…": "Enter detailed prompt or workflow instructions…",
  "粘贴插件清单 JSON…": "Paste plugin manifest JSON…",
  "例如：drop table, 生产环境, 格式化": "e.g. drop table, production, format",
  "查看下载进度与文件": "View downloads & files",
  "查看最近下载的文件": "View recent downloads",
  "已后台预热，点击即可秒切": "Warm in background — click for instant switch",
  "已置顶": "Pinned",
  "账号设置 / 标签 / 代理 / Cookie": "Account settings / tags / proxy / cookies",
  "点击立即切换到该账号处理确认": "Click to open this account and review approval",
  "刷新所有账号额度": "Refresh all account quotas",
  "删除群聊": "Delete group chat",
  "填入当前 Muse 对话框": "Insert into active Muse composer",
  "导出 SKILL.md": "Export SKILL.md",
  "导出插件 JSON": "Export Plugin JSON",
  "卸载插件": "Uninstall Plugin",
  "立即作废旧二维码与已配对手机": "Immediately revoke old QR codes and paired phones",
  "移除": "Remove",
  "最多 3 个（更流畅）": "Up to 3 (Faster Switch)",
  "最多 8 个（全预热）": "Up to 8 (Keep All Warm)",
  "后台账号静默休眠（降低同 IP 风控）": "Hibernate & Auto-Reclaim Idle Background Accounts",
  "切走后自动暂停隐藏账号的后台长连接与心跳请求，减少同网络下的并发活动并节省内存与电量；切回时自动无感恢复。":
    "Suspends background connections after switching away and automatically unloads idle WebViews after 4 min to save RAM and battery (sessions stay saved on disk).",
  "后台任务完成与授权提醒（macOS 系统通知）": "Background Completion & Approval Notifications",
  "后台任务完成与授权提醒（系统通知）": "Background Completion & Approval Notifications",
  "当后台或最小化的 Muse 账号完成回复，或等待授权确认时，发送系统通知，点击直达对应账号。":
    "Send a desktop notification when a background account finishes replying or requests tool approval.",
  "关闭窗口时最小化到系统托盘": "Minimize to System Tray on Close",
  "保留菜单栏快捷入口与后台保活状态。": "Keep menu bar / tray shortcut active when closing the window.",
  "后台静默保活 / 额度巡检间隔": "Background Quota & Keep-Alive Interval",
  "按设定间隔静默巡检账号额度与会话状态。": "Silently refresh account quota and session status on this interval.",
  "立即释放后台内存": "Free Background Memory",
  "立即卸载所有非当前展示的后台 WebView 进程以释放内存（账号登录态与 Cookie 会完整保留在本地磁盘）。":
    "Immediately unload all hidden background WebView processes to reclaim RAM (login sessions & cookies remain persisted on disk).",
  "释放内存": "Free RAM",
  "全局呼出快捷键": "Global Show/Hide Shortcut",
  "快捷键": "Shortcut",
  "外观与个性化": "Appearance & Personalization",
  "头像动态主题色": "Dynamic Avatar Accent",
  "开启后根据当前选中账号头像提取强调色（默认关闭，保持原生蓝白/深色质感）。":
    "Subtly adapt the accent color from the active account avatar (off by default).",
  "数据目录与高级适配": "Data Directory & Site Adapters",
  "本地数据目录": "Local Data Directory",
  "技能目录": "Skills Directory",
  "站点选择器覆写（高级）": "Site Adapter Overrides (Advanced)",
  "保存覆写": "Save Overrides",
  "恢复默认": "Reset Defaults",
  "外观与语言": "Appearance & Language",
  "隐私与安全": "Privacy & Security",
  "每 15 分钟": "Every 15 min",
  "每 30 分钟": "Every 30 min",
  "每 60 分钟": "Every 60 min",
  "每 2 小时": "Every 2 hours",
  "关闭定时巡检": "Disabled",

  // Group chat, skills, plugins, sync
  "创建一个 Muse 多号协作群聊": "Create a Multi-Account Muse Group Chat",
  "创建群聊": "Create Group Chat",
  "Skill 技能库（兼容 SKILL.md）": "Skill Library (SKILL.md Compatible)",
  "Muse 插件管理": "Muse Plugins",
  "加密备份与跨设备同步": "Encrypted Backup & Cross-Device Sync",
  "导出加密备份": "Export Encrypted Backup",
  "导入加密备份": "Import Encrypted Backup",
  "保存配置": "Save Config",
  "取消": "Cancel",
  "确定": "Confirm",
  "保存": "Save",
  "关闭": "Close",
  "删除": "Delete",
  "编辑": "Edit",
  "刷新": "Refresh",
  "新建": "New",
  "导入": "Import",
  "清空": "Clear",
  "启用": "Enabled",
  "已禁用": "Disabled",
  "已启用": "Enabled",
  "发送": "Send",
  "重试": "Retry",
  "复制": "Copy",
  "手机互联（Muse Relay）": "Mobile Relay (Muse Relay)",
  "已停止": "Stopped",
  "运行中": "Running",
  "全部成员": "All Members",
  "并行讨论": "Parallel",
  "评审流水线": "Review Pipeline",
  "A2A 接力": "A2A Relay",
  "新话题": "New Topic",
  "知识库": "Shared Context",
  "外部 Agent": "External Agents",
  "添加外部 Agent": "Add External Agent",
  "导入本地 .md": "Import .md",
  "扫描文件夹": "Scan Folder",
  "跨号同步": "Cross-Account Sync",
  "技能库": "Skills",
  "插件": "Plugins",
  "释放后台容器内存": "Free Background WebView Memory",
};

const REGEX_RULES: Array<[RegExp, string]> = [
  [/^当前\s*v([\d.]+)$/, "Current v$1"],
  [/^当前版本\s*v([\d.]+)$/, "Current v$1"],
  [/^最新\s*v([\d.]+)$/, "Latest v$1"],
  [/^安装包约\s*(.+)$/, "Installer ~$1"],
  [/^知识与技能\s*\((\d+)\)$/, "Knowledge & Skills ($1)"],
  [/^群聊技能\s*\((\d+)\)$/, "Group Skills ($1)"],
  [/^配置插件[：:]\s*(.+)$/, "Configure Plugin: $1"],
  [/^●\s*局域网服务运行中\s*\(端口\s*(\d+)\)$/, "● LAN Relay Running (Port $1)"],
  [/^(\d+)\s*个账号等待确认[：:]\s*(.+)$/, "$1 account(s) awaiting approval: $2"],
  [/^(\d+)\s*人$/, "$1 members"],
  [/^(\d+)\s*跳$/, "$1 hops"],
  [/^(\d+)\s*条消息\s*·\s*(.+)$/, "$1 messages · $2"],
  [/^(\d+)\s*个技能已启用$/, "$1 skills enabled"],
  [/^(\d+)\s*成员$/, "$1 members"],
  [/^(\d+)\s*群聊\s*·\s*(\d+)\s*外部成员$/, "$1 groups · $2 external"],
  [/^自动选号:\s*(.+)$/, "Auto-route: $1"],
  [/^当前已是最新版本\s*[（(]?\s*v?([\d.]+)\s*[）)]?$/, "You're up to date (v$1)"],
  [/^发现新版本\s*v?([\d.]+).*$/, "New version v$1 available"],
  [/^正在更新至\s*v?([\d.]+).*$/, "Updating to v$1, app will restart automatically…"],
  [/^已完成全部\s*(\d+)\s*个账号的额度与状态同步$/, "Synced quota & status for all $1 account(s)"],
  [/^已清空旧会话并为「(.+)」导入\s*(\d+)\s*条 Cookie$/, 'Cleared session and imported $2 cookies for "$1"'],
  [/^已删除账号「(.+)」$/, 'Deleted account "$1"'],
  [/^已清理「(.+)」会话数据，请重新登录$/, 'Cleared session for "$1" — please sign in again'],
  [/^已复制\s*(\d+)\s*条 Cookie[（(]([^）)]+)[）)]$/, "Copied $1 cookies ($2)"],
  [/^已切换至额度最充裕的「(.+)」$/, 'Switched to best-quota account "$1"'],
  [/^已切至「(.+)」并将最近对话上下文填入输入框.*$/, 'Switched to "$1" and inserted recent context into composer'],
  [/^已保存常用指令「(.+)」$/, 'Saved quick prompt "$1"'],
  [/^已导出\s*(\d+)\s*段对话至\s*(.+)$/, "Exported $1 messages to $2"],
  [/^已导入\s*(\d+)\s*个 SKILL\.md$/, "Imported $1 SKILL.md file(s)"],
  [/^已导出\s*(.+)$/, "Exported $1"],
  [/^已将「(.+)」挂载到群聊「(.+)」$/, 'Attached "$1" to group "$2"'],
  [/^已保存插件「(.+)」配置$/, 'Saved plugin "$1" configuration'],
  [/^已安装插件「(.+)」$/, 'Installed plugin "$1"'],
  [/^已导出插件「(.+)」$/, 'Exported plugin "$1"'],
  [/^已卸载插件「(.+)」$/, 'Uninstalled plugin "$1"'],
  [/^Webhook「(.+)」执行成功$/, 'Webhook "$1" succeeded'],
  [/^已加密导出\s*(\d+)\s*个账号$/, "Encrypted & exported $1 account(s)"],
  [/^增量导入完成[：:]新增\s*(\d+)\s*个账号、(\d+)\s*个技能$/, "Import complete: +$1 account(s), +$2 skill(s)"],
  [/^已从旧版 Chrome 扩展迁移\s*(\d+)\s*个 Muse 账号$/, "Migrated $1 Muse account(s) from legacy Chrome extension"],
  [/^已加密上传\s*(\d+)\s*个账号至 WebDAV$/, "Encrypted & uploaded $1 account(s) to WebDAV"],
  [/^WebDAV 拉取合并完成[：:]新增\s*(\d+)\s*账号$/, "WebDAV pull complete: +$1 account(s)"],
  [/^正在检查更新.*$/, "Checking for updates…"],
  [/^检查更新失败[：:]\s*(.+)$/, "Update check failed: $1"],
  [/^新版本\s*v([\d.]+)$/, "New v$1"],
  [/^更新中\s*(\d+)%$/, "Updating $1%"],
  [/^剩余\s*(\d+)\s*天$/, "$1d left"],
  [/^剩余\s*(\d+)\s*小时$/, "$1h left"],
  [/^(\d+)\s*天$/, "$1d"],
  [/^(\d+)\s*小时$/, "$1h"],
  [/^免费版\s*[·•]?\s*(\d+)%$/, "Free $1%"],
  [/^专业版\s*[·•]?\s*(\d+)%$/, "Pro $1%"],
  [/^基础版\s*[·•]?\s*(\d+)%$/, "Basic $1%"],
  [/^团队版\s*[·•]?\s*(\d+)%$/, "Team $1%"],
  [/^额外\s*(\d+)%$/, "Extra $1%"],
  [/^已使用\s*(\d+)%$/, "$1% used"],
  [/^已使用\s*(\d+)%\s*（剩余\s*([^）]+)）$/, "$1% used ($2 left)"],
  [/^周限额重置时间[：:]\s*(.+)$/, "Weekly reset: $1"],
  [/^基础已满\s*·\s*额外\s*(\d+)%$/, "Base full · Extra $1%"],
  [/^(\d+)\s*账号\s*·\s*(\d+)\s*已预热$/, "$1 accounts · $2 warm"],
  [/^(\d+)\s*账号$/, "$1 accounts"],
  [/^⌘1-9\s*切号$/, "⌘1-9 Switch"],
  [/^Ctrl\+1-9\s*切号$/, "Ctrl+1-9 Switch"],
  [/^正在呈现「(.+)」的独立 Muse 会话容器…$/, 'Loading isolated Muse workspace for "$1"…'],
  [/^「(.+)」等待确认\s*\/\s*批准$/, '"$1" awaiting approval'],
  [/^已释放\s*(\d+)\s*个后台容器内存$/, "Freed $1 background WebView(s)"],
  [/^暂无可释放的后台容器$/, "No idle background WebViews to free"],
  [/^已发送「(.+)」$/, 'Sent "$1"'],
  [/^已填入「(.+)」到 Muse 输入框$/, 'Inserted "$1" into composer'],
  [/^已向左右双号发送「(.+)」$/, 'Sent "$1" to both split panes'],
  [/^已将「(.+)」同步填入左右双号$/, 'Inserted "$1" into both split panes'],
  [/^已将技能「(.+)」填入 Muse 输入框$/, 'Inserted skill "$1" into composer'],
  [/^已将技能「(.+)」同步填入左右双号$/, 'Inserted skill "$1" into both split panes'],
  [/^(\d+)\s*个账号等待确认\/批准$/, "$1 account(s) awaiting approval"],
];

const EN_MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function localizeEmbeddedUnits(text: string): string {
  if (!/[\u4e00-\u9fff]/.test(text)) return text;
  let out = text;
  // Dates like "12月16日" -> "Dec 16"
  out = out.replace(/(\d{1,2})\s*月\s*(\d{1,2})\s*日/g, (_m, mo, day) => {
    const idx = Number(mo) - 1;
    const mon = idx >= 0 && idx < 12 ? EN_MONTHS[idx] : `${mo}/`;
    return mon.endsWith("/") ? `${mon}${day}` : `${mon} ${day}`;
  });
  // Token counts like "265 亿个词元" -> "26.5B tokens", "120 万个词元" -> "1.2M tokens", "500 个词元" -> "500 tokens"
  out = out.replace(/([\d.]+)\s*亿\s*个?\s*词元/g, (_m, num) => {
    const b = Number(num) / 10;
    const fmt = Number.isFinite(b) ? (Number.isInteger(b) ? String(b) : b.toFixed(1).replace(/\.0$/, "")) : num;
    return `${fmt}B tokens`;
  });
  out = out.replace(/([\d.]+)\s*万\s*个?\s*词元/g, (_m, num) => {
    const n = Number(num);
    if (!Number.isFinite(n)) return `${num}0K tokens`;
    if (n >= 100) return `${(n / 100).toFixed(1).replace(/\.0$/, "")}M tokens`;
    return `${(n * 10).toFixed(0)}K tokens`;
  });
  out = out.replace(/([\d.,]+)\s*个?\s*词元/g, "$1 tokens");
  out = out.replace(/明天/g, "Tomorrow").replace(/今天/g, "Today");
  return out;
}

export function translateZhToEn(raw: string): string {
  if (!raw || !/[\u4e00-\u9fff]/.test(raw)) return raw;
  const trimmed = raw.trim();
  if (!trimmed) return raw;

  const exact = EXACT_PHRASES[trimmed];
  if (exact) {
    return raw.replace(trimmed, exact);
  }
  for (const [pattern, replacement] of REGEX_RULES) {
    if (pattern.test(trimmed)) {
      const replaced = localizeEmbeddedUnits(trimmed.replace(pattern, replacement));
      return raw.replace(trimmed, replaced);
    }
  }
  const unitPass = localizeEmbeddedUnits(trimmed);
  if (unitPass !== trimmed) {
    return raw.replace(trimmed, unitPass);
  }
  return raw;
}

const SKIP_TAGS = new Set(["SCRIPT", "STYLE", "TEXTAREA", "CODE", "PRE"]);

export function pickLocalizedReleaseNotes(raw: string, lang: "zh-CN" | "en-US" | "id-ID"): string {
  const text = (raw || "").trim();
  if (!text) return "";
  const enMatch = text.match(/(?:^|\n)#{1,3}\s*English\s*\n([\s\S]*?)(?=\n#{1,3}\s|$)/i);
  const zhMatch = text.match(/(?:^|\n)#{1,3}\s*中文\s*\n([\s\S]*?)(?=\n#{1,3}\s|$)/);
  if ((lang === "en-US" || lang === "id-ID") && enMatch?.[1]?.trim()) return enMatch[1].trim();
  if (lang === "zh-CN" && zhMatch?.[1]?.trim()) return zhMatch[1].trim();
  return text;
}

const EXACT_PHRASES_ID: Record<string, string> = {
  // Topbar & navigation tooltips
  "加密备份与 WebDAV 同步": "Cadangan Terenkripsi & Sinkronisasi WebDAV",
  "偏好设置与检查更新": "Pengaturan & Pembaruan",
  "切换深浅色主题": "Ganti Tema Terang / Gelap",
  "折叠或展开侧边栏": "Tampilkan / Sembunyikan Bilah Samping",
  "后退": "Kembali",
  "前进": "Maju",
  "新建对话 / 回到 Muse 首页": "Obrolan Baru / Beranda Muse",
  "复制当前页面链接": "Salin Tautan Halaman",
  "刷新当前页面": "Muat Ulang Halaman",
  "打开 Muse Spaces": "Buka Muse Spaces",
  "导出当前 Muse 对话为 Markdown": "Ekspor Obrolan ke Markdown",
  "同步当前账号额度": "Sinkronkan Kuota Akun",
  "自动切换到剩余额度最充裕的账号": "Pindah ke Akun dengan Kuota Terbanyak",
  "提取当前对话上下文，切到额度最充裕账号继续聊": "Lanjutkan Obrolan di Akun dengan Kuota Terbanyak",
  "最充裕号": "Kuota Terbaik",
  "额度将满 · 切充裕号": "Kuota Hampir Habis · Pindah",
  "续聊": "Lanjutkan",
  "导出": "Ekspor",
  "额度": "Kuota",
  "常用指令": "Prompt Cepat",
  "管理": "Kelola",
  "管理自定义常用指令": "Kelola Prompt Cepat",
  "快捷注入 Skill…": "Sisipkan Skill…",

  // Sidebar & account cards
  "筛选账号 / 邮箱 / 标签…": "Filter akun / email / tag…",
  "全部": "Semua",
  "配置": "Atur",
  "配置账号": "Konfigurasi Akun",
  "置顶账号": "Sematkan Akun",
  "取消置顶": "Lepas Sematan",
  "复制 Cookie (Netscape)": "Salin Cookie (Netscape)",
  "打开 Meta 账户中心识别邮箱": "Buka Pusat Akun Meta untuk Deteksi Email",
  "清理容器并重新登录": "Bersihkan Sesi & Login Ulang",
  "删除账号": "Hapus Akun",
  "独立代理": "Proxy Khusus",
  "工作中": "Bekerja",
  "待授权": "Perlu Persetujuan",
  "在线": "Aktif",
  "同步中": "Menyinkronkan",
  "等待确认 / 批准 · 点击前往处理": "Menunggu persetujuan · Klik untuk buka",
  "前往 →": "Buka →",
  "提 Issue": "Laporkan Masalah",
  "喜欢请在 GitHub 点个 Star": "Beri Star di GitHub",
  "需要更多功能？请提 Issue": "Saran fitur atau bug? Buka Issue",
  "关闭提示": "Tutup",
  "刷新全部账号额度": "Segarkan Semua Kuota Akun",
  "刷新列表": "Segarkan",
  "免费版": "Gratis",
  "专业版": "Pro",
  "额外的使用额度": "Kuota Tambahan",
  "基础已满": "Kuota Dasar Penuh",
  "未登录": "Belum Masuk",
  "待登录": "Belum Masuk",
  "会话 Cookie": "Sesi",
  "有效期未知": "Tidak Diketahui",
  "Cookie 已过期": "Kedaluwarsa",

  // Settings page
  "软件更新与自动升级": "Pembaruan Perangkat Lunak",
  "已是最新": "Sudah Terbaru",
  "从 GitHub Releases 检查新版本，并支持一键下载、自动替换与重启。":
    "Periksa versi baru dari GitHub Releases dengan unduhan dan pembaruan satu klik.",
  "检查中…": "Memeriksa…",
  "检查更新": "Periksa Pembaruan",
  "立即自动更新": "Perbarui Sekarang",
  "正在更新…": "Memperbarui…",
  "启动时自动检查更新": "Periksa Pembaruan Saat Mulai",
  "后台静默检测 GitHub Releases 新版本，有更新时在顶部栏轻提示。":
    "Periksa versi baru di latar belakang saat aplikasi dibuka dan tampilkan notifikasi ringan.",
  "常规与保活": "Umum & Memori",
  "工具权限自动审批（Muse 前台与后台保活账号）": "Persetujuan Otomatis Izin Tool (Akun Aktif & Latar Belakang)",
  "自动点击单次授权按钮（「允许一次」「允许」等），严格拦截删除、退出、支付、改密等高危操作。":
    "Otomatis menyetujui izin sekali pakai sambil memblokir aksi berbahaya seperti hapus, keluar, pembayaran, dan ubah sandi.",
  "同网络最大预热账号数": "Maksimum Akun Siaga di Jaringan yang Sama",
  "未单独配置代理的账号共用同一网络出口；默认最多预热 2 个最近使用的账号，兼顾秒切与账号安全。配置了独立代理的账号不受此上限限制。":
    "Akun tanpa proxy khusus berbagi jaringan yang sama. Default menjaga maks. 2 akun terakhir tetap siaga; akun dengan proxy khusus tidak dibatasi.",
  "仅当前 1 个（最稳妥）": "Hanya 1 aktif (RAM terendah)",
  "最多 2 个（推荐）": "Maksimal 2 (Disarankan)",
  "设为 0 表示仅手动刷新。": "Atur ke 0 untuk penyegaran manual saja.",
  "Muse 站点选择器适配器覆盖（高级）": "Override Selector Situs Muse (Lanjutan)",
  "当 muse.ai 前端 DOM 更新导致群聊无法定位输入框或回复区域时，可在此覆盖选择器配置（JSON 数组）。":
    "Timpa selector DOM (array JSON) jika pembaruan muse.ai mengganggu deteksi kotak input atau balasan di obrolan grup.",
  "保存适配覆盖": "Simpan Override",
  "喜欢欢迎点个 Star 支持，有新需求或问题欢迎提交 Issue。":
    "Beri Star di GitHub jika Anda menyukai Muse Switcher, atau buka Issue untuk masukan.",
  "开源仓库与反馈": "Repositori Open Source & Masukan",
  "数据目录：": "Folder Data:",
  "Skills 目录：": "Folder Skills:",
  "本地加密备份文件（.musebackup）": "Cadangan Terenkripsi Lokal (.musebackup)",
  "导入并增量合并": "Impor & Gabungkan",
  "WebDAV 端到端加密云同步": "Sinkronisasi Cloud WebDAV Terenkripsi E2EE",
  "加密上传": "Enkripsi & Unggah",
  "拉取合并": "Tarik & Gabungkan",
  "从旧版 Chrome 扩展迁移": "Migrasi dari Ekstensi Chrome Lama",
  "导入旧版扩展 JSON": "Impor JSON Ekstensi Lama",
  "登录或导入 Muse 账号": "Masuk atau Impor Akun Muse",
  "迁移旧版扩展备份": "Migrasi Cadangan Ekstensi Lama",
  "反馈": "Masukan",
  "已保存": "Tersimpan",
  "沉淀上下文": "Sematkan Konteks",
  "沉淀本轮": "Sematkan Sesi Ini",
  "@Muse 自动选号": "@Muse Pilih Akun Otomatis",
  "发给 Muse": "Kirim ke Muse",
  "挂到群聊": "Pasang ke Grup",
  "技能": "Skill",
  "安装自定义插件": "Pasang Plugin Kustom",
  "● 公网加密中继已连接": "● Relay E2EE Publik Terhubung",
  "手机互联 · Muse Relay": "Koneksi Ponsel · Muse Relay",
  "重新检查": "Periksa Ulang",
  "添加成员": "Tambah Anggota",
  "更新中": "Memperbarui",
  "已删除常用指令": "Prompt cepat dihapus",
  "已打开 Meta 账户中心（将自动同步真实登录邮箱）": "Pusat Akun Meta dibuka (email akan tersinkron otomatis)",
  "已重置配对密钥，旧设备需重新扫码配对": "Kunci pemasangan direset — pindai ulang QR di perangkat lama",
  "已沉淀到共享上下文": "Disematkan ke konteks bersama",
  "Webhook 结果已复制": "Hasil Webhook disalin",
  "Webhook 结果已填入 Muse 输入框": "Hasil Webhook dimasukkan ke kolom input Muse",
  "已更新站点适配规则": "Aturan adaptor situs diperbarui",
  "已恢复默认 Muse 站点适配规则": "Aturan adaptor situs default dipulihkan",
  "已同步当前账号额度、头像与状态": "Kuota, avatar & status akun disinkronkan",
  "正在逐个同步所有账号的额度、邮箱与状态…": "Menyinkronkan kuota, email & status semua akun…",
  "已复制当前 Muse 页面链接": "Tautan halaman Muse disalin",
  "已删除账号及其隔离数据目录": "Akun dan folder datanya telah dihapus",
  "准备中…": "Menyiapkan…",
  "正在同步额度…": "Menyinkronkan kuota…",
  "已登录 · 正在同步邮箱与额度…": "Sudah masuk · Menyinkronkan email & kuota…",
  "已登录（点邮箱图标识别）": "Sudah masuk (klik ikon email untuk deteksi)",
  "状态异常": "Galat",
  "同步额度中…": "Menyinkronkan kuota…",
  "点击切换": "Klik untuk pindah",
  "Muse Bot 工作中": "Muse Bot sedang bekerja",
  "等待授权确认": "Menunggu persetujuan",
  "在资源管理器中显示": "Tampilkan di Explorer",
  "在访达中显示": "Tampilkan di Finder",
  "排队中…": "Dalam antrean…",
  "发送中…": "Mengirim…",
  "生成中…": "Menghasilkan…",
  "失败": "Gagal",
  "正在等待回复…": "Menunggu balasan…",
  "无说明": "Tanpa deskripsi",
  "仅手动 (0)": "Manual saja (0)",
  "正在连接公网中继…": "Menghubungkan ke relay publik…",
  "未填写中继地址": "URL relay belum diisi",
  "已开启 · 点击关闭": "Aktif · Klik untuk matikan",
  "立即开启": "Aktifkan Sekarang",
  "检测中…": "Menguji…",
  "测试中继": "Uji Relay",
  "未知错误": "Kesalahan tidak diketahui",
  "已取消": "Dibatalkan",
  "正在自动更新…": "Memperbarui otomatis…",
  "网络连接中断，下载未完成": "Koneksi terputus; unduhan belum selesai",
  "重试自动更新": "Coba Perbarui Lagi",
  "立即自动更新并重启": "Perbarui & Mulai Ulang Sekarang",
  "账号设置与 Cookie 导入": "Pengaturan Akun & Impor Cookie",
  "新增 Muse 账号": "Tambah Akun Muse",
  "保存修改": "Simpan Perubahan",
  "创建并打开": "Buat & Buka",
  "编辑指令名称": "Ubah Nama Prompt",
  "新增指令名称": "Nama Prompt Baru",
  "添加指令": "Tambah Prompt",
  "编辑群聊": "Edit Obrolan Grup",
  "新建群聊": "Obrolan Grup Baru",
  "-p 或 exec {prompt}": "-p atau exec {prompt}",
  "编辑 Skill": "Edit Skill",
  "新建自定义 Skill": "Buat Skill Kustom Baru",
  "注入失败": "Gagal menyisipkan",
  "请先选中并打开一个 Muse 账号": "Pilih dan buka satu akun Muse terlebih dahulu",
  "端口范围需在 1024 ~ 65535 之间": "Port harus berada di antara 1024 dan 65535",
  "请先输入中继地址": "Masukkan URL relay terlebih dahulu",
  "填好 Cloudflare Worker 地址后再点测试，或点下方排障助手粘贴部署日志。":
    "Masukkan URL Cloudflare Worker terlebih dahulu, atau tempel log deploy di bawah untuk diagnosis.",
  "检测执行失败": "Uji koneksi gagal",
  "已复制修复命令到剪贴板": "Perintah perbaikan disalin ke clipboard",
  "已复制局域网配对链接": "Tautan pemasangan LAN disalin",
  "已复制公网加密配对链接": "Tautan pemasangan E2EE publik disalin",
  "正在测速…": "Menguji latensi…",
  "已添加外部 Agent": "Agen eksternal ditambahkan",
  "已保存群聊知识与技能": "Pengetahuan & skill grup disimpan",
  "已保存 Skill": "Skill disimpan",
  "标准一键部署命令如下：": "Perintah deploy standar satu baris:",
  "检测到终端报错": "Galat terminal terdeteksi",
  "未识别到具体错误或中继域名": "Tidak ada galat spesifik atau URL relay terdeteksi",
  "部署目录或命令不对（误触发了静态网站检测）": "Folder atau perintah salah (memicu deteksi situs statis)",
  "Cloudflare 免费版需使用 SQLite Durable Object 迁移": "Paket gratis Cloudflare memerlukan migrasi SQLite Durable Object",
  "Cloudflare 账号尚未开通 workers.dev 子域名": "Subdomain workers.dev belum diaktifkan di akun Cloudflare",
  "尚未登录 Cloudflare 账号或登录已过期": "Belum masuk ke Cloudflare atau sesi kedaluwarsa",
  "当前目录缺少中继配置文件（wrangler.toml）": "File konfigurasi relay (wrangler.toml) tidak ditemukan di folder ini",
  "终端网络无法连接 Cloudflare 接口": "Terminal tidak dapat menjangkau API Cloudflare",
  "日志显示已部署成功！正在自动为你实测连通性…": "Deploy berhasil! Menguji konektivitas secara langsung…",
  "已识别到中继地址，正在自动实测是否可用…": "URL relay terdeteksi — menguji konektivitas…",

  // Empty states, onboarding & shortcuts
  "二维码生成失败": "Gagal membuat kode QR",
  "正在同步额度与状态…": "Menyinkronkan kuota & status…",
  "待确认": "Menunggu",
  "秒切": "Instan",
  "暂无 Muse 账号。": "Belum ada akun Muse.",
  "点击右上角「添加账号」开始使用。": 'Klik "Tambah Akun" di kanan atas untuk memulai.',
  "未找到匹配的账号。": "Tidak ada akun yang cocok.",
  "暂无群聊。": "Belum ada obrolan grup.",
  "将多个 Muse 账号或外部 Agent 拉入同一群聊协作。":
    "Gabungkan beberapa akun Muse dan agen eksternal dalam satu obrolan grup.",
  "群聊列表": "Daftar Obrolan Grup",
  "可直接呼出 Skill 快捷补全。": "untuk memunculkan pelengkapan otomatis Skill.",
  "在一个桌面里，": "Dalam satu aplikasi desktop,",
  "并行驾驭多个 Muse": "Kelola Banyak Akun Muse Sekaligus",
  "告别浏览器反复扫码与 Cookie 串号。为每个 Meta Muse 账号分配独立 WebKit 容器、独立代理与额度探测，同时支持多号群聊与 SKILL.md 扩展。":
    "Tanpa login berulang atau cookie tercampur. Setiap akun Meta Muse berjalan di kontainer terisolasi dengan proxy khusus, pemantauan kuota, obrolan grup multi-akun, dan dukungan SKILL.md.",
  "原生容器隔离": "Isolasi Kontainer Asli",
  "每个账号独占独立 WKWebsiteDataStore、Cookie、代理与时区，无刷新秒切不串号。":
    "Penyimpanan, cookie, proxy, dan zona waktu terpisah untuk tiap akun agar bisa berpindah seketika.",
  "多号协同群聊": "Obrolan Grup Multi-Akun",
  "将多个 Muse 与外部 API/CLI 拉入同一群聊，支持并行讨论、评审流与按额度智能选号。":
    "Kolaborasi antar akun Muse dan agen API/CLI eksternal dengan mode paralel, ulasan, dan pemilihan akun otomatis berdasarkan kuota.",
  "技能与插件工作流": "Alur Kerja Skill & Plugin",
  "兼容标准 SKILL.md、页内 /slash 技能补全、工具权限自动审批与对话一键导出。":
    "Pustaka SKILL.md, pelengkapan /slash di halaman, persetujuan izin otomatis, dan ekspor Markdown.",
  "快捷键：": "Pintasan:",
  "⌘1–9 切号": "⌘1–9 Ganti Akun",
  "⌘[ / ] 上下号": "⌘[ / ] Sebelum/Berikut",
  "⌘\\ 侧栏": "⌘\\ Bilah Samping",
  "⌘\\\\ 侧栏": "⌘\\ Bilah Samping",
  "Ctrl+1–9 切号": "Ctrl+1–9 Ganti Akun",
  "Ctrl+[ / ] 上下号": "Ctrl+[ / ] Sebelum/Berikut",
  "Ctrl+\\ 侧栏": "Ctrl+\\ Bilah Samping",
  "Ctrl+\\\\ 侧栏": "Ctrl+\\ Bilah Samping",

  // Group chat & skills & plugins
  "将多个独立隔离的 Muse 账号与 OpenAI 兼容 API / 本地 CLI Agent 拉入群聊，支持并行讨论、评审流水线、A2A 接力与按额度自动选号。":
    "Gabungkan beberapa akun Muse terisolasi dengan API kompatibel OpenAI atau agen CLI lokal untuk diskusi paralel, alur ulasan, estafet A2A, dan pemilihan kuota otomatis.",
  "在下方输入问题，可点名特定成员、使用「@Muse 自动选号」按剩余额度智能路由，或直接发给全体成员。":
    "Ketik pertanyaan di bawah — sebut anggota tertentu, gunakan @Muse untuk pemilihan akun otomatis, atau kirim ke semua.",
  "协作模式": "Mode Kerja",
  "并行": "Paralel",
  "评审流": "Ulasan",
  "A2A接力": "Estafet A2A",
  "接力上限": "Batas Estafet",
  "@全体成员": "@Semua",
  "插件附带": "Dari Plugin",
  "内置预设：": "Preset Bawaan:",
  "目录：": "Folder:",
  "没有匹配的技能。": "Tidak ada skill yang cocok.",
  "内置": "Bawaan",
  "自定义": "Kustom",

  // Sync & Backup
  "加密备份与云同步": "Cadangan Terenkripsi & Sinkronisasi Cloud",
  "所有账号 Cookie、代理配置、群聊记录与 Skill/插件均采用本地 AES-256-GCM 端到端加密。":
    "Semua cookie akun, pengaturan proxy, riwayat obrolan grup, skill, dan plugin dienkripsi lokal dengan AES-256-GCM.",
  "口令仅在本地用于 PBKDF2-SHA256 密钥派生与加解密，绝不上传。导入采用增量合并，不会覆盖本地已有数据。":
    "Frasa sandi hanya dipakai secara lokal untuk enkripsi/dekripsi PBKDF2-SHA256 dan tidak pernah diunggah. Impor akan digabungkan tanpa menimpa data lokal.",
  "加密 / 解密口令（至少 4 位）": "Frasa Sandi Enkripsi / Dekripsi (min. 4 karakter)",
  "兼容坚果云、Nextcloud、AList / OpenList、NAS 等标准 WebDAV 服务（公网强制 HTTPS，局域网支持 HTTP）。":
    "Kompatibel dengan Nextcloud, Jianguoyun, AList/OpenList, dan NAS WebDAV (HTTPS wajib untuk publik).",
  "WebDAV 目录地址": "URL Folder WebDAV",
  "用户名": "Nama Pengguna",
  "应用密码": "Sandi Aplikasi",
  "同步文件名": "Nama File Sinkron",
  "测试连接": "Uji Koneksi",
  "选择旧版扩展导出的": "Pilih hasil ekspor ekstensi lama",
  "，一键迁移全部账号与登录态到独立桌面容器。": "untuk memindahkan semua akun dan sesi dengan sekali klik.",

  // Mobile Relay modal
  "未开启": "Mati",
  "正在启动局域网服务…": "Memulai server relay LAN…",
  "启用手机端远程连接": "Aktifkan Koneksi Jarak Jauh Ponsel",
  "电脑保持开机时，手机浏览器扫码即可像 App 一样控制所有 Muse 账号与群聊":
    "Pindai kode QR dari ponsel untuk mengontrol semua akun Muse dan obrolan grup dengan enkripsi E2EE.",
  "局域网 / Tailscale 直连": "Langsung via LAN / Tailscale",
  "公网加密中继 (4G/5G)": "Relay E2EE Publik (4G/5G)",
  "手机相机扫码即用（可添加到主屏幕）": "Pindai dengan kamera ponsel (Tambahkan ke Layar Utama untuk PWA)",
  "复制配对链接": "Salin Tautan Pemasangan",
  "本机浏览器预览": "Pratinjau di Browser",
  "点击上方「立即开启」后，将自动生成局域网 / Tailscale 扫码配对二维码。":
    "Aktifkan tombol di atas untuk membuat kode QR pemasangan LAN / Tailscale.",
  "监听端口": "Port Layanan",
  "应用端口": "Terapkan Port",
  "手机需与电脑在同一 Wi-Fi 或 Tailscale 虚拟局域网":
    "Ponsel dan komputer harus berada di Wi-Fi atau jaringan Tailscale yang sama",
  "Cloudflare Worker 中继地址（AES-256-GCM 端到端加密，服务器看不到明文）":
    "URL Relay Cloudflare Worker (enkripsi E2EE AES-256-GCM; server tidak melihat teks asli)",
  "保存并连接": "Simpan & Hubungkan",
  "查看 1 分钟部署说明": "Lihat Panduan Deploy 1 Menit",
  "🔧 部署报错 / 不确定好没好？粘贴终端输出一键排障":
    "🔧 Gagal deploy? Tempel output terminal untuk diagnosis instan",
  "自动识别常见部署报错，或自动提取网址并实测连通性":
    "Otomatis mendeteksi galat umum atau mengambil URL dan menguji konektivitas",
  "立即诊断": "Diagnosis",
  "原因：": "Penyebab:",
  "解决：": "Solusi:",
  "复制命令": "Salin Perintah",
  "4G / 5G 外网端到端加密配对码": "Kode QR Pemasangan E2EE Publik 4G / 5G",
  "加密密钥仅保存在二维码与本地设备中，中继服务器仅转发密文。":
    "Kunci enkripsi hanya tersimpan di kode QR dan perangkat Anda; server hanya meneruskan data terenkripsi.",
  "复制外网配对链接": "Salin Tautan Pemasangan Publik",
  "填入你的 Cloudflare Worker 中继地址并开启服务后，这里会生成外网端到端加密配对二维码。":
    "Masukkan URL Cloudflare Worker dan aktifkan relay untuk membuat kode QR E2EE publik.",
  "重置配对密钥": "Reset Kunci Pemasangan",
  "完成": "Selesai",

  // Downloads & Update modals
  "当前没有下载记录": "Belum ada riwayat unduhan",
  "下载管理 · 保存至「下载」文件夹": "Unduhan · Disimpan ke folder Downloads",
  "清空已完成": "Bersihkan yang Selesai",
  "打开下载文件夹": "Buka Folder Unduhan",
  "软件更新 · Muse Switcher": "Pembaruan · Muse Switcher",
  "⚠️ 自动更新失败（未重启）": "⚠️ Pembaruan otomatis gagal (belum dimulai ulang)",
  "点击下方「重试自动更新」将自动启用兼容通道重试；若网络仍受限，可点「前往 GitHub」手动下载安装包覆盖安装。":
    'Klik "Coba Perbarui Lagi" di bawah, atau buka GitHub Releases untuk mengunduh installer secara manual.',
  "前往 GitHub": "Buka GitHub",
  "稍后再说": "Nanti Saja",
  "知道了": "Mengerti",

  // Account, Quick Prompts, Group, Agent, Skill, Plugin modals
  "账号名称 / 备注名（留空则自动识别邮箱）": "Nama / Alias Akun (kosongkan untuk deteksi email otomatis)",
  "登录关联邮箱（修改后自动锁定，不会被 Muse 内绑定的收发信邮箱覆盖）":
    "Email Login (terkunci setelah diubah; tidak akan tertimpa email dalam aplikasi)",
  "备注说明（选填）": "Catatan (opsional)",
  "分组标签（选填，多个标签用逗号分隔）": "Tag Grup (opsional, pisahkan dengan koma)",
  "独立代理（选填，支持 HTTP / SOCKS5，如 http://127.0.0.1:7890）":
    "Proxy Khusus (opsional, HTTP / SOCKS5, mis. http://127.0.0.1:7890)",
  "自定义时区（选填，如 America/Los_Angeles、Asia/Shanghai）":
    "Zona Waktu Kustom (opsional, mis. Asia/Jakarta)",
  "导入 Cookie（可选，支持 JSON 数组 / Netscape cookies.txt / HTTP Cookie 请求头）":
    "Impor Cookie (opsional: array JSON / Netscape cookies.txt / header HTTP Cookie)",
  "提示：同时包含 .muse.ai 与 .meta.com Cookie 时，可自动识别真实邮箱。":
    "Tips: Sertakan cookie .muse.ai dan .meta.com agar email akun terdeteksi otomatis.",
  "管理常用 Prompt 快捷指令": "Kelola Prompt Cepat",
  "暂无常用指令，可在下方新增。": "Belum ada prompt cepat. Tambahkan di bawah.",
  "指令内容（点击胶囊填入 Muse 输入框，Shift+点击直接发送）":
    "Isi Prompt (klik untuk menyisipkan, Shift+Klik untuk langsung kirim)",
  "群聊名称": "Nama Obrolan Grup",
  "选择群成员（可多选 Muse 账号与外部 API/CLI Agent）":
    "Pilih Anggota (akun Muse dan agen API/CLI eksternal)",
  "暂无可选账号或外部 Agent，请先添加。": "Belum ada akun atau agen eksternal yang tersedia.",
  "保存群聊": "Simpan Obrolan Grup",
  "尚未添加外部 API 或 CLI Agent。": "Belum ada agen API atau CLI eksternal.",
  "外部 API / 本地 CLI Agent 管理": "Kelola Agen API Eksternal / CLI Lokal",
  "快速填充：": "Isi Cepat:",
  "Ollama 本地": "Ollama Lokal",
  "类型": "Tipe",
  "OpenAI 兼容 API": "API Kompatibel OpenAI",
  "本地 CLI 工具": "Tool CLI Lokal",
  "成员名称": "Nama Anggota",
  "CLI 命令": "Perintah CLI",
  "工作目录（选填）": "Folder Kerja (opsional)",
  "共享背景上下文（自动同步给所有群成员）": "Konteks Latar Bersama (tersinkron ke semua anggota)",
  "从全局 Skill 库一键引入：": "Ambil dari Pustaka Skill Global:",
  "当前群聊暂未挂载技能，点击上方按钮从 Skill 库引入。":
    "Belum ada skill di grup ini. Pilih salah satu dari atas.",
  "群聊知识库、技能与角色": "Pengetahuan, Skill & Peran Grup",
  "共享上下文": "Konteks Bersama",
  "成员角色": "Peran Anggota",
  "技能名称": "Nama Skill",
  "Slash 触发词 (/slug)": "Pemicu Slash (/slug)",
  "分类": "Kategori",
  "生效范围": "Cakupan",
  "全局（Muse 对话 + 群聊）": "Global (Obrolan Muse + Grup)",
  "仅 Muse 对话": "Hanya Obrolan Muse",
  "仅群聊": "Hanya Obrolan Grup",
  "简短描述": "Deskripsi Singkat",
  "保存 Skill": "Simpan Skill",
  "安装自定义 Muse 插件（JSON 清单）": "Pasang Plugin Muse Kustom (Manifes JSON)",
  "支持声明": "Mendukung deklarasi",
  "与": "dan",
  "填入示例插件": "Isi Contoh Plugin",
  "验证并安装": "Validasi & Pasang",
  "点击冷却时间（毫秒）": "Jeda Klik (md)",
  "额外拦截高危关键词（逗号分隔，命中则绝不自动点击）":
    "Kata Kunci Berbahaya Tambahan (pisah koma, tidak akan diklik otomatis)",
  "后台巡检间隔（分钟，0 为仅手动）": "Interval Pemeriksaan Latar (menit, 0 = manual)",
  "注入到 Muse 页面的自定义 CSS": "CSS Kustom yang Disisipkan ke Halaman Muse",

  // Placeholders & Tooltips
  "输入群聊问题（⌘/Ctrl + Enter 发送，支持 @成员名 或 @Muse）…":
    "Ketik pertanyaan grup (⌘/Ctrl + Enter kirim, dukung @anggota atau @Muse)…",
  "搜索技能名 / slug / 分类…": "Cari skill berdasarkan nama / slug / kategori…",
  "输入自定义口令…": "Masukkan frasa sandi kustom…",
  "例如 https://dav.jianguoyun.com/dav/muse-switcher/":
    "mis. https://dav.example.com/dav/muse-switcher/",
  "留空表示使用内置 Muse 适配规则…": "Kosongkan untuk memakai aturan bawaan Muse…",
  "例如：wss://muse-switcher-relay.your-name.workers.dev":
    "mis. wss://muse-switcher-relay.nama-anda.workers.dev",
  "把终端的报错信息（如 ✘ [ERROR] ...）或部署后打印的网址整段粘贴到这里…":
    "Tempel output galat terminal atau URL Worker hasil deploy di sini…",
  "例如 Muse 主号 / work@gmail.com": "mis. Muse Utama / kerja@gmail.com",
  "留空则重新从 Meta 账户中心自动识别": "Kosongkan untuk deteksi otomatis dari Pusat Akun Meta",
  "如：Plus 订阅 / 备用号": "mis. Akun Pro / cadangan",
  "例如：主力, 调研, 免费备用": "mis. utama, riset, cadangan",
  "留空则跟随系统代理": "Kosongkan untuk mengikuti proxy sistem",
  "留空跟随系统时区": "Kosongkan untuk mengikuti zona waktu sistem",
  "粘贴 muse.ai（及可选 meta.com）Cookie，系统自动过滤其他域名…":
    "Tempel cookie muse.ai (dan opsional meta.com); domain lain difilter otomatis…",
  "例如：翻译成英文 / 生成周报": "mis. Terjemahkan ke Inggris / Ringkasan Mingguan",
  "输入完整提示词…": "Masukkan teks prompt lengkap…",
  "例如：架构评审组 / Muse 讨论群": "mis. Tim Review Arsitektur / Grup Diskusi Muse",
  "如 DeepSeek / Claude-Code": "mis. DeepSeek / Claude Code",
  "输入项目背景、目标约束或已沉淀的讨论结论…":
    "Masukkan latar belakang proyek, batasan, atau kesimpulan diskusi…",
  "例如：资深架构师 / 安全审计官 / 产品经理":
    "mis. Arsitek Utama / Auditor Keamanan / Manajer Produk",
  "如：代码安全审查": "mis. Audit Keamanan Kode",
  "如：sec-review": "mis. sec-review",
  "工程 / 调研 / 写作": "Teknik / Riset / Penulisan",
  "一句话说明这个技能做什么": "Ringkasan singkat kegunaan skill ini",
  "输入详细的提示词或工作流指令…": "Masukkan instruksi prompt atau alur kerja secara rinci…",
  "粘贴插件清单 JSON…": "Tempel manifes JSON plugin…",
  "例如：drop table, 生产环境, 格式化": "mis. drop table, produksi, format",
  "查看下载进度与文件": "Lihat progres unduhan & file",
  "查看最近下载的文件": "Lihat file yang baru diunduh",
  "已后台预热，点击即可秒切": "Siaga di latar belakang — klik untuk pindah seketika",
  "已置顶": "Disematkan",
  "账号设置 / 标签 / 代理 / Cookie": "Pengaturan akun / tag / proxy / cookie",
  "点击立即切换到该账号处理确认": "Klik untuk membuka akun ini dan meninjau persetujuan",
  "刷新所有账号额度": "Segarkan kuota semua akun",
  "删除群聊": "Hapus obrolan grup",
  "填入当前 Muse 对话框": "Masukkan ke kolom input Muse aktif",
  "导出 SKILL.md": "Ekspor SKILL.md",
  "导出插件 JSON": "Ekspor JSON Plugin",
  "卸载插件": "Hapus Plugin",
  "立即作废旧二维码与已配对手机": "Segera batalkan kode QR lama dan ponsel terpasang",
  "移除": "Hapus",
  "最多 3 个（更流畅）": "Maksimal 3 (Lebih Cepat)",
  "最多 8 个（全预热）": "Maksimal 8 (Semua Siaga)",
  "后台账号静默休眠（降低同 IP 风控）": "Hibernasi & Hemat Memori Akun Latar Belakang",
  "切走后自动暂停隐藏账号的后台长连接与心跳请求，减少同网络下的并发活动并节省内存与电量；切回时自动无感恢复。":
    "Menjeda koneksi latar belakang setelah berpindah akun dan otomatis melepas WebView menganggur setelah 4 menit untuk hemat RAM & baterai (sesi tetap aman di disk).",
  "后台任务完成与授权提醒（macOS 系统通知）": "Notifikasi Penyelesaian & Persetujuan Latar Belakang",
  "后台任务完成与授权提醒（系统通知）": "Notifikasi Penyelesaian & Persetujuan Latar Belakang",
  "当后台或最小化的 Muse 账号完成回复，或等待授权确认时，发送系统通知，点击直达对应账号。":
    "Kirim notifikasi desktop saat akun di latar belakang selesai membalas atau meminta persetujuan tool.",
  "关闭窗口时最小化到系统托盘": "Perkecil ke System Tray Saat Ditutup",
  "保留菜单栏快捷入口与后台保活状态。": "Pertahankan pintasan tray dan status latar belakang saat jendela ditutup.",
  "后台静默保活 / 额度巡检间隔": "Interval Pemeriksaan Kuota & Sesi Latar",
  "按设定间隔静默巡检账号额度与会话状态。": "Segarkan kuota akun dan status sesi secara diam-diam sesuai interval.",
  "立即释放后台内存": "Bebaskan Memori Latar Belakang",
  "立即卸载所有非当前展示的后台 WebView 进程以释放内存（账号登录态与 Cookie 会完整保留在本地磁盘）。":
    "Segera lepas semua proses WebView latar belakang untuk menghemat RAM (sesi login & cookie tetap tersimpan di disk).",
  "释放内存": "Bebaskan RAM",
  "全局呼出快捷键": "Pintasan Global Tampil/Sembunyi",
  "快捷键": "Pintasan",
  "外观与个性化": "Tampilan & Personalisasi",
  "头像动态主题色": "Warna Aksen Dinamis dari Avatar",
  "开启后根据当前选中账号头像提取强调色（默认关闭，保持原生蓝白/深色质感）。":
    "Sesuaikan warna aksen dari avatar akun aktif secara halus (default mati).",
  "数据目录与高级适配": "Folder Data & Adaptor Situs",
  "本地数据目录": "Folder Data Lokal",
  "技能目录": "Folder Skill",
  "站点选择器覆写（高级）": "Override Adaptor Situs (Lanjutan)",
  "保存覆写": "Simpan Override",
  "恢复默认": "Pulihkan Default",
  "外观与语言": "Tampilan & Bahasa",
  "隐私与安全": "Privasi & Keamanan",
  "每 15 分钟": "Setiap 15 menit",
  "每 30 分钟": "Setiap 30 menit",
  "每 60 分钟": "Setiap 60 menit",
  "每 2 小时": "Setiap 2 jam",
  "关闭定时巡检": "Nonaktif",

  // Group chat, skills, plugins, sync
  "创建一个 Muse 多号协作群聊": "Buat Obrolan Grup Multi-Akun Muse",
  "创建群聊": "Buat Obrolan Grup",
  "Skill 技能库（兼容 SKILL.md）": "Pustaka Skill (Kompatibel SKILL.md)",
  "Muse 插件管理": "Manajemen Plugin Muse",
  "加密备份与跨设备同步": "Cadangan Terenkripsi & Sinkronisasi Lintas Perangkat",
  "导出加密备份": "Ekspor Cadangan Terenkripsi",
  "导入加密备份": "Impor Cadangan Terenkripsi",
  "保存配置": "Simpan Konfigurasi",
  "取消": "Batal",
  "确定": "Konfirmasi",
  "保存": "Simpan",
  "关闭": "Tutup",
  "删除": "Hapus",
  "编辑": "Edit",
  "刷新": "Segarkan",
  "新建": "Baru",
  "导入": "Impor",
  "清空": "Kosongkan",
  "启用": "Aktif",
  "已禁用": "Nonaktif",
  "已启用": "Aktif",
  "发送": "Kirim",
  "重试": "Coba Lagi",
  "复制": "Salin",
  "手机互联（Muse Relay）": "Koneksi Ponsel (Muse Relay)",
  "已停止": "Berhenti",
  "运行中": "Berjalan",
  "全部成员": "Semua Anggota",
  "并行讨论": "Paralel",
  "评审流水线": "Alur Ulasan",
  "A2A 接力": "Estafet A2A",
  "新话题": "Topik Baru",
  "知识库": "Konteks Bersama",
  "外部 Agent": "Agen Eksternal",
  "添加外部 Agent": "Tambah Agen Eksternal",
  "导入本地 .md": "Impor .md",
  "扫描文件夹": "Pindai Folder",
  "跨号同步": "Sinkron Antar Akun",
  "技能库": "Skill",
  "插件": "Plugin",
  "释放后台容器内存": "Bebaskan Memori WebView Latar Belakang",
};

const REGEX_RULES_ID: Array<[RegExp, string]> = [
  [/^当前\s*v([\d.]+)$/, "Versi v$1"],
  [/^当前版本\s*v([\d.]+)$/, "Versi saat ini v$1"],
  [/^最新\s*v([\d.]+)$/, "Terbaru v$1"],
  [/^安装包约\s*(.+)$/, "Installer ~$1"],
  [/^知识与技能\s*\((\d+)\)$/, "Pengetahuan & Skill ($1)"],
  [/^群聊技能\s*\((\d+)\)$/, "Skill Grup ($1)"],
  [/^配置插件[：:]\s*(.+)$/, "Atur Plugin: $1"],
  [/^●\s*局域网服务运行中\s*\(端口\s*(\d+)\)$/, "● Relay LAN Berjalan (Port $1)"],
  [/^(\d+)\s*个账号等待确认[：:]\s*(.+)$/, "$1 akun menunggu persetujuan: $2"],
  [/^(\d+)\s*人$/, "$1 anggota"],
  [/^(\d+)\s*跳$/, "$1 estafet"],
  [/^(\d+)\s*条消息\s*·\s*(.+)$/, "$1 pesan · $2"],
  [/^(\d+)\s*个技能已启用$/, "$1 skill aktif"],
  [/^(\d+)\s*成员$/, "$1 anggota"],
  [/^(\d+)\s*群聊\s*·\s*(\d+)\s*外部成员$/, "$1 grup · $2 eksternal"],
  [/^自动选号:\s*(.+)$/, "Rute otomatis: $1"],
  [/^当前已是最新版本\s*[（(]?\s*v?([\d.]+)\s*[）)]?$/, "Versi sudah paling baru (v$1)"],
  [/^发现新版本\s*v?([\d.]+).*$/, "Versi baru v$1 tersedia"],
  [/^正在更新至\s*v?([\d.]+).*$/, "Memperbarui ke v$1, aplikasi akan dimulai ulang otomatis…"],
  [/^已完成全部\s*(\d+)\s*个账号的额度与状态同步$/, "Kuota & status $1 akun telah disinkronkan"],
  [/^已清空旧会话并为「(.+)」导入\s*(\d+)\s*条 Cookie$/, 'Sesi lama dibersihkan dan $2 cookie diimpor untuk "$1"'],
  [/^已删除账号「(.+)」$/, 'Akun "$1" dihapus'],
  [/^已清理「(.+)」会话数据，请重新登录$/, 'Sesi "$1" dibersihkan — silakan login ulang'],
  [/^已复制\s*(\d+)\s*条 Cookie[（(]([^）)]+)[）)]$/, "$1 cookie disalin ($2)"],
  [/^已切换至额度最充裕的「(.+)」$/, 'Berpindah ke akun kuota terbanyak "$1"'],
  [/^已切至「(.+)」并将最近对话上下文填入输入框.*$/, 'Berpindah ke "$1" dan konteks obrolan dimasukkan ke kotak input'],
  [/^已保存常用指令「(.+)」$/, 'Prompt cepat "$1" disimpan'],
  [/^已导出\s*(\d+)\s*段对话至\s*(.+)$/, "$1 pesan diekspor ke $2"],
  [/^已导入\s*(\d+)\s*个 SKILL\.md$/, "$1 file SKILL.md diimpor"],
  [/^已导出\s*(.+)$/, "$1 diekspor"],
  [/^已将「(.+)」挂载到群聊「(.+)」$/, '"$1" dipasang ke grup "$2"'],
  [/^已保存插件「(.+)」配置$/, 'Konfigurasi plugin "$1" disimpan'],
  [/^已安装插件「(.+)」$/, 'Plugin "$1" terpasang'],
  [/^已导出插件「(.+)」$/, 'Plugin "$1" diekspor'],
  [/^已卸载插件「(.+)」$/, 'Plugin "$1" dihapus'],
  [/^Webhook「(.+)」执行成功$/, 'Webhook "$1" berhasil dijalankan'],
  [/^已加密导出\s*(\d+)\s*个账号$/, "$1 akun dienkripsi & diekspor"],
  [/^增量导入完成[：:]新增\s*(\d+)\s*个账号、(\d+)\s*个技能$/, "Impor selesai: +$1 akun, +$2 skill"],
  [/^已从旧版 Chrome 扩展迁移\s*(\d+)\s*个 Muse 账号$/, "$1 akun Muse dimigrasi dari ekstensi Chrome lama"],
  [/^已加密上传\s*(\d+)\s*个账号至 WebDAV$/, "$1 akun dienkripsi & diunggah ke WebDAV"],
  [/^WebDAV 拉取合并完成[：:]新增\s*(\d+)\s*账号$/, "Sinkronisasi WebDAV selesai: +$1 akun"],
  [/^正在检查更新.*$/, "Memeriksa pembaruan…"],
  [/^检查更新失败[：:]\s*(.+)$/, "Gagal memeriksa pembaruan: $1"],
  [/^新版本\s*v([\d.]+)$/, "Baru v$1"],
  [/^更新中\s*(\d+)%$/, "Memperbarui $1%"],
  [/^剩余\s*(\d+)\s*天$/, "Sisa $1h"],
  [/^剩余\s*(\d+)\s*小时$/, "Sisa $1j"],
  [/^(\d+)\s*天$/, "$1h"],
  [/^(\d+)\s*小时$/, "$1j"],
  [/^免费版\s*[·•]?\s*(\d+)%$/, "Gratis $1%"],
  [/^专业版\s*[·•]?\s*(\d+)%$/, "Pro $1%"],
  [/^基础版\s*[·•]?\s*(\d+)%$/, "Dasar $1%"],
  [/^团队版\s*[·•]?\s*(\d+)%$/, "Tim $1%"],
  [/^额外\s*(\d+)%$/, "Ekstra $1%"],
  [/^已使用\s*(\d+)%$/, "Terpakai $1%"],
  [/^已使用\s*(\d+)%\s*（剩余\s*([^）]+)）$/, "Terpakai $1% (sisa $2)"],
  [/^周限额重置时间[：:]\s*(.+)$/, "Reset mingguan: $1"],
  [/^基础已满\s*·\s*额外\s*(\d+)%$/, "Dasar penuh · Ekstra $1%"],
  [/^(\d+)\s*账号\s*·\s*(\d+)\s*已预热$/, "$1 akun · $2 siaga"],
  [/^(\d+)\s*账号$/, "$1 akun"],
  [/^⌘1-9\s*切号$/, "⌘1-9 Ganti"],
  [/^Ctrl\+1-9\s*切号$/, "Ctrl+1-9 Ganti"],
  [/^正在呈现「(.+)」的独立 Muse 会话容器…$/, 'Memuat kontainer Muse terisolasi untuk "$1"…'],
  [/^「(.+)」等待确认\s*\/\s*批准$/, '"$1" menunggu persetujuan'],
  [/^已释放\s*(\d+)\s*个后台容器内存$/, "$1 WebView latar belakang dibebaskan"],
  [/^暂无可释放的后台容器$/, "Tidak ada WebView latar belakang untuk dibebaskan"],
  [/^已发送「(.+)」$/, '"$1" terkirim'],
  [/^已填入「(.+)」到 Muse 输入框$/, '"$1" dimasukkan ke kotak input'],
  [/^已向左右双号发送「(.+)」$/, '"$1" dikirim ke kedua panel'],
  [/^已将「(.+)」同步填入左右双号$/, '"$1" dimasukkan ke kedua panel'],
  [/^已将技能「(.+)」填入 Muse 输入框$/, 'Skill "$1" dimasukkan ke kotak input'],
  [/^已将技能「(.+)」同步填入左右双号$/, 'Skill "$1" dimasukkan ke kedua panel'],
  [/^(\d+)\s*个账号等待确认\/批准$/, "$1 akun menunggu persetujuan"],
];

const ID_MONTHS = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

function localizeEmbeddedUnitsId(text: string): string {
  if (!/[\u4e00-\u9fff]/.test(text)) return text;
  let out = text;
  out = out.replace(/(\d{1,2})\s*月\s*(\d{1,2})\s*日/g, (_m, mo, day) => {
    const idx = Number(mo) - 1;
    const mon = idx >= 0 && idx < 12 ? ID_MONTHS[idx] : `${mo}/`;
    return mon.endsWith("/") ? `${mon}${day}` : `${day} ${mon}`;
  });
  out = out.replace(/([\d.]+)\s*亿\s*个?\s*词元/g, (_m, num) => {
    const b = Number(num) / 10;
    const fmt = Number.isFinite(b) ? (Number.isInteger(b) ? String(b) : b.toFixed(1).replace(/\.0$/, "")) : num;
    return `${fmt}M token`;
  });
  out = out.replace(/([\d.]+)\s*万\s*个?\s*词元/g, (_m, num) => {
    const n = Number(num);
    if (!Number.isFinite(n)) return `${num}0rb token`;
    if (n >= 100) return `${(n / 100).toFixed(1).replace(/\.0$/, "")}jt token`;
    return `${(n * 10).toFixed(0)}rb token`;
  });
  out = out.replace(/([\d.,]+)\s*个?\s*词元/g, "$1 token");
  out = out.replace(/明天/g, "Besok").replace(/今天/g, "Hari ini");
  return out;
}

export function translateZhToId(raw: string, fallbackEn?: string): string {
  if (!raw || !/[\u4e00-\u9fff]/.test(raw)) return raw;
  const trimmed = raw.trim();
  if (!trimmed) return raw;

  const exact = EXACT_PHRASES_ID[trimmed];
  if (exact) {
    return raw.replace(trimmed, exact);
  }
  for (const [pattern, replacement] of REGEX_RULES_ID) {
    if (pattern.test(trimmed)) {
      const replaced = localizeEmbeddedUnitsId(trimmed.replace(pattern, replacement));
      return raw.replace(trimmed, replaced);
    }
  }
  const unitPass = localizeEmbeddedUnitsId(trimmed);
  if (unitPass !== trimmed) {
    return raw.replace(trimmed, unitPass);
  }
  if (fallbackEn) return fallbackEn;
  // Fallback to English dictionary so raw Chinese never leaks in Indonesian mode
  return translateZhToEn(raw);
}

export function applyIndonesianDomPass(root: HTMLElement): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node: Node | null = walker.nextNode();
  while (node) {
    const parent = node.parentElement;
    if (parent && !SKIP_TAGS.has(parent.tagName) && !parent.closest('[data-no-i18n="1"]')) {
      const val = node.nodeValue;
      if (val && /[\u4e00-\u9fff]/.test(val)) {
        const next = translateZhToId(val);
        if (next !== val) node.nodeValue = next;
      }
    }
    node = walker.nextNode();
  }

  root.querySelectorAll<HTMLElement>("[placeholder], [title]").forEach((el) => {
    if (el.closest('[data-no-i18n="1"]')) return;
    const ph = el.getAttribute("placeholder");
    if (ph && /[\u4e00-\u9fff]/.test(ph)) {
      const next = translateZhToId(ph);
      if (next !== ph) el.setAttribute("placeholder", next);
    }
    const title = el.getAttribute("title");
    if (title && /[\u4e00-\u9fff]/.test(title)) {
      const next = translateZhToId(title);
      if (next !== title) el.setAttribute("title", next);
    }
  });
}

export function applyEnglishDomPass(root: HTMLElement): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let node: Node | null = walker.nextNode();
  while (node) {
    const parent = node.parentElement;
    if (parent && !SKIP_TAGS.has(parent.tagName) && !parent.closest('[data-no-i18n="1"]')) {
      const val = node.nodeValue;
      if (val && /[\u4e00-\u9fff]/.test(val)) {
        const next = translateZhToEn(val);
        if (next !== val) node.nodeValue = next;
      }
    }
    node = walker.nextNode();
  }

  root.querySelectorAll<HTMLElement>("[placeholder], [title]").forEach((el) => {
    if (el.closest('[data-no-i18n="1"]')) return;
    const ph = el.getAttribute("placeholder");
    if (ph && /[\u4e00-\u9fff]/.test(ph)) {
      const next = translateZhToEn(ph);
      if (next !== ph) el.setAttribute("placeholder", next);
    }
    const title = el.getAttribute("title");
    if (title && /[\u4e00-\u9fff]/.test(title)) {
      const next = translateZhToEn(title);
      if (next !== title) el.setAttribute("title", next);
    }
  });
}
