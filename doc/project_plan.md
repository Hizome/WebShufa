# 云墨 (WebCalligraphy) - 在线书法临摹平台项目计划书

## 1. 项目愿景 (Vision)
打造一个基于 Web 的零门槛书法体验平台。利用前端图形技术，让用户仅凭鼠标（或触控板/手写板），就能在浏览器中体验逼真的毛笔书写质感。通过“临摹+创作”的模式，弘扬传统汉字文化。

## 2. 核心功能 (Core Features)

### 2.1 核心书写引擎 (The Brush Engine)
*   **物理压感模拟**：建立速度映射压力的物理模型。
    *   公式：$$ Pressure = \frac{BaseWidth}{Velocity + Constant} $$
    *   原理：移动越慢，墨水堆积，笔画越粗；移动越快，产生飞白，笔画越细。
*   **笔锋与平滑**：
    *   使用 `perfect-freehand` 算法生成“骨架笔触” (Skeletal Strokes)，而非简单的图片盖章。
    *   对鼠标轨迹进行 B-Spline 或 Bézier 曲线平滑，消除抖动，优化起笔（藏锋）和收笔（露锋/回锋）。
*   **墨色渲染**：支持干湿浓淡变化，边缘增加随机噪点 (Noise) 模拟宣纸晕染效果。

### 2.2 智能临摹系统 (Smart Tracing System)
*   **动态字帖生成**：无需预设图片，用户输入汉字（如“天地玄黄”），系统实时生成字帖。
*   **多字体支持**：
    *   接入 `opentype.js` 解析字体文件。
    *   预置字体：楷书（颜体/柳体）、行书（王羲之风格）、草书（张旭风格）。
*   **分层辅助**：
    *   **底层**：米字格/九宫格 + 宣纸纹理。
    *   **中层**：范字轮廓（支持空心描红/淡色临写），可调节透明度。
    *   **顶层**：用户书写笔迹。

### 2.3 创作与回放 (Creation & Replay)
*   **作品导出**：合成背景、字迹、印章，支持导出高清 PNG/JPG。
*   **书写回放**：记录笔画路径与时间戳，支持像视频一样完整回放书写过程。
*   **虚拟印章**：支持上传图片或输入姓名自动生成电子印章。

## 3. 技术架构 (Technical Architecture)

### 3.1 前端技术栈 (Frontend Stack)
*   **框架**： **Vue 3** + **Vite** (利用 Vue 3 的 Composition API 和高性能响应式系统)。
*   **图形渲染**：
    *   **HTML5 Canvas**：核心绘图层，处理高频笔迹渲染。
    *   **SVG**：处理字帖轮廓和静态资源。
    *   **OffscreenCanvas**：用于背景和静态层的离屏渲染，优化性能。

### 3.2 关键算法库 (Key Libraries)
*   **`perfect-freehand`**：核心笔迹算法库，用于根据输入点生成多变宽度的多边形路径。
*   **`opentype.js`**：用于浏览器端解析字体文件，提取字形路径 (Glyph Paths)。

### 3.3 数据存储 (Storage)
*   **本地**：IndexedDB / LocalStorage 存储草稿和设置。
*   **云端 (可选)**：Node.js / Python 后端，用于社区分享和云端同步。

## 4. 渲染分层策略 (Layering Strategy)

为了保证书写流畅度（60fps+），采用分层渲染机制：

| 层级 | 内容 | 更新频率 | 技术实现 |
| :--- | :--- | :--- | :--- |
| **Layer 1 (Bottom)** | 宣纸背景纹理 + 米字格/田字格 | 极低 (仅初始化/切换背景时) | Static Canvas / Image |
| **Layer 2 (Middle)** | 字帖范字 (虚线/轮廓) | 低 (仅切换内容时) | SVG / Static Canvas |
| **Layer 3 (Top)** | 用户实时笔迹 | 极高 (每帧重绘) | Active Canvas (可能配合 OffscreenCanvas) |

## 5. 开发路线图 (Implementation Roadmap)

### 第一阶段：核心笔触 (Phase 1: MVP - The Brush)
- [ ] 初始化 vue3 + Vite 项目环境。
- [ ] 搭建多层 Canvas 架构。
- [ ] 集成 `perfect-freehand`，实现基于速度的笔画粗细算法。
- [ ] 实现基础笔刷调节（大小、颜色）。
- [ ] 基础撤销/重做功能。

### 第二阶段：字帖系统 (Phase 2: The Copybook)
- [ ] 集成 `opentype.js` 字体解析器。
- [ ] 实现文字转路径 (Text to Path) 算法，生成空心描红字帖。
- [ ] 添加米字格/田字格背景切换。
- [ ] 引入首批开源书法字体文件（如 Ma Shan Zheng）。

### 第三阶段：交互完善 (Phase 3: Polish)
- [ ] UI 交互设计：侧边栏工具箱、顶部设置栏。
- [ ] 增加宣纸纹理和墨迹噪点效果。
- [ ] 实现印章生成与拖拽盖章功能。
- [ ] 图片合成与导出功能。

### 第四阶段：高级特性 (Phase 4: Advanced)
- [ ] 移动端/iPad 触摸事件适配。
- [ ] 书写过程回放功能。
- [ ] 性能优化（针对低端设备）。

## 6. 资源准备 (Resources)
*   **开源字体**：Google Fonts (Ma Shan Zheng, Long Cang), 庞门正道粗书。
*   **素材**：高清宣纸纹理图，噪点遮罩图。
