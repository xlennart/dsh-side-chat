# Side Chat 1.2.5 · DSH 0.4.0-rc.2

2026-12-31 核对 npm latest、next 及本机 Web，目标均为 0.4.0-rc.2。保留原有范围和 rc.1，单独加入 rc.2。没有为 0.4.1-alpha.1 放宽版本限制。

## 从 rc.1 到 rc.2

官方标签 dsh-v0.4.0-rc.2 指向 29eacede0b60be1d4943f53ab40854d55a207ffd。plugin-fast-adapt 扫描 3 个源文件，升级指南唯一条目涉及 POSIX 文本文件的创建权限。Side Chat 未调用 ctx.fs.writeText，本次无需修改运行时代码。新增包清单和锁文件的版本一致性测试。

## 验证

- Windows、Node 24.20.0、独立 DSH_HOME，从 1.2.5 压缩包加载正式插件。47 项自动测试和加载冒烟通过。
- DSH Web 使用脚本模型，实际调用 side_chat_context，确认工具结果进入下一轮。选文引用、发送后清理、主草稿保护、保留重开与删除后创建新会话均通过。
- 900 px 视口下两侧输入卡宽 382 / 383 px，1908 px 下均为 712 px。两侧标题栏均高 76 px，输入卡顶部均为 710 px。
- 未实测外部模型、Better Sidebar 联动或其他系统。宿主持有写锁时仍可能拒绝删除历史会话，插件会显示错误并保留数据。
