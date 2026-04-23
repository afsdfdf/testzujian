# Component Lab

一个用于组件演示、样式联调和测试验证的 Next.js 起步项目，适合直接部署到 Vercel。

## 技术栈

- Next.js 16 App Router
- TypeScript
- Tailwind CSS 4
- ESLint

## 本地启动

```bash
npm install
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 查看页面。

## 当前结构

- `src/app/page.tsx`
  组件演示首页，包含展示区、预览区和 QA 清单。
- `src/components`
  推荐后续把真实业务组件放在这里。
- `public`
  放静态资源，如图标、示例图、品牌素材。

## 推荐扩展

- 新增 `src/components` 目录并按组件拆分文件。
- 为每个组件创建单独演示区或动态路由。
- 接入 Storybook、Playwright 或视觉回归测试。
- 推送到 Git 仓库后接入 Vercel 自动部署。

## 部署到 Vercel

1. 把项目推到 GitHub、GitLab 或 Bitbucket。
2. 在 Vercel 中导入仓库。
3. Framework Preset 选择 Next.js。
4. 保持默认构建命令即可完成部署。
