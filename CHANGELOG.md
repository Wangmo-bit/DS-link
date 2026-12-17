# Changelog

各版本详细说明统一收在 [版本说明目录](docs/releases/README.md)，根目录只保留本更新日志作为入口。

> 版本口径：0.5.0–0.8.15 的若干候选曾用于维护者日用，不等于已有公共 Release；`0.8.16-pre.1` 曾获授权用于日用；日用为 `@wangmo-bit/ds-link@0.8.17`。0.8.18 是首个公开版本，同步发布到 npm 与 GitHub Release；更早版本为私有历史。0.8.24 为当前版本，代码与候选 `0.8.24-rc.2` 相同；0.8.22 的修复待双审、安装验证与发布。安装、源码与运行态不得混为一谈。当前产品要求见 [PRD.md](PRD.md)。

## 0.8.24 — 正式版 / Release

正式版 `0.8.24` 与候选 `0.8.24-rc.2` 代码相同，只换编号。以下为该内容的变更记录。

- 适配 DSH `0.3.0-rc.2`：`engines.dsh` 与 `dsh-llm` / `dsh-tools` peer 增加该版本，React peer 改为 `^19.3.1`；新增 `0.3.0-rc.2` 的精确版本桥接生成器与维护工具。
- 0.3.0 把子槽 `renderSlot` 绑定给声明方并拒绝重复声明，原遮蔽法会让原生用户行抛 `renderSlot is not a function`；拥有被调用子渲染器的席位改回保留官方组件，作者标签走宿主 `conversation.chat.user.before` 链。`rc.1` / `rc.4` 路径不变。
- **rc.2** 修复用户气泡宽度随消息长短跳动、短消息折成两行：外层行不再 `fit-content`，宽度与右对齐交还宿主规则；新增静态回归测试。安装说明（中英）补各版本桥接工具、`0.3.0-rc.2` 目标路径差异与 `umask` 前置条件。
- 全量隔离测试 559/559（Node 24.24.0）；`0.3.0-rc.2` 内核 + 真实子代理工具成对 pristine/桥接对照通过。未重验：rc.2 卡片模式浏览器表现、运行中 Agent 提示态、`0.8.22` 的 CPU 回归。
- [本版说明](docs/releases/RELEASE_NOTES-0.8.24.md)。是否已发布到 npm 与 GitHub Release 以 registry 与 Release 页面实际为准，不以本条为准。

## 0.8.22 — 修复候选 / Release candidate

- 修复回执补查为单个缺失目标触发全工作区标题折叠/冷日志解码的高 CPU：目标探测改为 header-only，不调用 `readTitleSnapshots`、不读无关正文。
- 补查目标按 `(nextAt, 稳定入队序)` 批处理；缺失/暂态分开退避；重复入队不重置计划，实际失败才推进 attempts。
- tick 单飞，in-flight 读复用；新发送/live 事件只唤醒该 target，不让旧读取吞掉后来的消息。
- 归档/旧格式可读目标继续核证；回执状态、协议、UI、权限不变。
- 全量隔离测试 539/539 通过；真实 HostAdapter 合成 Host 测试确认补查路径 `readTitleSnapshots=0`、无关 `readSession/readSurface=0`。
- 双审整改：旧 in-flight 失败不覆盖新唤醒；batch header probe 期间的新唤醒同样不被 probe 失败覆盖；已到期目标 wake 保留原到期位置（17 目标公平性）；补真实 HostAdapter flush 失败回归。
- 尚未 npm 发布、未安装到生产；待双审与所有者安装/发布授权。

## 0.8.21 — 公开正式版 / Public release

