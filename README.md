<div align="center">

# Tavo 插件合集（sorrowmoil）

**面向新版 Tavo 的非官方移植（Reborn）与功能增强插件合集**

![Author](https://img.shields.io/badge/Author-sorrowmoil-6366f1?style=flat-square)
![Target](https://img.shields.io/badge/Tavo-1.2.7%2B-3b82f6?style=flat-square)
![Maintenance](https://img.shields.io/badge/维护状态-随缘更新_(非长期维护)-f59e0b?style=flat-square)
![License](https://img.shields.io/badge/License-见根目录-64748b?style=flat-square)

</div>

> [!IMPORTANT]
> 本仓库最初为**角色资料面板 Reborn** 的移植项目，现已扩展为包含 4 个 Tavo 插件的合集。  
> 其中的**非官方移植 / 重植版**插件与原作者均没有任何官方从属或持续维护关系，原作者亦不为本仓库版本提供支持。

---

## 📂 插件总览

| 目录 | 插件名称 | 插件 ID | 性质 | 核心功能 |
| :--- | :--- | :--- | :--- | :--- |
| [`com.relationship.panel`](./com.relationship.panel) | **角色资料面板 Reborn** | `com.relationship.panel` | 非官方移植 | 面向 Tavo 1.2.7+ 的角色资料 / 关系面板重植版 |
| [`cyoa-v1.10.0`](./cyoa-v1.10.0) | **剧情选择器 Reborn** | `com.cyoa.choices` | 非官方移植 | 为聊天生成互动小说式行动选项与多维度分类 |
| [`story-continuity-v1`](./story-continuity-v1) | **剧情档案** | `com.story.continuity` | 重植增强版 | 长期剧情档案整理与生成前自动记忆注入 |
| [`com.agent.inquiry`](./com.agent.inquiry) | **主动提问 · 续写增强** | `com.agent.inquiry` | 增强工具插件 | 仅在原生续写时引导 Agent 调用 `tavo_ask_user` 主动提问 |

---

## 🧩 插件详情

### 1. 角色资料面板 Reborn

- **目录：** [`com.relationship.panel`](./com.relationship.panel)
- **适配目标：** Tavo `1.2.7` 及更高版本（理论上兼容其他 `1.2.x` 版本，请自行测试）

**说明与改动：**
- 在保留原插件原汁原味的功能与使用体验基础上，完成新版 Tavo API 适配、入口布局修复、稳定性改进及国际化支持，并补充了部分新功能（角色关系面板等相关更新）。

**使用前提与结构依赖：**
- 需要在聊天中启用**高级渲染**，并启用本插件。
- 本插件依赖 Tavo 当前使用的 `.tav-action-bar` 宿主结构，以确保入口位于原生消息操作按钮右侧。若未来 Tavo 修改该结构，入口布局可能需要再次适配。

<details>
<summary>📜 查看「角色资料面板 Reborn」原作者许可声明</summary>

<div align="center">

<br>

<img width="790" height="335" alt="原作者许可声明" src="https://github.com/user-attachments/assets/bff8859d-6070-484b-b62d-575529ccde85" />

<p><a href="https://discord.com/channels/1356606095207960616/1527673143139897344/1536341593001435157">🔗 查看 Discord 原授权消息</a></p>

</div>

</details>

---

### 2. 剧情选择器 Reborn

- **目录：** [`cyoa-v1.10.0`](./cyoa-v1.10.0) · **ID：** `com.cyoa.choices` · **版本：** `3.0.0-reborn.5`
- **分类 / 位置：** `聊天界面扩展` · 聊天页（入口位于角色资料按钮右侧）

**功能简介：**
- 原剧情选择器的非官方高版本移植版。
- 为聊天生成互动小说式行动选项，并提供**剧情、日常、感情、冲突、探索**和**系统提示**分类。

<details>
<summary>📸 查看「剧情选择器 Reborn」插件界面截图</summary>

<div align="center">

<br>

<img src="./png/2.jpg" alt="剧情选择器 Reborn 界面截图" width="320" />

</div>

</details>

---

### 3. 剧情档案

- **目录：** [`story-continuity-v1`](./story-continuity-v1) · **ID：** `com.story.continuity` · **版本：** `3.2.1`
- **分类 / 位置：** `聊天界面扩展`、`可配置` · 聊天页（入口位于对话气泡下方消息操作栏最右侧）

**功能简介：**
- 记录剧情事件、承诺、秘密、未完成目标、重要地点、背包道具与角色能力，并按 **「剧情 / 背包 / 能力」** 三个视图展示，减少长对话遗忘和前后矛盾。
- 点击入口可打开面板、查看或引用档案；支持手动新建、编辑与删除条目，**被锁定的条目在自动整理时不会被模型改写**，便于人工修正模型总结有误的信息。

**主要可配置项：**
- **总结上下文：** 支持「增量（只整理新消息） / 最近 N 条窗口 / 全量」与附加整理指令。
- **长期记忆：** 支持开启「生成前自动注入档案」，并可配置后台自动总结频率、单次整理超时、记忆读取超时及注入最大字符数。

<details>
<summary>📸 查看「剧情档案」插件界面截图</summary>

<div align="center">

<br>

<img src="./png/1.jpg" alt="剧情档案 界面截图" width="320" />

</div>

</details>

---

### 4. 主动提问 · 续写增强

- **目录：** [`com.agent.inquiry`](./com.agent.inquiry) · **ID：** `com.agent.inquiry` · **版本：** `0.2.1-beta.2`
- **分类 / 位置：** `输入框菜单`、`侧边栏`、`聊天界面扩展`、`可配置`、`最后消息操作`

**功能简介：**
- **一次设置，让所有聊天的续写更有互动感。**
- 仅在原生生成来源为 `continuation` 时，向当前模型请求追加**仅模型可见**的交互引导，鼓励 Agent 调用 Tavo 原生 `tavo_ask_user` 工具。
- **不干扰其他生成：** 普通发送、重新生成以及其他插件的独立生成不追加引导，也不会改写已保存消息。

**使用前提与注意事项：**
- 需开启 Tavo 的**「工具使用」**与**「高级渲染」**，并选择支持工具调用（Tool Calling）的模型接口。
- 开关与三档模式请在「主动提问」面板设置，保存为**全局设置**，对所有聊天生效（旧聊天配置将被忽略，升级后请重新设置一次；恢复默认将回到开启与情境判断）。
- 每次附加的要求仅为提示引导，**并非强制 `tool_choice`**；公开接口不能保证模型必然调用 `tavo_ask_user`，插件也不会伪造工具调用。
- 内置生成前设置读取超时保护（默认 `1500ms`），超时会跳过本次引导并保留原请求继续，不会阻塞生成。

<details>
<summary>📸 查看「主动提问 · 续写增强」插件界面截图</summary>

<div align="center">

<br>

<img src="./png/3.jpg" alt="主动提问 · 续写增强 界面截图" width="320" />

</div>

</details>

---

## 📦 安装方式

1. 下载本仓库（`Code -> Download ZIP` 或 `git clone`）。
2. 根据需要选择对应的插件文件夹导入/放入 Tavo 插件目录：
   - `com.relationship.panel`
   - `cyoa-v1.10.0`
   - `story-continuity-v1`
   - `com.agent.inquiry`
3. 在 Tavo 插件管理中启用对应插件，并按各插件说明开启「高级渲染」或「工具使用」。

---

## 🛠️ 维护声明与二次分发

> **本仓库内容为个人移植与随缘维护，不提供长期维护（LTS）承诺。**

- 问题反馈和改进建议可以作为参考，但不保证处理时间或一定修复。
- 欢迎其他用户接手维护、制作衍生版本，或继续适配后续 Tavo 版本。
- 若你基于本仓库再分发修改版，请保留对**原插件（如适用）**及 **sorrowmoil / Reborn 移植与开发工作**的说明，并清楚标注你的版本由谁维护。
- 仓库开源协议请参见 [`LICENSE`](./LICENSE)。
