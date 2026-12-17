# 0.8.24 — 适配 DSH 0.3.0-rc.2 / Adapted to DSH 0.3.0-rc.2

`0.8.24` is the public release of the content first shipped as the `0.8.24-rc.1` / `0.8.24-rc.2` candidates: no code changed, only the version number. No protocol, ledger-format, permission or card-mode changes are included. The Host bridge for `0.3.0-rc.2` is a separate, exact-version maintenance action and is not part of this package.

`0.8.24` 是 `0.8.24-rc.1` / `0.8.24-rc.2` 两个候选内容的正式版：代码不变，只换编号。本次不改协议、账本格式、权限或卡片模式。`0.3.0-rc.2` 的 Host 桥接是独立的精确版本维护动作，不随本包分发。

## 候选 rc.1 — 适配 / Adaptation

- `engines.dsh` 与 `dsh-llm` / `dsh-tools` peer 增加 `0.3.0-rc.2`；React peer 改为 `^19.3.1`（宿主已升级到 React 19），`react-dom` 为可选 peer；cordis / schemastery 范围同步放宽。
- 0.3.0 只把子槽的 `renderSlot` 绑定给**声明该子槽**的条目，并拒绝第二个条目重复声明；官方用户渲染器还会调用 `conversation.chat.user-actions`。原先“低优先级遮蔽再包一层”会让原生用户行报 `renderSlot is not a function`。现在拥有被调用子渲染器的席位保留官方组件；作者标签改走宿主自有的 `conversation.chat.user.before` 链，气泡表面就地设样式。`0.2.2-rc.1` / `rc.4` 路径不变。
- UI 测试经统一适配层读取 hook 调度器，React 18 / 19 都能跑。
- 新增 `0.3.0-rc.2` 的精确版本桥接生成器与维护工具（见[安装说明](../installation.md)）。
- 全量隔离测试 558/558；真实 `0.3.0-rc.2` 内核 + 真实子代理工具的成对 pristine/桥接对照通过。

- `engines.dsh` and the `dsh-llm` / `dsh-tools` peers accept `0.3.0-rc.2`; the React peer moves to `^19.3.1` (the Host upgraded to React 19) with `react-dom` as an optional peer; cordis / schemastery ranges widened to match.
- 0.3.0 binds each child slot's `renderSlot` only to the entry that **declares** that slot and refuses a second declaration; the official user renderer also calls `conversation.chat.user-actions`. The old “shadow at low priority and wrap again” approach made the native user row throw `renderSlot is not a function`. Seats that own called child renderers now keep the official component; the author label rides the Host-owned `conversation.chat.user.before` chain and the bubble surface is styled in place. The `0.2.2-rc.1` / `rc.4` paths are unchanged.
- UI tests read the hook dispatcher through one adapter that works on React 18 and 19.
- Adds the exact-version bridge generator and maintenance tool for `0.3.0-rc.2` (see the [installation guide](../installation.en.md)).
- 558/558 in isolated tests; paired pristine/bridged comparison on the real `0.3.0-rc.2` kernel with the real subagent tool passed.

## 候选 rc.2 — 修复 / Fix

- 修复 0.3.0-rc.2 下用户气泡宽度随消息长短跳动、短消息被折成两行（“有什么风 / 险?”）。原因是 rc.1 把外层行收缩为 `fit-content`，宿主自己的 `.userStack` 再按 `82%` 上限相对这个收缩后的宽度取值，短消息被连环压窄。现在该行保持满宽，宽度与右对齐交还宿主规则；实测“有什么风险？”由 95px 两行恢复为 116px 一行，长句由两行恢复为一行。
- 新增静态回归测试：0.3.0 路径的用户行与气泡不得再设置 `width` 或任何 intrinsic 宽度；把旧规则放回去该测试会立即失败。
- 补齐文档：安装说明（中英）增加各 DSH 版本对应的桥接工具、`0.3.0-rc.2` 的目标路径差异与 `umask` 前置条件；本文件补记 rc.1。
- 全量隔离测试 559/559（Node 24.24.0，一次性容器，rc.2 桥测试实际执行未跳过）。

- Fixes user bubble width jumping with message length on 0.3.0-rc.2, where a short message folded into two lines (“有什么风 / 险?”). rc.1 shrank the outer row to `fit-content`; the Host's own `.userStack` then resolved its `82%` cap against that shrunken width and squeezed short messages. The row now stays full width and the Host rules own sizing and right alignment again. Measured: “有什么风险?” goes from 95px on two lines back to 116px on one line; a long sentence returns from two lines to one.
- Adds a static regression test: the 0.3.0 user row and bubble must not set `width` or any intrinsic width; restoring the old rule fails it immediately.
- Documentation: the installation guides (zh/en) now list the bridge tool per DSH version, the different `0.3.0-rc.2` target path and the `umask` precondition; this file also records rc.1.
- 559/559 in isolated tests (Node 24.24.0, disposable container, rc.2 bridge tests executed, not skipped).

## 未重验 / Not re-verified

- 0.3.0-rc.2 下的卡片模式浏览器表现。
- 运行中（running）的 Agent 提示态。
- `0.8.22` 回执补查的 CPU 回归。
- 真实模型、真实凭据与正式数据：按设计未使用。

- Card mode in a browser on 0.3.0-rc.2.
- The live (running) Agent hint state.
- The `0.8.22` receipt-rescan CPU regression.
- Real models, real credentials and production data: never used, by design.
