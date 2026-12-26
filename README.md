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

| 目录 | 插件名称 | 插件 ID | 当前版本 | 性质 | 核心功能 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| [`com.relationship.panel`](./com.relationship.panel) | **角色资料面板 Reborn** | `com.relationship.panel` | `11.0.0-reborn.7` | 非官方移植 | 面向 Tavo 1.2.7+ 的角色资料 / 关系面板重植版 |
| [`cyoa-v1.10.0`](./cyoa-v1.10.0) | **剧情选择器 Reborn** | `com.cyoa.choices` | `3.0.0-reborn.5` | 非官方移植 | 为聊天生成互动小说式行动选项与多维度分类 |
| [`story-continuity-v1`](./story-continuity-v1) | **剧情档案** | `com.story.continuity` | `3.2.1` | 重植增强版 | 长期剧情档案整理与生成前自动记忆注入 |
| [`com.agent.inquiry`](./com.agent.inquiry) | **主动提问 · 续写增强** | `com.agent.inquiry` | `0.2.1-beta.2` | 增强工具插件 | 仅在原生续写时引导 Agent 调用 `tavo_ask_user` 主动提问 |

---

## 🧩 插件详情

### 1. 角色资料面板 Reborn

- **目录：** [`com.relationship.panel`](./com.relationship.panel) · **ID：** `com.relationship.panel` · **版本：** `11.0.0-reborn.7`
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
- 需开启 Tavo 的 <b>「工具使用」与「高级渲染」</b>，并选择支持工具调用（Tool Calling）的模型接口。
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

## ⚠️ 已知兼容性问题：Tavo 内置 Grok (xAI) 回答原生提问后报 HTTP 400

> [!WARNING]
> 在 **Tavo v1.9+** 中使用内置「**Grok（xAI）**」平台直连官方 `api.x.ai` 时，当模型触发原生 `tavo_ask_user` 提问并由用户提交回答后，后续模型请求可能失败并返回以下错误：
> ```json
> {
>   "code": "400",
>   "error": "Argument not supported: instructions and previous_response_id together"
> }
> ```

### 问题原因与定位
- **并非插件引起：** `主动提问 · 续写增强` 仅通过 Tavo 公开的 `generation:prepare` hook 在生成前追加最后一条用户文本引导，**不构造 HTTP 请求体，也不设置 `instructions` 或 `previous_response_id`**。插件只是提高了模型调用原生提问工具的频率，使该宿主适配问题更容易暴露。
- **官方接口约束：** 根据 [xAI OpenAPI](https://docs.x.ai/openapi.json) 中 `ModelRequest.instructions` 的明确说明，`instructions` **不能与 `previous_response_id` 同时发送**（使用 `previous_response_id` 续接时，服务端会自动沿用上一条响应的系统提示）；[xAI 官方工具调用示例](https://docs.x.ai/developers/tools/function-calling.md) 在发送 `function_call_output` 与 `previous_response_id` 时也未重复传入 `instructions`。
- **对比验证：** Gemini 类模型由于走不同协议，同类提问回答后可正常续写。

### 用户端临时绕行方案（推荐先建独立测试连接）
在 Tavo 主程序修复内置 xAI Responses 适配器之前，如果你需要使用非推理类 Grok 模型配合原生提问功能，请**不要修改原连接或全局默认**，可按以下方式另建一个独立测试连接：

1. 在 Tavo 中选择 **[自定义（OpenAI 协议）](https://docs.tavoai.dev/cn/guides/api-setting/get-key/openai-protocol/)** 新建连接（例如命名为 `Grok-交互兼容测试`）。
2. **基础地址：** `https://api.x.ai/v1`（官方地址），密钥仅在本地设备填写。
3. **协议：** 选择 **Chat Completions**（确保请求走 `/v1/chat/completions` 而非 `/v1/responses`）。
4. **模型 ID：** 从原配置或 [xAI 模型列表](https://docs.x.ai/developers/models/grok-4.20-0309-non-reasoning.md) 填写实际模型 ID（如 `grok-4.20-0309-non-reasoning`，勿用连接名称代替）。
5. 仅在备份测试聊天中切换为该连接进行测试。

> [!NOTE]
> 该绕行配置已在用户设备上反馈配合 `主动提问 · 续写增强` 可正常完成回答后的续写；但根据 [xAI 最佳实践](https://docs.x.ai/developers/model-capabilities/text/best-practices.md)，xAI 优先推荐 Responses（尤其针对推理模型），因此 Chat Completions 仅作为当前 **non-reasoning 场景的临时兼容验证**，长期仍需 Tavo 主程序修复内置 xAI 适配器。

<details>
<summary>🔧 给 Tavo 主程序开发者的 xAI Responses 修复参考要点</summary>

仅需修改 Tavo 内置 xAI `/v1/responses` 请求构造与工具结果续接路径，切勿全局删除 OpenAI / Gemini 等其他适配器的 `instructions`：

1. **首轮请求：** 保留原系统设定及 `instructions`，并记录本轮实际采用的指令快照。
2. **设定未变时的工具续接：** 若使用 `previous_response_id`，且确认当前指令与上一响应继承内容完全一致，省略重复的 `instructions`，保留 `previous_response_id`、真实 `call_id`、全部 `function_call_output`、`tools` 与模型参数；不要重新提问或重复执行工具。
3. **设定已变化时的重放：** 不可静默丢弃新设定，也**不可只删除 `previous_response_id` 后发送孤立的工具回答**。应改为不带 `previous_response_id` 的完整上下文重放，按顺序保留必要的历史输入、模型输出、`function_call`、`function_call_output` 及必要的 `reasoning` 项。
4. **流式与非流式同步检查：** 确保两条路径均遵循上述规则，避免仅修复其中一个分支。

</details>

---

## 📦 安装方式

### 方式一：直接下载 `.tpg` 安装包（推荐）
1. 前往本仓库右侧的 **Releases** 页面，按需下载对应插件的 `.tpg` 文件：
   - **角色资料面板 Reborn：** `com.relationship.panel-11.0.0-reborn.7.tpg`
   - **剧情选择器 Reborn：** `com.cyoa.choices-3.0.0-reborn.5.tpg`
   - **剧情档案：** `com.story.continuity-3.2.1.tpg`
   - **主动提问 · 续写增强：** `com.agent.inquiry-0.2.1-beta.2.tpg`
2. 在 Tavo 插件管理中导入 `.tpg` 文件并启用对应插件。
3. 按各插件说明开启「高级渲染」或「工具使用」。

### 方式二：从源码目录安装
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
