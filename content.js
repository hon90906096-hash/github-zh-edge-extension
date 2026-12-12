(function () {
  'use strict';

  /* ===================== 翻译映射表（英文原文 → 简体中文） ===================== */
  const ZH = {
    /* ---------- 全局 / 顶部导航 ---------- */
    'Skip to content': '跳到正文',
    'Skip to contributions year list': '跳转到贡献年度列表',
    'Homepage': '主页',
    'Sign in': '登录',
    'Sign up': '注册',
    'Products': '产品',
    'Developers': '开发者',
    'Businesses': '企业客户',
    'Resources': '资源',
    'Pricing': '定价',
    'Search or jump to, type / to search': '搜索或跳转，按 / 唤起搜索',
    'Sign up for GitHub': '注册 GitHub',
    'Enter your email': '输入您的邮箱',
    'Reload': '重新加载',
    'Appearance settings': '外观设置',
    'Close': '关闭',
    'Close navigation menu': '关闭导航菜单',
    'Toggle navigation': '切换导航',
    'Dismiss error': '关闭错误提示',

    /* ---------- 产品下拉菜单 ---------- */
    'GitHubRepository hosting, code review, and collaboration': 'GitHub 仓库托管、代码评审与协作',
    'ActionsCI/CD and automation': 'Actions：CI/CD 与自动化',
    'Code QualityQuality analysis, fixes, and enforcement': '代码质量：分析、修复与管控',
    'CodespacesCloud development environments': 'Codespaces：云端开发环境',
    'Code SecurityVulnerability detection and remediation': '代码安全：漏洞检测与修复',
    'Secret ProtectionSecret scanning and leak prevention': '密钥保护：密钥扫描与防泄露',
    'All Features': '全部功能',
    'Platform': '平台',
    'Build & Ship': '构建与交付',
    'Secure': '安全',
    'Learn': '学习',
    'By Stage': '按阶段',
    'By Industry': '按行业',
    'Evaluate GitHub': '评估 GitHub',
    'Add-ons': '附加组件',
    'Learn & Connect': '学习与交流',
    'Support': '支持',
    'Documentation': '文档',
    'Training': '培训',
    'Certifications': '认证',
    'Build with Copilot': '基于 Copilot 构建',
    'Customize Copilot': '定制 Copilot',
    'Integrations': '集成',
    'Trending repos': '热门仓库',
    'GitHub Sponsors': 'GitHub 赞助',
    'Developer articles': '开发者文章',
    'Enterprises': '大型企业',
    'Small and medium teams': '中小型团队',
    'Startups': '初创企业',
    'Nonprofits': '非营利组织',
    'Healthcare': '医疗行业',
    'Financial services': '金融服务',
    'Manufacturing': '制造业',
    'Government': '政府机构',
    'See all industries': '查看全部行业',
    'Why GitHub': '为什么选择 GitHub',
    'Customer Stories': '客户案例',
    'Business insights': '商业洞察',
    'Trust Center': '信任中心',
    'GitHub Advanced SecurityEnterprise-grade code security': 'GitHub 高级安全：企业级代码安全',
    'Copilot for businessEnterprise-grade AI features': 'Copilot 商业版：企业级 AI 功能',
    'Premium SupportEnterprise-grade 24/7 support': '高级支持：企业级 7×24 支持',
    'Resource center': '资源中心',
    'Blog': '博客',
    'Events & webinars': '活动与网络研讨会',
    'Community Forum': '社区论坛',
    'Customer support': '客户支持',
    'GitHub Status': 'GitHub 服务状态',
    'About': '关于',
    'Partners': '合作伙伴',
    'Changelog': '更新日志',

    /* ---------- 仓库顶部标签页 ---------- */
    'Code': '代码',
    'Issues': '议题',
    'Pull requests': '拉取请求',
    'Actions': '工作流',
    'Projects': '项目板',
    'Wiki': '维基',
    'Security and quality': '安全与质量',
    'Insights': '洞察',
    'More items': '更多项目',

    /* ---------- 仓库主页 ---------- */
    'Star': '标星',
    'Fork': '复刻',
    'Watch': '关注',
    'main branch': '主分支',
    'Branches': '分支',
    'Tags': '标签',
    'Go to file': '浏览文件',
    'Commits': '提交记录',
    'View commit history for this file.': '查看此文件的提交历史。',
    'Folders and files': '目录与文件',
    'Files': '文件列表',
    'View all files': '查看全部文件',
    'Topics': '话题',
    'Latest commit': '最新提交',
    'Name': '名称',
    'Last commit message': '最近提交信息',
    'Last commit date': '最近提交时间',
    'Outline': '大纲',
    'Used by': '使用方',
    'watching': '关注中',
    'Stars': '标星',
    'Repository files navigation': '仓库文件导航',
    'Languages': '语言',
    'Releases': '版本发布',
    'Contributors': '贡献者',
    'Activity': '动态',
    'Report repository': '举报仓库',
    'Custom properties': '自定义属性',
    'Code of conduct': '行为准则',
    'Contributing': '贡献指南',
    'Security policy': '安全政策',
    'README': '说明文档',
    'MIT license': 'MIT 许可证',
    'Latest': '最新',
    'GitHub Homepage': 'GitHub 主页',

    /* ---------- Issues 议题列表 ---------- */
    'New issue': '新建议题',
    'Assigned to me': '分配给我',
    'Created by me': '我创建的',
    'Mentioned': '提及我的',
    'Recent activity': '最近动态',
    'Views': '视图',
    'Milestones': '里程碑',
    'Labels': '标签',
    'Open': '打开',
    'Closed': '已关闭',
    'Active': '活跃',
    'Filter by author': '按作者筛选',
    'Filter by labels': '按标签筛选',
    'Filter by projects': '按项目筛选',
    'Filter by milestones': '按里程碑筛选',
    'Filter by assignees': '按负责人筛选',
    'Filter by issue type': '按议题类型筛选',
    'Filter by label': '按标签筛选',
    'Filter by reviews': '按评审筛选',
    'Filter by assignee': '按负责人筛选',
    'Sort by': '排序方式',
    'Sort by Newest descending': '排序：最新（降序）',
    'Newest descending': '最新（降序）',
    'Newest ascending': '最新（升序）',
    'Oldest': '最早',
    'Most commented': '评论最多',
    'Least commented': '评论最少',
    'Most reactions': '反馈最多',
    'Least reactions': '反馈最少',
    'Most recently updated': '最近更新',
    'Least recently updated': '最久未更新',
    'Previous': '上一页',
    'Next Page': '下一页',
    'Next page': '下一页',
    'Collapse sidebar': '收起侧边栏',

    /* ---------- Pull Requests 拉取请求 ---------- */
    'New pull request': '新建拉取请求',

    /* ---------- Actions 工作流 ---------- */
    'All workflows': '所有工作流',
    'Management': '管理',
    'Caches': '缓存',
    'Deployments': '部署',
    'Lockfile': '锁定文件',
    'Show more': '显示更多',
    'Auto-refresh': '自动刷新',
    'Workflow': '工作流',
    'Event': '事件',
    'Status': '状态',
    'Branch': '分支',
    'Actor': '执行者',

    /* ---------- Insights 仓库洞察 ---------- */
    'Repository insights': '仓库洞察',
    'Pulse': '概览',
    'Community standards': '社区标准',
    'Code frequency': '代码频率',
    'Dependency graph': '依赖图谱',
    'Network': '参与网络',
    'Forks': '复刻数量',
    'Watchers': '关注者',
    'View as data table': '以数据表查看',
    'Chart': '图表',

    /* ---------- 文件查看页 ---------- */
    'Blame': '追溯',
    'History': '提交历史',
    'Raw': '原始文件',
    'Preview': '预览',
    'Top': '回到顶部',
    'Permalink': '永久链接',

    /* ---------- 议题 / PR 详情页 ---------- */
    'Sign in to comment': '登录后发表评论',
    'Sign up for free': '免费注册',
    'Open in GitHub Copilot app': '在 Copilot 应用中打开',
    'Assignees': '负责人',
    'Assignee': '负责人',
    'Reviews': '评审',
    'Reviewers': '评审者',
    'Label': '标签',
    'Milestone': '里程碑',
    'Notifications': '通知',
    'Subscribe': '订阅',
    'Unsubscribe': '取消订阅',
    'Linked pull requests': '关联拉取请求',
    'Development': '开发',
    'Acknowledge third-party pull requests': '确认第三方拉取请求',

    /* ---------- 页脚 ---------- */
    'Terms': '条款',
    'Privacy': '隐私',
    'Security': '安全',
    'Community': '社区',
    'Contact': '联系我们',
    'Manage cookies': 'Cookie 管理',
    'Do not share my personal information': '请勿共享我的个人信息',

    /* ---------- 通用按钮 / 状态 ---------- */
    'New': '新建',
    'Edit': '编辑',
    'Delete': '删除',
    'Close issue': '关闭议题',
    'Reopen': '重新打开',
    'Merge': '合并',
    'Review': '评审',
    'Comment': '评论',
    'Copy link': '复制链接',
    'Open in new tab': '在新标签页打开',
    'Copy': '复制',
    'Loading': '加载中…',
    'forks': '复刻',
    'stars': '标星',
    'watchers': '关注者',

    /* ---------- 登录后工作台 Dashboard ---------- */
    'Dashboard': '工作台',
    'Home': '主页',
    'Feed': '动态流',
    'Pin your homepage': '固定首页',
    'Choose whether github.com opens to Home or Feed. Select the pin next to either one.': '选择打开 github.com 时进入主页还是动态流，点击旁侧图钉即可固定。',
    'Got it': '知道了',
    'Top repositories': '常用仓库',
    'Ask anything. Type @ to attach references': '输入任何问题，输入 @ 可附加引用',
    'Chat (Personal)': '聊天（个人）',
    'Cloud': '云端',
    'The GitHub Copilot app': 'GitHub Copilot 应用',
    'An agent-driven desktop experience built natively on GitHub.': '基于 GitHub 原生打造的智能体桌面应用。',
    'Download for Windows': '下载 Windows 版',
    'View all': '查看全部',
    'No pull requests found, try a different filter.': '未找到拉取请求，可尝试其他筛选条件。',
    'No issues found, try a different filter.': '未找到议题，可尝试其他筛选条件。',
    'Latest from our changelog': '更新日志最新动态',
    'View changelog': '查看更新日志',
    'Full Changelog': '完整更新日志',
    'Type / to search': '输入 / 搜索',
    'Search': '搜索',
    'Repositories': '仓库',
    'Organizations': '组织',

    /* ---------- 登录后导航 / 个人菜单 ---------- */
    'New repository': '新建仓库',
    'New organization': '新建组织',
    'New project': '新建项目',
    'Explore': '探索',
    'Settings': '设置',
    'Sign out': '退出登录',
    'Your profile': '个人资料',
    'Your repositories': '我的仓库',
    'Your organizations': '我的组织',
    'Your projects': '我的项目',
    'Saved replies': '快捷回复',

    /* ---------- 个人主页 Profile ---------- */
    'Overview': '概览',
    'Packages': '软件包',
    'Pinned': '置顶',
    'Unfollow': '取消关注',
    'Follow': '关注',
    'Sponsor': '赞助',
    'followers': '关注者',
    'following': '正在关注',
    'Followers': '关注者',
    'Following': '正在关注',
    'Contributions': '贡献记录',
    'Achievements': '成就',
    'Edit profile': '编辑资料',
    'Popular repositories': '常用仓库',
    'Highlights': '精选',
    'People': '成员',
    'Sponsoring': '赞助中',
    'Sponsors': '赞助者',
    'Private Sponsor': '私有赞助者',
    'Draft': '草稿',
    'Expand': '展开',
    'Collapse': '收起',
    'Get Involved': '参与贡献',
    'repository': '仓库',
    'repositories': '仓库',
    'Created': '已创建',
    'Reviewed': '已评审',
    'Show more activity': '显示更多动态',
    'Learn how we count contributions': '了解我们如何统计贡献',
    'Less': '收起',
    'More': '展开',
    'Some pull requests not shown.': '部分拉取请求未显示。',
    'Some pull request reviews not shown.': '部分拉取请求评审未显示。',
    'No contributions.': '当日无贡献。',
    'Low contributions.': '贡献较少。',
    'Medium-low contributions.': '中低贡献。',
    'Medium-high contributions.': '中高贡献。',
    'High contributions.': '贡献较多。',
    'South Korea': '韩国',
    'Mon': '周一', 'Tue': '周二', 'Wed': '周三', 'Thu': '周四',
    'Fri': '周五', 'Sat': '周六', 'Sun': '周日',
    'Sunday': '周日', 'Monday': '周一', 'Tuesday': '周二', 'Wednesday': '周三',
    'Thursday': '周四', 'Friday': '周五', 'Saturday': '周六',
    'Day of Week': '星期',
    'Block user': '屏蔽用户',
    'blocking users': '屏蔽该用户',
    'Add an optional note': '添加可选备注',
    'Report abuse': '举报滥用',
    'reporting abuse': '举报滥用行为',
    'Company': '公司',
    'GitHub Universe': 'GitHub Universe 大会',
    'Pro': '专业版',
    'Contribution activity': '贡献动态',
    'Block or report user': '屏蔽或举报该用户',
    'January': '1月', 'February': '2月', 'March': '3月', 'April': '4月',
    'June': '6月', 'July': '7月', 'August': '8月', 'September': '9月',
    'October': '10月', 'November': '11月', 'December': '12月',
    'Jan': '1月', 'Feb': '2月', 'Mar': '3月', 'Apr': '4月',
    'May': '5月', 'Jun': '6月', 'Jul': '7月', 'Aug': '8月',
    'Sep': '9月', 'Oct': '10月', 'Nov': '11月', 'Dec': '12月',

    /* ---------- Agents / 会话页 ---------- */
    'Agents': '智能体',
    'Agent': '智能体',
    'Discussions': '讨论区',
    'Sessions': '会话',
    'Completed': '已完成',
    'Author': '作者',
    'Type': '类型',
    'Newest': '最新',
    'Feedback': '反馈',
    'No sessions match your filters': '没有符合筛选条件的会话',
    'Try adjusting your search or filters.': '请调整搜索条件或筛选器。',
    'No results matched your filters.': '没有符合筛选条件的结果。',
    'Change the type filter': '更改类型筛选',
    'Copilot uses AI. Check for mistakes.': 'Copilot 由 AI 生成，请核对内容。',
    'GitHub Copilot is AI. Check for mistakes.': 'GitHub Copilot 由 AI 生成，请注意核对。',

    /* ---------- Copilot 主页 / 智能体面板 ---------- */
    'Automations': '自动化',
    'Spaces': '空间',
    'Customize': '自定义',
    'Chats': '聊天',
    'Start a new session and it will appear here.': '新建一个会话，即可在此显示。',
    'View all sessions': '查看全部会话',
    'Get started with agents': '从智能体开始',
    'Add tests': '添加测试',
    'Explain': '解读',
    'Cover important behaviors and edge cases': '覆盖重要行为与边界用例',
    'Understand the codebase and where to start': '了解代码库及其入手位置',
    'Build a drum machine': '制作鼓机',
    'Create and play beats in your browser': '在浏览器中创作并演奏节拍',
    'Plan': '规划',
    'Autopilot': '自动执行',
    'Interactive': '交互式',
    'Mode': '模式',
    'Step-by-step collaboration': '逐步协作',
    'Plan first, execute when ready': '先规划，准备就绪后执行',
    'End-to-end execution without interruption': '端到端执行，无需中断',
    'Tool permissions': '工具权限',
    'Assisted': '辅助',
    'Idle': '空闲',
    'Started': '已开始',
    'Model selection': '模型选择',
    'Choose your model': '选择模型',
    'Let Copilot choose': '由 Copilot 选择',
    'Select a specific model when you want direct control.': '需要直接掌控时选择具体模型。',
    'Match each task with one or more models, balancing quality, speed, and cost.': '按任务匹配模型，兼顾质量、速度与成本。',
    'Improve docs': '改进文档',
    'Make a project easier to understand and use': '让项目更易理解和使用',
    'Fix a bug': '修复缺陷',
    'Get help diagnosing and fixing': '协助诊断与修复问题',

    /* ---------- 导航/搜索/状态补充 ---------- */
    'Navigation Menu': '导航菜单',
    'Repository navigation': '仓库导航',
    'Search issues': '搜索议题',
    'Search pull requests': '搜索拉取请求',
    'All pull requests': '全部拉取请求',
    'All issues': '全部议题',
    'All repositories': '全部仓库',
    'Codespaces': 'Codespaces',
    'Copilot': 'Copilot',
    'Marketplace': '应用市场',
    'Code Quality': '代码质量',
    'Code Security': '代码安全',
    'Secret Protection': '密钥保护',
    'Repository hosting, code review, and collaboration': '仓库托管、代码评审与协作',
    'Enterprise-grade code security': '企业级代码安全',
    'Enterprise-grade AI features': '企业级 AI 功能',
    'Enterprise-grade 24/7 support': '企业级 7×24 支持',
    'MCP registry': 'MCP 注册表',
    'Contribution Graph': '贡献图',
    'Social account': '社交账号',
    'Footer': '页脚',
    'Footer navigation': '页脚导航',
    'Workflows': '工作流',
    'Workflow runs': '工作流运行记录',
    'Running': '运行中',
    'Public': '公开',
    'Private': '私有',
    'Pull request': '拉取请求',
    'Filter workflow runs': '筛选工作流运行',
    'Search runs': '搜索运行记录',
    'currently running': '当前运行中',

    /* ---------- 文件详情 / 状态补充 ---------- */
    'Open commit details': '打开提交详情',
    'success': '成功',
    'Failure': '失败',
    'failed': '失败',
    'Other': '其他',
    'Starred': '已标星',
    'Forked': '已复刻',
    'Watchers': '关注者',
    'Readme': '说明文档',
    'No results': '无结果',
    'Sign out of GitHub': '退出 GitHub',
    'Create new release': '创建新版本',
    'Latest release': '最新版本',

    /* ---------- 操作菜单 / 许可证 / 引导 ---------- */
    'Open more actions menu': '打开更多操作菜单',
    'Merge pull request': '合并拉取请求',
    'CC-BY-4.0, MIT licenses found': '找到 CC-BY-4.0、MIT 许可证',
    'CC-BY-4.0 license': 'CC-BY-4.0 许可证',
    'Quick links by contributor type': '按贡献者类型查看快捷链接',
    'New to contributing': '新手上路',
    'Set up Git': '安装 Git',
    'GitHub flow': 'GitHub 流程',
    'How we use pull requests on Docs': '文档中拉取请求的使用方式',
    'Open source contributors': '开源贡献者',
    'Open to external contributions': '欢迎外部贡献',

    /* ---------- 弹窗 / 通知 / 错误提示 ---------- */
    'Dismiss alert': '关闭提示',
    'Close all issues, pull requests, and discussions opened by this user': '关闭该用户开启的全部议题、拉取请求与讨论',
    'Content in all repositories owned by your account will be closed.': '您账号下所有仓库中的内容都将被关闭。',
    'Maximum 250 characters.': '最多 250 个字符。',
    "Please don't include any personal information such as legal names or email addresses.": '请勿填写真实姓名、邮箱地址等个人信息。',
    'This note will only be visible to you.': '此备注仅您本人可见。',
    'Something went wrong, please refresh the page to try again. If the problem persists, check the GitHub status page or contact support.': '出错了，请刷新页面重试；若问题持续，请查看 GitHub 服务状态页或联系支持。',
    'Uh oh! There was an error while loading. Please reload this page.': '加载出错，请重新加载此页面。',
    "You can't perform that action at this time.": '您当前无法执行此操作。',
    'You signed in with another tab or window.': '您已在其他标签页或窗口登录。',
    'You signed out in another tab or window.': '您已在其他标签页或窗口退出登录。',
    'You switched accounts on another tab or window.': '您已在其他标签页或窗口切换账号。',
    'Reload to refresh your session.': '重新加载以刷新会话。',

    /* ---------- 产品下拉副描述 ---------- */
    'AI coding agent for tasks, projects, and automated work': '面向任务、项目与自动化工作的 AI 编程智能体',
    'CI/CD and automation': 'CI/CD 与自动化',
    'Quality analysis, fixes, and enforcement': '质量分析、修复与管控',
    'Cloud development environments': '云端开发环境',
    'Vulnerability detection and remediation': '漏洞检测与修复',
    'Secret scanning and leak prevention': '密钥扫描与防泄露',

    /* ---------- 列表筛选 / 工作流 / 发布页补充 ---------- */
    'Change the issues type filter': '更改议题类型筛选',
    'Types': '类型',
    'Clear filter': '清除筛选',
    'Comfortable display density': '宽松显示密度',
    'Compact display density': '紧凑显示密度',
    'Next': '下一页',
    'Showing runs from all workflows': '显示所有工作流的运行记录',
    'Commit': '提交',
    'Bot': '机器人',
    'On this page': '本页目录',
    'Compare': '比较',
    'Choose a tag to compare': '选择要比较的标签',
    'Sorry, something went wrong.': '抱歉，出错了。',
    'Filter': '筛选',
    'No results found': '未找到结果',
    'View all tags': '查看全部标签',
    'verified signature': '已验证签名',
    'Expired': '已过期',
    'Learn about vigilant mode': '了解警戒模式',
    'Assets': '附件',
    'All reactions': '全部反馈',
    'created': '已创建',
    'closed': '已关闭',
    'by': '由',
    'open': '已打开',
    'Merged': '已合并'
  };

  /* ---------- aria-label 长句映射 ---------- */
  const ARIA = {
    'You must be signed in to change notification settings': '登录后即可设置通知',
    'You must be signed in to fork a repository': '登录后即可复刻仓库',
    'Go to Branches page': '前往分支页面',
    'Go to Tags page': '前往标签页面',
    '(opens in a new tab)': '（在新标签页打开）'
  };
  /* ---------- 句子级规则：整段优先匹配，命中后整体改写（避免被单词规则拆散） ---------- */
  const MONTH_ZH = {january:'1月', february:'2月', march:'3月', april:'4月', may:'5月', june:'6月', july:'7月', august:'8月', september:'9月', october:'10月', november:'11月', december:'12月'};
  const SENTENCE_RULES = [
    [/Created ([\d,]+)\s+commits? in (\d+)\s+repositor(?:y|ies)/i, '在 $2 个仓库创建了 $1 次提交'],
    [/Reviewed ([\d,]+)\s+pull requests? in (\d+)\s+repositor(?:y|ies)/i, '在 $2 个仓库评审了 $1 个拉取请求'],
    [/([\d,]+)\s+other pull requests? in (\d+)\s+repositor(?:y|ies)/i, '$2 个仓库中的 $1 个其他拉取请求'],
    [/Opened (\d+)\s+other pull requests? in (\d+)\s+repositor(?:y|ies)/i, '在 $2 个仓库开启了 $1 个其他拉取请求'],
    [/([\d,]+)\s+other pull requests?/i, '其他拉取请求'],
    [/([\d,]+)\s+contributions? in the last year/i, '近一年共 $1 次贡献'],
    [/([\d,]+)\s+contributions? in private repositor(?:y|ies)/i, '在私有仓库共 $1 次贡献'],
    [/Created a pull request in/i, '在'],
    [/^You must be logged in to block users\.?$/i, '登录后才能屏蔽用户。'],
    [/^Prevent this user from interacting with your repositories and sending you notifications\.?$/i, '阻止该用户与您的仓库互动并向您发送通知。'],
    [/^Contact GitHub support about this user.s behavior\.?$/i, '联系 GitHub 支持举报该用户的行为。'],
    [/^Maximum 250 characters\..*$/i, '最多 250 字。请勿填写真实姓名、邮箱等个人信息；此备注仅您本人可见。'],
    [/^No contributions? on ([A-Za-z]+) (\d{1,2})(?:st|nd|rd|th)\.?$/i, (m, mo, d) =>
      '在 ' + MONTH_ZH[mo.toLowerCase()] + d + '日 无贡献'],
    [/^(\d+) contributions? on ([A-Za-z]+) (\d{1,2})(?:st|nd|rd|th)\.?$/i, (m, n, mo, d) =>
      '于 ' + MONTH_ZH[mo.toLowerCase()] + d + '日 共 ' + n + ' 次贡献'],
    [/^Your source for the latest features.*$/i, '汇集 GitHub 各产品的最新功能、改进与修复，一站式查阅。'],
    [/^The event for developers, by developers.*$/i, '开发者为开发者举办的盛会：主题演讲、实操工作坊与 GitHub 新动向。']
  ];

  /* ---------- 正则规则：问候语、相对时间、状态短语（局部替换，保留其余文本） ---------- */
  const RULES = [
    /* ---- 整段短语优先，必须先于单词兜底，避免被拆散 ---- */
    [/Created a pull request in/i, '在'],
    [/Learn more about/i, '了解更多'],
    [/Learn more/gi, '了解更多'],
    [/Block or report/i, '屏蔽或举报'],
    [/to refresh your session/gi, '以刷新会话'],
    [/to search/gi, '搜索'],
    [/View changelog/i, '查看更新日志'],
    [/that received (\d+)\s+comments?/i, '创建了拉取请求，收到 $1 条评论'],
    [/This contribution was made on/i, '贡献时间：'],
    [/Good morning/gi, '早上好'],
    [/Good afternoon/gi, '下午好'],
    [/Good evening/gi, '晚上好'],
    [/\bjust now\b/gi, '刚刚'],
    [/\byesterday\b/gi, '昨天'],
    [/(\d+)\s+seconds?\s+ago/gi, '$1 秒前'],
    [/(\d+)\s+minutes?\s+ago/gi, '$1 分钟前'],
    [/^Started\s+/i, '已开始 '],
    [/\bIdle\b/gi, '空闲'],
    [/(\d+)\s+hours?\s+ago/gi, '$1 小时前'],
    [/(\d+)\s+days?\s+ago/gi, '$1 天前'],
    [/(\d+)\s+weeks?\s+ago/gi, '$1 周前'],
    [/(\d+)\s+months?\s+ago/gi, '$1 个月前'],
    [/(\d+)\s+years?\s+ago/gi, '$1 年前'],
    [/\blast week\b/gi, '上周'],
    [/\blast month\b/gi, '上个月'],
    [/\blast year\b/gi, '去年'],
    [/^\s*on\s+(?=Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|Mon|Tue|Wed|Thu|Fri|Sat|Sun|\d|Yesterday|last)/i, ''],
    [/\blast (\d+)\s+months?\b/gi, '近 $1 个月'],
    [/Opened by\s*/i, '创建者 '],
    [/\bUpdated\b/g, '更新于'],
    [/\bOpened\b/g, '打开'],
    [/\bopened\b/g, '已打开'],
    [/\bmerged\b/gi, '已合并'],
    [/lines? changed/i, '行改动'],

    /* ---- 贡献时间线碎片兜底（仅局部替换，不改动节点结构） ---- */
    [/([\d,]+)\s+commits?/gi, '$1 次提交'],
    [/(\d+)\s+pull requests?/g, '$1 个拉取请求'],
    [/(\d+)\s+comments?/g, '$1 条评论'],
    [/\bcommits?\b/gi, '次提交'],
    [/\bpull requests?\b/g, '拉取请求'],
    [/\brepositor(?:y|ies)\b/g, '仓库'],
    [/\bcontributions?\b/g, '次贡献'],
    [/\bReviewed\b/g, '已评审'],
    [/\bCreated\b/g, '已创建'],
    [/\bprivate repositor(?:y|ies)\b/i, '私有仓库'],
    [/(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{4})/i,
      (m, mon, yr) => yr + '年' + ZH[mon]],
    [/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{1,2}),\s+(\d{4})/gi,
      (m, mon, day, yr) => yr + '年' + ZH[mon] + day + '日'],
    [/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\s+(\d{1,2})\b(?!,\s*\d{4})/gi,
      (m, mon, day) => ZH[mon] + day + '日'],
    [/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\b/g, (m) => ({Mon:'周一',Tue:'周二',Wed:'周三',Thu:'周四',Fri:'周五',Sat:'周六',Sun:'周日'}[m])],
    [/(\d{4})-(\d{2})-(\d{2})/g, (m, y, mo, d) => y + '年' + Number(mo) + '月' + Number(d) + '日']
  ];

  /* ===================== 工具函数 ===================== */

  // 归一化：去除首尾空白并压缩内部连续空格
  function norm(s) {
    return String(s == null ? '' : s).trim().replace(/\s+/g, ' ');
  }

  // 查表：先精确匹配，再忽略大小写回退
  function lookup(map, text) {
    if (!text) return null;
    if (map[text]) return map[text];
    const lower = text.toLowerCase();
    for (const key of Object.keys(map)) {
      if (key.toLowerCase() === lower) return map[key];
    }
    return null;
  }

  // 这些容器内的内容一律不翻译（代码、README 正文、提交正文、内嵌数据、图形提示等）
  const SKIP_SELECTOR = [
    'pre', 'code', 'kbd', 'samp',
    'script', 'style', 'noscript', 'template', '[type="application/json"]',
    'svg', 'svg *', 'title', 'rect', 'path', 'g',
    '.react-code-text', '.react-code-lines', '.react-blob-print-hide',
    '.markdown-body', 'article', '.js-comment-body',
    '.blob-wrapper', '.highlight', '[data-testid="blob-code"]',
    '[aria-label="Files"]', '.js-navigation-container',
    'table.files', '.react-file-row', '.files-tree',
    '.react-directory-filename-cell', '.react-directory-truncate'
  ].join(',');

  // 允许翻译界面文字的元素标签
  const TRANSLATE_TAGS = new Set([
    'BUTTON', 'A', 'SUMMARY', 'TH', 'TD', 'LABEL', 'OPTION',
    'H1', 'H2', 'H3', 'H4', 'SPAN', 'STRONG', 'EM', 'B', 'DIV', 'LI', 'TIME',
    'INPUT', 'TEXTAREA', 'TOOL-TIP', 'RELATIVE-TIME'
  ]);

  function inSkipped(el) {
    return el.closest && el.closest(SKIP_SELECTOR);
  }

  // 规则局部替换：依次套用正则，返回新文本
  function applyRules(text) {
    let out = text;
    for (const [re, to] of RULES) out = out.replace(re, to);
    return out;
  }

  // 翻译单个文本节点，保留首尾空白
  function translateTextNode(node) {
    const raw = node.nodeValue;
    if (!raw || !raw.trim()) return;
    const zh = lookup(ZH, norm(raw));
    if (zh) {
      const lead = (raw.match(/^\s*/) || [''])[0];
      const trail = (raw.match(/\s*$/) || [''])[0];
      node.nodeValue = lead + zh + trail;
      return;
    }
    // 较短文本才套用正则规则，避免误伤正文或内嵌数据（按去空白后长度判断）
    if (norm(raw).length > 40) return;
    // 未命中精确表时，套用正则规则做局部替换
    const ruled = applyRules(raw);
    if (ruled !== raw) node.nodeValue = ruled;
  }

  // 翻译元素上的属性（aria-label / title / placeholder）
  function translateAttrs(el) {
    const attrs = ['aria-label', 'title', 'placeholder'];
    for (const attr of attrs) {
      const val = el.getAttribute(attr);
      if (!val) continue;
      const zh = attr === 'aria-label' ? lookup(ARIA, norm(val)) || lookup(ZH, norm(val)) : lookup(ZH, norm(val));
      if (zh) el.setAttribute(attr, zh);
    }
  }

  function translateElement(el) {
    if (!el || el.nodeType !== 1) return;
    // 属性翻译先于跳过判断，保证图标/控件的 aria-label、title 也能译出
    translateAttrs(el);
    if (inSkipped(el)) return;

    const tag = el.tagName;
    const role = el.getAttribute && el.getAttribute('role');
    const roleOk = ['tab', 'menuitem', 'button', 'menuitemcheckbox', 'menuitemradio'].includes(role);
    // 仅对白名单标签/角色做整句兜底，避免在大容器上误清空文本
    if (TRANSLATE_TAGS.has(tag) || roleOk) translateWhole(el);

    // 再翻译元素自身的直接文本节点
    el.childNodes.forEach((node) => {
      if (node.nodeType === 3) translateTextNode(node);
    });
  }

  // 整段文本兜底：仅当元素只有一个文本节点时才替换；含多个子节点一律不合并、不清空
  function translateWhole(el) {
    const full = norm(el.textContent);
    if (!full) return;
    let zh = null;
    for (const [re, to] of SENTENCE_RULES) {
      if (re.test(full)) { zh = full.replace(re, to); break; }
    }
    if (!zh && full.length <= 80) zh = lookup(ZH, full);
    if (!zh) return;
    const textNodes = [];
    el.childNodes.forEach((n) => { if (n.nodeType === 3) textNodes.push(n); });
    el.querySelectorAll('*').forEach((child) => {
      child.childNodes.forEach((n) => { if (n.nodeType === 3) textNodes.push(n); });
    });
    if (textNodes.length !== 1) return;
    textNodes[0].nodeValue = zh;
  }

  function scan(root) {
    const scope = root && root.querySelectorAll ? root : document;
    const targets = scope.querySelectorAll(
      'button, a, summary, th, td, label, option, h1, h2, h3, h4, [role="tab"], [role="menuitem"], [role="button"], span, strong, em, b, div, li, time, input, textarea, tool-tip, relative-time'
    );
    targets.forEach(translateElement);
    // 图标等未纳入标签遍历的元素，单独补译其 aria-label / title / placeholder
    scope.querySelectorAll('[aria-label],[title],[placeholder]').forEach(translateAttrs);
    // 根节点自身
    if (root && root.nodeType === 1) translateElement(root);
  }

  /* ===================== 动态监听 ===================== */

  let timer = null;
  function schedule() {
    if (timer) return;
    timer = setTimeout(() => {
      timer = null;
      try { scan(document); } catch (e) { /* 单次异常不中断监听 */ }
    }, 120);
  }

  // 注入样式：汉化文本在窄栏保持单行，横向挤开图标，避免被压成单字竖排
  function installStyle() {
    if (document.getElementById('github-zh-style')) return;
    const s = document.createElement('style');
    s.id = 'github-zh-style';
    s.textContent =
      'nav a, nav button, .UnderlineNav a, .UnderlineNav button,' +
      ' button, summary, label, th, [role="tab"],' +
      ' .Box-row a, .Box-row button, .BorderGrid-cell a, .BorderGrid-cell button,' +
      ' .flex-column a, .flex-column button, aside a, aside button' +
      ' { white-space: nowrap !important; }';
    (document.head || document.documentElement).appendChild(s);
  }

  function init() {
    installStyle();
    // 首次扫描延后到页面渲染完成之后，避免在 hydration 阶段改动初始 DOM
    const boot = () => { try { scan(document); } catch (e) { /* 忽略单次扫描异常 */ } };
    setTimeout(boot, 500);
    const observer = new MutationObserver(schedule);
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
