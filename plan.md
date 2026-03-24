# World Cup Hub Expansion Plan

## English

### Context

We already have an existing Footballers project with:

- a Next.js frontend
- a World Cup hub
- a history timeline
- a teams directory
- article pages
- lightweight interactive homepage modules

We do not want to redesign or rebuild the app.

The goal is to incrementally expand the existing World Cup hub into a more visual, knowledge-driven experience while keeping the project:

- static-data driven
- frontend-first
- low maintenance
- modular

### Goal

Enhance the existing World Cup experience around:

- `/worldcup`
- `/worldcup/[year]`

The end result should feel like a visual tournament archive rather than a plain content page.

### Engineering constraints

- enhancement, not rewrite
- preserve existing routing and layout structure
- do not break article pages or homepage patterns
- keep all new modules composable and easy to remove or expand

### Proposed implementation steps

#### Step 1. Create a static data layer

Add a new data folder:

```text
frontend/src/data/worldcup/
```

Store year-based static tournament data there, for example:

- `2022.json`
- `2018.json`
- `2014.json`

Each file should contain:

- overview
- knockout rounds
- stadiums
- top scorers
- iconic moments

#### Step 2. Add a year page

Create or extend:

```text
frontend/src/app/worldcup/[year]/page.tsx
```

This page should:

- load static year data
- render visual modules below the existing page framing
- stay consistent with the current design language

#### Step 3. Add World Cup visual components

Create:

```text
frontend/src/components/worldcup/
```

Planned components:

- `WorldCupOverview.tsx`
- `KnockoutBracket.tsx`
- `StadiumMap.tsx`
- `TopScorersChart.tsx`
- `IconicMomentsTimeline.tsx`

Each component should:

- accept data via props
- avoid API calls
- work with static JSON

#### Step 4. Prioritise KnockoutBracket

This is the most important first visualisation.

Requirements:

- show rounds clearly
- show teams and scores
- support hover or focus details
- degrade well on mobile

Suggested implementation:

- desktop: bracket-style column layout
- mobile: stacked match cards

#### Step 5. Add an overview dashboard

`WorldCupOverview` should highlight:

- host
- champion
- runner-up
- tournament totals

#### Step 6. Add top scorers visualisation

Use a simple chart or ranked cards to show:

- player
- team
- goals

#### Step 7. Add iconic moments timeline

This should feel like a visual storytelling strip:

- horizontal or stacked cards
- memorable match/event descriptions

#### Step 8. Add stadium section

First version can be a grid rather than a map.

### UX target

When a user opens `/worldcup/2022`, the experience should feel like:

- a tournament archive
- a visual explainer
- a football storytelling page

not just a text-heavy reference page.

### Working metaphor

Think of this as adding interactive museum exhibits inside an existing gallery.

## 中文

### 背景

当前 `footballers` 项目已经有：

- Next.js 前端
- World Cup hub
- 历史时间轴页面
- 球队目录
- 文章页面
- 轻量互动模块

我们不希望重做整个站点，而是希望在现有结构上渐进增强。

目标是把 World Cup hub 扩展成更强的可视化知识页面，同时保持：

- 静态数据驱动
- 前端优先
- 低维护
- 模块化

### 目标

增强以下体验：

- `/worldcup`
- `/worldcup/[year]`

让它更像“世界杯可视化档案馆”，而不是普通文本页面。

### 工程约束

- 这是增强，不是重写
- 保留现有路由和布局体系
- 不破坏文章页和首页结构
- 新模块要易于扩展，也易于移除

### 建议步骤

#### 第一步：建立静态数据层

新增目录：

```text
frontend/src/data/worldcup/
```

存放按年份拆分的静态数据，例如：

- `2022.json`
- `2018.json`
- `2014.json`

每个文件建议包含：

- overview
- knockout rounds
- stadiums
- top scorers
- iconic moments

#### 第二步：新增年份页面

创建或扩展：

```text
frontend/src/app/worldcup/[year]/page.tsx
```

页面职责：

- 读取静态年份数据
- 在现有页面语境下渲染新的可视化模块
- 继续沿用当前项目的设计语言

#### 第三步：新增 World Cup 可视化组件目录

创建：

```text
frontend/src/components/worldcup/
```

计划组件：

- `WorldCupOverview.tsx`
- `KnockoutBracket.tsx`
- `StadiumMap.tsx`
- `TopScorersChart.tsx`
- `IconicMomentsTimeline.tsx`

要求：

- 全部通过 props 接收数据
- 不直接发 API 请求
- 优先服务静态 JSON 数据

#### 第四步：优先完成 KnockoutBracket

这是第一优先级功能。

要求：

- 清晰展示每一轮
- 显示球队与比分
- 支持 hover 或 focus 查看详情
- 在移动端也可读

建议方式：

- 桌面端用树状列布局
- 移动端改成堆叠卡片

### 体验目标

当用户访问 `/worldcup/2022` 时，应该感受到：

- 这是世界杯档案页
- 这是可视化解读页
- 这是一个有叙事感的足球页面

而不是单纯的文字内容页。
