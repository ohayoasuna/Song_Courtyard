# 松涧山居 · 宋式庭院

v2.1-rc.1 · 细化植被、山石与光照，增加近景相机碰撞检查。

用 Edge 或 Chrome 直接打开 [index.html](index.html)，无需联网或安装依赖。历史形制为艺术示意。

编辑 src/index.html 后，在仓库根目录运行 `node build.cjs` 生成离线网页。vendor 中包含 Three.js r149。releases 保留原始交付文件。

## 版本及检查

按原始交付文件顺序导入 Git 历史。v1.0 为初版，v2.0 为建筑精修版，v2.1-rc.1 待本机渲染验收。

左键旋转，右键平移，滚轮缩放。数字键 1 至 7 切换视角，H 切换界面，双击复位。

运行 `node tests/geometry.cjs` 检查几何和交互。脚本模拟 DOM 和渲染器，需另行在浏览器验收实际画面。
