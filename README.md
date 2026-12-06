# PROUN

至上主义皮肤 for DeepSeek Harness。四种墨色：石墨、象牙白、朱红、暗金。

Suprematism skin for DeepSeek Harness. Four inks only: graphite, ivory,
vermilion, dark gold.

![启动动画：水泥墙与工业剪影被中心生长的黑方块抹平，随后浮出 PROUN](docs/demo.gif)

## 它做了什么 / What it does

- **配色层**：用 `ctx.theme.overrideTokens` 挂一层 token 覆盖，不注册新主题，所以原生
  「浅色 / 深色 / 跟随系统」仍然有效。深色是夜景配色，浅色是「白上白」变体。
- **几何**：所有圆角 token 归零、阴影 token 归 none、菜单毛玻璃去掉，层级只靠 1px 细线。
- **启动动画**：宿主半边把一段 HTML/CSS/JS 注入页面 `index.html`，保证首帧就是水泥白墙。
  城市剪影被从正中心生长的黑方块抹平，随后浮出 `PROUN`，停留约 1 秒后交接给界面。
  默认**每个本地自然日只播一次**；同一天再次打开直接进界面。

Palette overrides only — no registered theme id, so the native Appearance choice
keeps working. Square corners, no shadows, no backdrop blur. The Host half
injects the splash into the index HTML so the first paint is the concrete wall,
not the app canvas. The animation plays once per local day by default.

## 安装 / Install

从 GitHub 安装（不需要 npm 账号）：

```
dsh plugin add https://codeload.github.com/Uranium238Kirov079/proun/tar.gz/refs/heads/main
```

本地目录安装（开发期推荐）：

1. 侧栏 **插件** → **添加插件**，选择本目录。
2. 完全退出并重新打开 DSH，让注入的 `index.html` 生效。

发布到 npm 之后：`pnpm add dsh-proun`，或在插件管理器里搜索。（`proun` 这个 npm 名已被占用，所以包名带 `dsh-` 前缀。）

> 启动动画依赖宿主的 `webserver/index-inject` 事件。若某个部署不经过 Host 服务
> 页面（例如静态 file:// 启动），动画不会出现，配色照常生效。

## 配置 / Options

`cordis.patch.yml` 的 `config`：

| 键 | 默认 | 含义 |
| --- | --- | --- |
| `splash` | `true` | 关掉即为「只有配色、没有动画」。 |
| `oncePerDay` | `true` | `true` 每天一次；`false` 每次冷启动都播。 |

## 开关与还原 / Turning it off

在插件管理器里停用本 bundle：token 覆盖层被移除，界面精确回到原生外观；同日不再播放动画。

Disable the bundle: the override layer is removed, the stock palette returns
exactly, and no splash is injected.

## 已知限制 / Known limits

- 浮层（菜单、对话框）的 `--dsw-elevation-*` 是逐元素派生的，token 关不掉那一层柔光，
  所以面板仍有极淡的投影。
- 有三处组件不读「自己的」token：会话选中行、发送键、账号头像，只能按 CSS-module 类名打补丁。
  滚动条另外用 `::-webkit-scrollbar-*` 重画成尺子（轨道刻度固定，滑块走右缘）。
  类名或伪元素一旦在 DSH 升级中变化，这几处会退回原样，其余部分不受影响。
- 皮肤只改外观 token，不改布局、不改组件结构。
- `prefers-reduced-motion: reduce` 下动画直接跳过。
- 启动动画按本地日期判断；手动改系统时间可能多播一次。

## 开发 / Development

- `index.js` 宿主半边：注入 splash。
- `client.js` 浏览器半边：token 覆盖层（`window.__ModuleLoader__` 懒工厂）。
- `splash.js` 生成注入用的 CSS / HTML / 脚本；`city.svg` 是城市剪影资源。
- 改完 `client.js` 需要重启以加载新模块；改 `splash.js` / `city.svg` 后重新注入需要重启宿主。

## License

MIT。城市剪影与图标为本项目原创几何图形。
