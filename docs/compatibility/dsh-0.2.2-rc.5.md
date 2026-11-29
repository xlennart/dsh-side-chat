# Side Chat 1.2.3 · DSH 0.2.2-rc.5

验证日期：2026-11-29。用户选择 `latest/next` 通道的 `0.2.2-rc.5`，不以 `0.2.3-alpha.3` 实验通道为目标。范围为本仓库 Side Chat。

## 基线与来源

- 插件基线：1.2.2，提交 `acb3e676fa138cc844ef15fbedd96a6a8076f8d7`，41 项测试全通过。
- 目标：官方 npm `@deepseek-ai/dsh@0.2.2-rc.5`，Node.js 24.20.0；上游标签 `dsh-v0.2.2-rc.5` 指向 `9c2670d3bce5275e0d1610272958121af87787bb`。
- 官方升级指南和 rc.1→rc.5 的精确标签源码差异都已核对。主机源码含已有定制，因此运行验收使用另行安装的官方 npm 包及全新 DSH_HOME，而非定制源码。
- 使用全局 plugin-fast-adapt、plugin-upgrade 和 plugin-test。保留既有 outputs/、tmp/ 和用户宿主修改。

## 七类接缝与上游变化

| 接缝 | 核查结论 |
| --- | --- |
| 源码补丁 | 不向 DSH 注入源补丁；Side Chat 仍只替换自己的 conversation 装配入口。 |
| 事件 | 上下文读取继续经 sessionQuery；不分类 CONTENT_REFUSED/MALFORMED_RESPONSE，rc.3 的拒绝码变更无需迁移。 |
| 服务与 Remote | create/resume、持久化 snapshot、模型 fallback、六参数 sendSession acceptance 仍适用。上游移除 parentAgent/isOwnedBy/roots，本插件不消费这些接口。 |
| 文件系统 | 仅使用隔离 profile 运行；会话删除仍按持久化 location 归属处理。 |
| UI、工具和命令 | 真实验证原生 header、factory、输入框及 side_chat_context。rc.5 的嵌入式宽度轴与主栏不同，已修正默认宽屏留白；维持 embedded occurrence，避免改变原生文件粘贴路由。 |
| 自定义通道 | 继续使用 connection 的鉴权 RPC。读回真实打开/保留/关闭行为，不引入额外监听端口。 |
| 子进程和输出 | 插件没有新增子进程；测试宿主为独立 Node CLI、端口 3091，日志和 scripted LLM fixture 均留在隔离输出目录。 |

官方 rc.4 改变 DeepSeek Web Search 的默认 provider；Side Chat 使用原生 preset/tools，未覆盖搜索配置，无需强制旧 provider。未使用真实模型凭据，所以不宣称已验证供应商网络或搜索计费行为。

扫描 3 个源码文件、1829 行，零命中。该工具本轮仅纳入一个可解析指南条目，不能代表所有上游变化；因此另行人工阅读 rc.3/rc.4 指南，并核对 Agent、slots、conversation、input、session 和持久化的标签差异。

## 修改与运行证据

rc.5 将 embedded composer 默认横向留白设为 8px，宽度上限也与主栏不同。在 1908px 窗口、约 813px 等宽两栏中，原包输入卡片分别为 712px 和 775px。现在并排 factory 侧聊使用与主栏一致的原生 CSS 宽度变量，16px clearance，ResizeObserver 测量自身列宽；两栏卡片均为 712px。保留原生正文、输入、工具栏和 embedded 文件粘贴语义。

验证包括：

- `npm test`：基线 41 项全通过；npm 作用域迁移增加包名/patch 解析一致性回归后，42 项全通过。
- 原发布包在官方 rc.5 新 profile 冷启动，主会话产生已知事实，侧聊实际调用 side_chat_context 并拿到父事件后回复。
- 选中文字、引用到侧聊并发送；接收后侧输入和引用清空，主草稿保留。
- 布局修正后重新打包安装、冷重启并回放同一段历史；原侧聊回复与主草稿恢复，侧聊行隐藏。
- 最终 1.2.3 包经真实关闭对话框保留并重开，ID 和历史回复不变；删除后重开不再使用已删除 ID。未携带登录 Cookie 的 RPC 返回 401。
- 宽屏 1908px：两张输入卡片均 712px；窄屏 900px：两张卡片相差 1px（分栏取整）。标题栏、单行输入框和模型工具栏垂直对齐。
- ego-browser 实际截图已查看，未以构建或 mock 冒烟代替视觉验收。

可复查的本地材料：`outputs/adapt-20261129-rc5/` 内的 fixture.mjs、home/profiles/web/、browser-*.mjs、model-calls.json、blank-geometry.json、geometry-wide.json、geometry-narrow.json、before-wide.png、after-wide.png、after-narrow.png、tests.log；工具报告位于 `outputs/sidechat-*-20261129*.json`。这些日志不随发布包外发。

## 环境诊断与边界

环境工具报告用户共享依赖农场存在 341 条目标不可达链接（339 条指向旧宿主嵌套 node_modules），并据此推断客户端注入名册缺项；当前全局 CLI 实际链接源码宿主，不能仅凭工具静态路径推断断言真实 UI 已坏。隔离官方宿主成功挂载了相同 inject，证明这些报告不等于插件包名被上游删除。没有擅自清理共享依赖或其他插件。

未验证：Better Sidebar 融合、真实模型网络、alpha.3、全部历史 engine 范围、用户自定义会话宽度偏好同步。用户正式 Web/Desktop 的全量健康状态不包含在本次隔离验收结论中。

回退可恢复基线提交对应 Side Chat 文件或重新安装 1.2.2 安装包；本任务不改动用户宿主源码或其他插件。发布与实际 profile 安装状态须另行核实，不由本兼容性报告代替。

## issue #3：可更新的 npm 分发

确认无作用域 npm 包由其他作者持有。本版分发包改名为 `@xlennart/dsh-side-chat`，root manifest 和 Cordis patch 使用同一安装名；内部 Cordis runtime name、工具、设置及 `sidechat-` 历史身份保持不变。旧安装应先移除旧 bundle 注册再添加新包，避免重复挂载。README 分别给出 npm registry update 与固定版本 GitHub tgz re-add，避免把两种升级机制混用。可选 npm OIDC 工作流及配置说明见 docs/NPM-PUBLISH.md。

构建后的浏览器模块也必须以作用域包名调用 `__ModuleLoader__.load`，否则宿主名册等待新名而模块注册旧名，UI 不会挂载。新增回归直接执行实际 bundle 的注册入口，修复前复现 id 不一致，修复后通过；保留独立的内部 Cordis runtime name。作用域包重新经过原生宿主冷启动和消息→工具→回复流程验证。
