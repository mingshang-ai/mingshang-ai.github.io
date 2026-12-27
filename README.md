# 名尚AI出海前线 | Mingshang AI Global Frontline

静态双语（中文 / English）博客源码，专为 **GitHub Pages** 设计，零构建依赖，直接上传即可上线。

## 目录结构

```text
mingshang-pages/
├── .nojekyll                         # 禁用 Jekyll，直接发布原生静态网页
├── index.html                        # 首页（含置顶指南、分类筛选、文章列表）
├── about.html                        # 关于名尚 & 独立与联盟披露声明
├── robots.txt                        # 搜索引擎爬虫配置
├── assets/
│   ├── style.css                     # 响应式排版与双语样式
│   └── app.js                        # 中英切换、分类筛选、优惠码复制、阅读进度条
└── articles/
    ├── justmysocks-guide.html        # Just My Socks 套餐对比与配置指南
    ├── network-routes-explained.html # CN2 GIA / AS9929 / CMI 线路科普
    └── overseas-ai-workflow.html     # AI 出海日常效率清单
```

## 关键设计亮点

- **中英双语即时切换**：支持顶部 `中文 / EN` 按钮切换，也支持直接访问 `?lang=en` 进入英文版，便于海外访客与审核人员阅读。
- **保留正常来源（Referer）**：所有页面设置了 `strict-origin-when-cross-origin`，外链使用 `rel="noopener sponsored"`（不带 `noreferrer`），保证通过网页点击跳转时正常传递站点来源。
- **相对路径兼容**：无论部署为根域名站点（`username.github.io`）还是项目子路径（`username.github.io/repo-name/`），所有样式和站内跳转均可正常工作。
