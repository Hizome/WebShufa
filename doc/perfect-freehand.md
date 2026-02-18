集成 `perfect-freehand` 是实现你“云墨”项目的关键一步。这个库之所以强大，是因为它能自动根据你鼠标移动的**速度**来模拟**压力**（速度越快线条越细，模拟“飞白”；速度越慢线条越粗，模拟“顿笔”），非常适合用来模拟毛笔。

以下是具体的集成步骤，以 **React** 为例（Vue 的逻辑完全一样，只是语法不同）。

### 第一步：安装依赖

在你的项目目录下运行：

```bash
npm install perfect-freehand
```

### 第二步：准备工具函数

`perfect-freehand` 的 `getStroke` 函数会返回一个由坐标点组成的数组（多边形轮廓），我们需要把这个数组转换成 SVG 的 `<path>` 字符串才能显示出来。

新建一个 `utils.js` 文件：

```javascript
// utils.js
export function getSvgPathFromStroke(stroke) {
  if (!stroke.length) return "";

  const d = stroke.reduce(
    (acc, [x0, y0], i, arr) => {
      const [x1, y1] = arr[(i + 1) % arr.length];
      acc.push(x0, y0, (x0 + x1) / 2, (y0 + y1) / 2);
      return acc;
    },
    ["M", ...stroke[0], "Q"]
  );

  d.push("Z");
  return d.join(" ");
}
```

### 第三步：核心组件实现 (React 示例)

这是一个最小可行性 Demo，实现了鼠标拖拽写字。

```jsx
import React, { useState, useRef } from 'react';
import { getStroke } from 'perfect-freehand';
import { getSvgPathFromStroke } from './utils'; // 引入刚才写的工具函数

const CalligraphyBoard = () => {
  // state: 存储所有的笔画，每个笔画是一组点
  const [strokes, setStrokes] = useState([]); 
  // state: 当前正在写的这一笔
  const [currentStroke, setCurrentStroke] = useState(null);

  // 毛笔参数配置 (这是灵魂所在，后面详细讲)
  const options = {
    size: 16,            // 笔刷基础大小
    thinning: 0.7,       // 变细程度 (模拟速度感)
    smoothing: 0.5,      // 平滑度
    streamline: 0.6,     // 修正抖动 (类似防抖)
    easing: (t) => t,
    start: {
      taper: 0,          // 起笔尖度
      easing: (t) => t,
    },
    end: {
      taper: 10,         // 收笔尖度 (模拟出锋)
      easing: (t) => t,
    },
  };

  // 处理鼠标按下
  const handlePointerDown = (e) => {
    e.target.setPointerCapture(e.pointerId);
    // 开始新的一笔，记录第一个点 [x, y, pressure]
    // 鼠标没有 pressure，传 e.pressure 通常是 0.5，库会根据速度自动计算
    setCurrentStroke([[e.nativeEvent.offsetX, e.nativeEvent.offsetY, e.pressure]]);
  };

  // 处理鼠标移动
  const handlePointerMove = (e) => {
    if (!currentStroke) return;
    // 追加点
    const point = [e.nativeEvent.offsetX, e.nativeEvent.offsetY, e.pressure];
    setCurrentStroke([...currentStroke, point]);
  };

  // 处理鼠标松开
  const handlePointerUp = (e) => {
    if (!currentStroke) return;
    // 将当前笔画存入历史记录
    setStrokes([...strokes, currentStroke]);
    setCurrentStroke(null);
  };

  return (
    <svg
      style={{ border: '1px solid #ccc', touchAction: 'none', background: '#f4f1e5' }} // 宣纸色背景
      width={800}
      height={600}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerLeave={handlePointerUp} // 鼠标移出画布也算松开
    >
      {/* 渲染历史笔画 */}
      {strokes.map((stroke, index) => (
        <path
          key={index}
          d={getSvgPathFromStroke(getStroke(stroke, options))}
          fill="#333" // 墨色
        />
      ))}

      {/* 渲染当前正在写的那一笔 */}
      {currentStroke && (
        <path
          d={getSvgPathFromStroke(getStroke(currentStroke, options))}
          fill="#333"
        />
      )}
    </svg>
  );
};

export default CalligraphyBoard;
```

### 第四步：调参——如何调出“毛笔味”？

`perfect-freehand` 的默认参数像马克笔。要做书法，必须调整 `options` 对象。以下是针对“毛笔字”的参数建议：

1.  **`thinning` (变细程度):** 核心参数。
    *   设为 `0.6` 到 `0.9`。
    *   **原理：** 这个值越大，当你鼠标甩得快时，线条变得越细。这能完美模拟书法的**“飞白”**和**“撇/捺”**的收尾效果。

2.  **`streamline` (流线型/防抖):**
    *   设为 `0.5` 到 `0.8`。
    *   **原理：** 鼠标写字很容易抖。这个参数会平滑你的轨迹，让线条看起来更圆润，像练过字一样。太高会有延迟感，太低线条会像锯齿。

3.  **`end.taper` (收笔变尖):**
    *   设为 `10` 到 `20` (或者 `true` 开启默认)。
    *   **原理：** 让笔画的尾部自动收尖，模拟毛笔离开纸面的效果（出锋）。

4.  **`size` (笔刷大小):**
    *   建议动态调整。配合 UI 上的滑块，让用户选大小。

### 第五步：进阶——从 SVG 转向 Canvas (为了更好的墨水质感)

上面的 SVG 方案是矢量的，边缘非常锋利，看起来像“印刷体”。真正的毛笔字边缘是有**晕染**和**毛刺**的。

要实现“云墨”的质感，建议在获得 `path` 后，改用 Canvas 渲染：

```javascript
// 在 Canvas 上渲染的逻辑
const ctx = canvasRef.current.getContext('2d');

// 1. 获取轮廓路径
const outlinePoints = getStroke(points, options);
const pathData = getSvgPathFromStroke(outlinePoints);

// 2. 创建 Path 对象
const path = new Path2D(pathData);

// 3. 设置墨水效果
ctx.fillStyle = 'rgba(0, 0, 0, 0.9)'; // 深黑色
// 关键：设置合成模式，可以在后续叠加噪点纹理
ctx.globalCompositeOperation = 'source-over'; 

// 4. 填充
ctx.fill(path);

// 5. (高级) 边缘毛刺处理
// 这一步通常需要配合 Filter 或者叠加一张“噪点图片”来实现宣纸的粗糙感
```

### 总结

1.  **安装:** `npm i perfect-freehand`
2.  **转换:** 使用 `getStroke` 把点变成多边形，用 `getSvgPathFromStroke` 变成 SVG 路径。
3.  **调参:** 重点调大 `thinning` (0.7+) 和 `streamline` (0.6) 来模拟毛笔的物理特性。
4.  **渲染:** 先用 SVG 跑通原型，后期为了艺术效果转 Canvas。

这个库非常轻量且强大，是实现你“云墨”计划书里 **2.1 核心书写体验** 的最佳基石。