- 切回已访问会话不再重建卡片定义，只补新窗口事件归属；首屏即可认领已核实胶囊。
- 保留分组快照，切回不再先散成单条再合并；后台扫描继续校正。
- 全量隔离测试 526/526 通过；安装预览实测切回时胶囊与原生同屏（327ms vs 302ms）。
- [本版说明](docs/releases/RELEASE_NOTES-0.8.21.md) · [Release](https://github.com/Wangmo-bit/DS-link/releases/tag/v0.8.21)。

## 0.8.20 — 公开正式版 / Public release

- 修复气泡胶囊在会话切走再切回时反复等待身份查询、延迟约一秒才出现的问题。
- 已核实的持久消息身份按会话保留；切回时立即绑定新窗口并重注册卡片，胶囊先显示，状态后台刷新。
- 普通切走/切回不再清身份缓存；会话删除、插件卸载时才清。未核实/身份冲突仍退回原生。
- 全量隔离测试 525/525 通过；本地预览重启实测切换恢复即时显示。
- [本版说明](docs/releases/RELEASE_NOTES-0.8.20.md) · [Release](https://github.com/Wangmo-bit/DS-link/releases/tag/v0.8.20)。

## 0.8.19 — 公开正式版 / Public release

- 气泡模式收发胶囊统一合并规则：同轮、相邻、同方向、同对象、同消息类型、同真实状态，相邻间隔不超过五分钟；请求/通知/回复不混并，轮次或身份不明时逐条保留。
- 回执 `queued` / `received`、回复状态与查询新鲜度分开比较；流式调用改用持久序号/时间；仅发送历史首次打开也会分组。
- 修复原生回退、提问/计划确认、身份不符或反向胶囊被跨并的问题；分组计算改为线性，卡片模式不变。
- 全量隔离测试 524/524 通过；真实安装包浏览器验证收发双向 `×3`、合并弹窗逐条与卡片模式逐条。
- [本版说明](docs/releases/RELEASE_NOTES-0.8.19.md) · [Release](https://github.com/Wangmo-bit/DS-link/releases/tag/v0.8.19)。

## 0.8.18 — 公开正式版 / Public release

- 首个公开版本：npm 包 `@wangmo-bit/ds-link@0.8.18` 与 GitHub Release 同步发布；运行时代码与 0.8.17 相同，变化集中在打包身份、文档和安装入口。
- 去掉 `package.json` 的 `private` 门；中英首页、安装说明、发布/打包文档改为公开安装口径。
- 仓库 topics：`multi-agent`、`deepseek-harness`、`dsh-plugin`、`dsh`、`agent-collaboration`、`local-first`。
- [本版说明](docs/releases/RELEASE_NOTES-0.8.18.md) · [Release](https://github.com/Wangmo-bit/DS-link/releases/tag/v0.8.18)。

## 0.8.17 — 私有正式版 / Private release

- 修正 v0.8.16 的窄边界：Team 成员即使也出现在子智能体目录里，也不会因“恰好正在运行”被当作本轮已开工；Team 投递仍只算接收。
- 其余内容与 v0.8.16 相同：活跃轮显示父会话当前正在工作的直接子 agent；历史轮保留原轮证据；后台停止后移除。
- [本版说明](docs/releases/RELEASE_NOTES-0.8.17.md) · [私有 Release](https://github.com/Wangmo-bit/DS-link/releases/tag/v0.8.17)。

## 0.8.16 — 私有正式版 / Private release

- **修复：正在运行的子智能体显示成灰色。** 活跃轮改用宿主自己的子智能体菜单所用的同一实时运行来源，显示该父会话当前正在工作的直接子 agent，按稳定 ID 去重；本轮再次追问的、或未派发但仍在后台运行的子 agent 都计入。
- 历史轮保留原轮派发与完成证据，后续复用不把旧轮改成运行中；后台子 agent 停止后从活跃行移除，不冒充本轮完成。Team 投递仍只算接收。
- 活跃行包含跨轮后台工作时不再写“本轮”，只说明现在谁在工作。
- 包含 `0.8.16-pre.5`/`pre.6` 的全部内容；仓库仍私有、不发 npm、不自动更新日用、不上传视频。
- [本版说明](docs/releases/RELEASE_NOTES-0.8.16.md) · [私有 Release](https://github.com/Wangmo-bit/DS-link/releases/tag/v0.8.16)。

## 0.8.16-pre.6 — 私有预发布 / Private prerelease

- 所有者授权 GitHub 私有预发布，附可安装 tgz、SHA-256 与来源清单；仓库继续私有，npm 未发布，日用安装不自动更新。
- 整理现有本机会话协作、双模式与美元金额显示修复；相对 `pre.5` 仅更新打包身份与文档，无额外功能或账本格式变更。
- 中英文首页致谢仅保留 DS-Bot 与 Claude；未上传宣传视频。
- [本版说明](docs/releases/RELEASE_NOTES-0.8.16-pre.6.md) · [私有 Release](https://github.com/Wangmo-bit/DS-link/releases/tag/v0.8.16-pre.6)。

## 0.8.16-pre.5 — 未发布 / Unreleased

- 气泡模式对明显的多处美元金额采用保守显示修正，避免宿主把两个 `$` 之间的文字误解析为公式；不改原消息、复制或引用，常见数学公式保留。
- 仅处理可识别的同段货币表达，卡片模式仍沿用宿主原生渲染，个别含糊写法无法自动判断；详见[已知限制](docs/known-issues.md)。
- Bubble display prevents obvious dollar amounts from becoming unintended inline math, without changing stored text, copy or quote. Ambiguous syntax and native card-mode rendering remain subject to the Host parser.
- 已通过官方入口安装日用；独立审查、隔离回归及合成浏览器验证结果见[本版说明](docs/releases/RELEASE_NOTES-0.8.16-pre.5.md)。

## 0.8.16-pre.3 — 未发布 / Unreleased

- 统一外部名称：**DS-link** / **`Wangmo-bit/DS-link`** / **`@wangmo-bit/ds-link`**；不是只改首页品牌。
- 当前包元数据、客户端模块身份、安装与问题模板改用新名称；旧工具、API、服务/面板和存储/偏好标识留作兼容。
- 同仓改名，不复制新仓、不改写历史；旧日用包按单一启用包规则迁移，不删除旧数据或擅自重启。
- Unified repository/package identity with compatible tool and data namespaces. No npm/Release publication or visibility change.
- [本版说明](docs/releases/RELEASE_NOTES-0.8.16-pre.3.md)。

## 0.8.16-pre.2 — 未发布 / Unreleased

- 对外品牌统一为 **DS-link**，界面、双语首页和合成素材同步更新。
- 定位明确为当前本机 link；团队内 link、全网 Agent 邮箱式 link 属未来探索，先后未定，不宣传成已实现。
- 保留现有包名、工具名、数据及偏好标识，不改变通信行为和权限，不自动升级日用安装。
- Public-facing rename only; existing technical identifiers stay compatible. Local links work today; team/global links are future exploration, not implemented features.
- [本版说明](docs/releases/RELEASE_NOTES-0.8.16-pre.2.md)。

## 0.8.16-pre.1 — 2026-11-08 · 未发布 / Unreleased

- 开放准备：中英产品首页与合成展示、公共使用/安装/设置/排障/安全/贡献说明、反馈模板、依赖与包元数据、第三方许可。
- 气泡称呼不再写死维护者姓名，改为中性默认与浏览器本地名称设置；不改变发件身份。
- Host 桥保留为单独、显式前缀、默认只读检查的版本锁定维护工具，不自动安装；测试入口和 CI 增加隔离守卫与公开 SDK 夹具，补齐桥接/安装器回归。
- Open-source preparation only: bilingual product docs/assets, local display-name preference, portable opt-in Host maintenance, isolated SDK-backed regression and attribution. Initially preparation-only; separately authorized for daily-use installation on 2026-11-08. No public release or Git history rewrite.
- 详情：[候选说明](docs/releases/RELEASE_NOTES-0.8.16-pre.1.md) · [实际验收与待定项](docs/open-source-readiness.md)。

## 0.8.15 — 2026-11-08

- 引用图标改为**空心描线**，与复制/点赞/拉分支等原生图标风格一致（用户 2026-11-08 反馈实心图标突兀）。位置、行为、语义不变。详见 [RELEASE_NOTES-0.8.15.md](docs/releases/RELEASE_NOTES-0.8.15.md)。

## 0.8.14 — 2026-11-08

- “引用”按钮从作者行（只读统计区）移到宿主原生操作行：复制之后、点赞之前，16px 引用图标，随操作行一起悬停显示；点后仍把该消息作为原生引用插入输入框并聚焦。0.8.13 的放置把行为混进展示区，用户指出后调整。引用内容改为**消息的 Markdown 源文本**（保留格式），超过约 1200 字按节选插入并标注。卡片模式不显示该按钮。详见 [RELEASE_NOTES-0.8.14.md](docs/releases/RELEASE_NOTES-0.8.14.md)。

## 0.8.13 — 2026-11-08

- 气泡模式新增“引用”按钮（每条已结束的助手正文消息的作者行）：点击把该消息文本作为宿主原生原子引用插入输入框，用户接着输入即可针对该条回复；模型以引用块看到被回复对象（用户 2026-11-08 需求）。超过约 1200 字按节选插入并标注；不修改消息记录、不自动发送；卡片模式不变。详见 [RELEASE_NOTES-0.8.13.md](docs/releases/RELEASE_NOTES-0.8.13.md)。

## 0.8.12 — 2026-11-08

- 恢复气泡模式下每条助手消息下方的原生操作行（复制、好评/差评、在新对话中分支、用量与时间信息）；0.8.x 误把宿主的 `turn-tail` 当机制行静默，导致所有助手消息操作按钮消失（用户 2026-11-08 发现）。原生化、悬停显示，对齐沿用既有样式。详见 [RELEASE_NOTES-0.8.12.md](docs/releases/RELEASE_NOTES-0.8.12.md)。

## 0.8.11 — 2026-11-08

- 终态失败不再在气泡外单独画原生错误块：失败/主动停止/超过上限统一收进该轮气泡的一行摘要（`执行失败` / `已停止` / `超过上限` + 真实耗时与次数），行尾“查看原因”默认折叠，展开后仍在气泡内显示宿主原始错误块（用户 2026-11-08 决定）。无气泡可承载的终态行保持可见，绝不吞掉。详见 [RELEASE_NOTES-0.8.11.md](docs/releases/RELEASE_NOTES-0.8.11.md)。

## 0.8.10 — 2026-11-08

- 气泡模式下不再显示父子 agent 之间的内部消息胶囊（收到/已发送）：主会话时间线只保留与平行会话的通信胶囊（用户 2026-11-08 决定）。消息仍写入会话日志与模型上下文，投递协议、回执语义不受影响；卡片模式保留原有卡。
- 因此上一版的“直接消息发送中/失败 ×”胶囊在气泡模式不再出现；并行会话的“转圈→✓/×”语义不变。详见 [RELEASE_NOTES-0.8.10.md](docs/releases/RELEASE_NOTES-0.8.10.md)。

## 0.8.9 — 2026-11-08

- 统一收发状态小符号语义（用户 2026-11-08 拍板）：发出侧还在投递时转圈、对方宿主确认收到后 ✓、失败 ×、无法确认 ?；✓ 只表示“对方宿主已确认收到”，不表示已读。收到侧绝不显示 ✓，只有“已记录未进入模型上下文”这一真实等待显示转圈。
- 直接 agent 消息（send_message）增加“发送中”阶段：工具调用记录一出现就显示胶囊＋转圈，宿主确认后转 ✓、失败转 ×；只有可验证的直接父子地址才接管，其余保持原生行；卡片模式仍在确认后才出现，不变。详见 [RELEASE_NOTES-0.8.9.md](docs/releases/RELEASE_NOTES-0.8.9.md)。

## 0.8.8 — 2026-11-08

- 修复 0.8.7 中宽表格仍显示错位/左侧滚动条跑到气泡外：宿主给宽表格加了“全出血”偏移（负起始外边距 + 等量内边距），在气泡内会把滚动视口推到气泡左侧并裁掉表格；现在在气泡内抵消该偏移，表格对齐气泡内容区横向滚动。普通表格与卡片模式不变。详见 [RELEASE_NOTES-0.8.8.md](docs/releases/RELEASE_NOTES-0.8.8.md)。

## 0.8.7 — 2026-11-08

- 修复气泡模式宽表格溢出气泡：约束宿主表格滚动层到气泡宽度，恢复宿主表格尺寸，横向滚动留在泡内；窄表格、代码块、图片与卡片模式不变。详见 [RELEASE_NOTES-0.8.7.md](docs/releases/RELEASE_NOTES-0.8.7.md)。

## 0.8.6 — 2026-11-08

- 修复气泡模式 agent 小人完成状态：`ask_agent` 复用成功后不再永久灰色，按“运行中蓝 / 正常结束绿 / 未确认灰”显示；红色仅留给宿主可证明的真实失败（当前宿主把取消与错误折成同一布尔，中断仍为灰）。
- 完成证据收紧：仅本轮新建、显式 id 追问成功或本轮实际观察到运行，才把最新完成当作本轮证据；仅有 Team 投递确认或后续轮次占用时仍显示未确认。修复同毫秒创建/激活边界。卡片模式与协议不变。详见 [RELEASE_NOTES-0.8.6.md](docs/releases/RELEASE_NOTES-0.8.6.md)。

## 0.8.5 — 2026-11-08

- 修复 rc.1 气泡模式用户消息渲染崩溃：rc.1 官方 `user` 座位的 `children` 声明（`conversation.chat.user.before` 子链）由宿主提升到 entry 顶层，且子槽只能由官方声明一次；插件重注册该座位时既不能读取 `options.children`，也不能复制声明。现在包装器在原生 entry 带子链时通过 `inject` 提供与官方 `steering` 相同的空链渲染器，rc.5（无子链）不注入；不重声明子槽，避免宿主抛错。
- 定向测试改用真实 registry 形状（children 在 entry 顶层），覆盖 rc.1 注入与 rc.5 不注入两条路径。未改变宿主侧接口、功能或数据格式。
- 说明：0.8.4 为内部草案（复制 `children` 的方案会在宿主重声明校验处失败），未落标准目录、未安装、无 release notes，作废。

### 同批的宿主侧变更（不属于本插件包）

- rc.1 上完整气泡流与每轮 agent 小人依赖 Host 的 `conversation.chat.flow.adapter`；该接缝由版本绑定的私有 Host Web 客户端桥接提供，**不随本 tgz 发布**，单独受控安装、备份并记录收据。只装本包时气泡退回旧节点皮肤。宿主升级后需重新适配与授权。详见 PRD 第 8 节。

## Unreleased — 0.8.3 candidate

- 适配 DSH 0.2.2-rc.1（Cordis 4.1）：逐项核对配置读取、工具注册与分步准入、提示词组装、Session 查询/创建与投递、`session/event` 监听释放、`createUserMessage` 导出；两版声明同为已验证范围，`engines.dsh` 与相关 peer 改为 `0.2.1-rc.5 || 0.2.2-rc.1`。未重写、未加功能；统一图标保留。

## Unreleased — 0.8.2 candidate

- 图标按 2026-11-07 自制插件图标规范统一：64×64 圆角底板 `#e9edf9`、单色线条 `#33499f`（stroke 3.4、圆头），符号为两个圆角对话气泡相扣；替换 `assets/icon.svg`，包内仍只放矢量图。功能、配置、数据与安装格式均不变。

## Unreleased — 0.8.1 candidate

- 修复以子会话 ID 复用既有普通子 agent 时本轮缺少小人：调用中显示未确认或有证据的运行状态，成功结束及刷新后仍计入；同一 agent 去重。
- 按名称复用或自动续跑尚无可靠持久 ID 关联，不凭名称推测；失败调用及并发场景遵循保守显示。

## Unreleased — 0.8.0 candidate

- 气泡模式收发会话胶囊使用统一的灰绿色，深浅主题各自适配；卡片模式不变。
- 本轮成功向已有团队成员发送工作时，统计纳入该成员，与新建成员按身份合并；重复发送只算一位，不能从接受消息或未运行推断工作完成。任务板分配本身不唤醒成员，不单独视为调用。

## Unreleased — 0.7.1 candidate

- 修复气泡 agent 统计在时间线异步加载、轮次结束或翻阅历史后可能丢失：按宿主实际发布的轮次边界重新计算；不改变 agent 的统计口径或卡片模式。

## Unreleased — 0.7.0 candidate

- 气泡统计行显示本轮派出过的 agent：SVG 小人 + 同状态数量（蓝=运行中，绿=全部正常完成，灰=有实例未正常完成或状态未知），按 agent 去重、同一 agent 的多个实例合并判断，本轮没派就不显示。数据取自宿主 `subagent/catalog` 投影与子会话状态。**宿主只能区分「最近一轮是否正常完成」，分不出真错误与用户中断，因此不显示红色**；宁可显示未知也不把中断标成失败。

## Unreleased — 0.6.3 candidate

- 去掉运行中气泡标题里重复的“思考中”：该行只保留已用时间与真实次数，正在工作由气泡内的三点表达。

## Unreleased — 0.6.2 candidate

- 修复 0.6.0 的两个气泡问题：运行中的轮次始终保留气泡与思考三点；只有已结束且无正文的轮次才不渲染泡壳。另修复“只有作者名的空块”——现在消息块只在确实有内容时渲染。

## Unreleased — 0.6.1 candidate

- 修复 0.6.0 运行中气泡消失：`bodyless` 判定未排除运行中，一旦出现过程组就只剩 header；运行中的轮次现在始终保留气泡与思考三点。后由 0.6.2 补齐“只有作者名的空块”问题。

## Unreleased — 0.6.0 candidate

- 气泡模式重定信息架构（用户 2026-11-06 逐条拍板）：气泡内不再展示思考/工具过程，只留正文与一行统计（耗时 · 思考次数 · 工具次数，不含 token）；统计运行中实时更新、结束后定格。
- 不再产生无正文的空过程气泡；模型重试、轮次末尾、轮次触发等机制行不再单独渲染（保留不可见锚点）。工具级失败不提示（过程噪音）；轮次结束状态 `执行失败`/`已停止` 作为统计行前缀如实显示，宿主自己的终态失败行保留。
- 需要用户操作的事项（提问/计划确认）仍在气泡内保留一行提示，不因取消过程区而丢失。
- 会话与子 agent 消息在时间线只留居中胶囊，不铺正文；点击胶囊打开既有往返记录弹窗；投递状态小图标移入胶囊内，语义不变。
- 卡片模式未做任何改动。
- 版本 0.5.0 → 0.6.0：新增精确版本入口 `src/host/entry-0.6.0.js` 与 mount id `session-link-runtime-0-6-0`，不覆盖已安装的 0.5.0 包。

## Unreleased — 0.5.0 candidate

- Web 反馈批次：原生思考/工具过程收进同一气泡（默认折叠、运行中可展开、真实计时）——**该气泡内过程方案已在 0.6.0 被取代**；气泡/旧三卡整套显示模式（本浏览器保存）、往返记录 20 条分页与居中加载、收发提示小状态图标、子 agent 直接消息同款展示、思考省略号动画（尊重减少动态）。
- 官方安装合规整改：版本 0.4.0 → 0.5.0（避免同版本覆盖重打包）；新增精确版本物理入口 `src/host/entry-0.5.0.js` 与 mount id `session-link-runtime-0-5-0`；release notes 改为 0.5.0。
- 0.4.0 候选（未发布）保留其历史记录。

## Unreleased — 0.4.0 candidate

- `session_link_create` 新增 `existingProject:{path,title?}`：通过 Host workspace registry 登记已有项目目录，不创建/读取/修改目录内容；与 `workspaceId`/`newProject` 三选一，旧模式兼容。

- 会话间 send/reply/create 与投递/回执/回复状态。
- 双向聊天卡片：三行摘要、方向着色、卡内完成态技术行与轨迹入口。
- 设置页暂停/并发/回复等待/正文保留；记录页状态与关联组操作。
- 本地候选：尚未发布、未选许可证。

（更早的 0.2/0.3 历史保留在私有开发仓，不随本候选导入。）
