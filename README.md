# DSH 模拟容器（@local/dsh-gui-container）

在 DeepSeek Harness Web UI 里增加一个**只读的 DSH 模拟容器**，并管理多套彼此隔离的 `.dsh` 环境与快照。

- **只读快照**：引用目录、收件箱、快照、导出物都只读渲染成仿 DSH 的界面；不加载外部插件、不执行外部技能、不写设置。模拟容器按当前 DSH Desktop 的侧栏、会话头、消息排版、过程折叠组和禁用输入框还原，只读快照不会被写入。
- **完整隔离**：每套 live 环境是独立的 `DSH_HOME`（独立 profile / 端口 / 进程），用同一份 DSH 安装启动；不合并、不污染主环境。桌面端把真实隔离实例内嵌到当前窗口，并带顶部返回条。
- **入口可切换**：管理页的「入口位置」可在「仅侧边栏」「仅设置页」「全都要」之间切换；「DSH 模拟容器」既在侧边栏，也在 DSH「设置 → DSH 模拟容器」中。
- **快照与导出**：从任意环境保存快照，支持「仅会话记录」「完整必要记录」「完整文件夹」；默认排除凭据，可显式包含。快照可导出为单个 `.zip` 文件；管理页「导入快照」可把文件夹或 `.zip` 文件（如 DSH 迁移备份）导入为只读快照。
- **本地优先**：只在本机回环地址上提供接口；只读模式不发起任何外网请求。

当前适配：DeepSeek Harness Desktop `0.2.1-rc.2`（实测），会话格式以 v4 为主。其他版本结构可能不同。

## 入口

安装后，默认（「全都要」）有两处入口：

- **侧边栏**：底部「用户切换」下拉环境列表；全局面板图标「DSH 模拟容器」打开管理页。选择只读环境直接进入模拟容器，选择 live 环境启动并打开真实实例（桌面端在当前窗口内嵌，见下）。
- **DSH 设置**：`设置 → DSH 模拟容器`（位于 Agent 预设之后），打开同一套管理页的紧凑布局，适合不想让侧边栏多出入口时使用。

管理页顶部的「入口位置」卡片可即时切换，并写入插件数据目录的 `preferences.json`：

| 模式 | 侧边栏「用户切换」+「DSH 模拟容器」 | 设置 → DSH 模拟容器 |
| --- | --- | --- |
| 仅侧边栏 | 显示 | 隐藏（设置导航中不出现） |
| 仅设置页 | 隐藏 | 显示 |
| 全都要（默认） | 显示 | 显示 |

在「仅设置页」下，管理页会从侧边栏入口隐藏，改从「设置 → DSH 模拟容器」进入；仍可只读查看环境或启动 live 环境。入口位置在刷新/重启后保持。

模拟容器内也有自己的“用户切换”下拉、仿 DSH 导航（插件 / 技能 / 设置 / 概览 / 管理容器）和退出按钮；会话页底部是只读的禁用输入框，不会发送消息。

## 使用

### 1. 引用一个外部 DSH 数据目录

在管理页的「添加环境」中填入包含 `sessions/` 的文件夹绝对路径，例如：

```text
D:\backup\虚拟机dsh会话记录\完整迁移包
```

- 方式选「只读引用」：只索引，不复制、不移动、不写入原目录。
- 方式选「隔离环境 (live)」：将该目录登记为一个独立 DSH_HOME；启动时会用同一份 DSH 程序在该目录上运行，因此**会真实写入该目录**。只在你确实想把它当独立环境用时才选 live。

### 2. 收件箱

插件会在自己的数据目录里创建 `inbox/`。把从其他设备复制来的 `.dsh` 数据文件夹（里面包含 `sessions/`）拖进这个文件夹，刷新环境列表即可。收件箱是插件管理目录，原位置的文件不会被改动。

### 3. 只读查看

点击环境卡片的「只读查看」或侧栏「用户切换」中的只读项：

- 左侧是仿真实 DSH 的侧栏：`deepseek HARNESS` 标识、禁用的「新会话」、插件 / 技能 / 设置 / 概览 / 管理容器入口、「工作区」搜索和会话列表、底部环境切换与退出；布局与主题跟随当前 DSH token。
- 中间是会话：标题栏（会话名、工作目录、只读标识、对话 / 概览标签）；用户消息右对齐气泡；助手最终回答用真实 DSH 风格 Markdown（标题、列表、引用、表格、代码块、行内代码、文件链接）；一次思维链 / 工具调用按轮折叠为「已完成 · N 步 · M 次工具调用」过程组，展开后可看「思考」行和紧凑的工具行（运行命令 / 读取文件 / 编辑文件等），再点开可看思考正文、调用参数与返回结果、结果图片；一次加载最近 30 条，可继续「加载更早」并保持当前滚动位置。
- 底部是只读的仿输入框（显示“只读快照 · 不会发送消息”）、模型与只读状态；无法发送。
- 插件 / 技能 / 设置页全部是静态模拟：开关和单选可以点击，但只会提示“只读快照：不会生效”，不会修改任何环境。
- 会话标题栏有「只读快照」标识；插件/技能/设置/概览页顶部也有只读提示。

### 4. 完整隔离（live 环境）

- 「新建空环境」会创建一个全新 `home`，默认 profile 为 `web`；点击「启动并打开」后，用当前 DSH 安装启动一个隔离实例，并带有自己的登录/模型设置、会话、插件和技能。
- **桌面端窗口内嵌**：live 实例启动后，真实隔离 DSH 页面会内嵌在当前 DSH 窗口内（Electron `<webview>` 租约 + 独立分区），顶部有专用返回条：
  - 「返回」只关闭内嵌页面，隔离实例继续运行，可随时从环境菜单或 live 悬浮条的「打开环境」重新进入；
  - 「停止环境」停止实例并关闭内嵌页；
  - 另有「在系统浏览器打开」作为备用；在普通 Web 环境（没有桌面桥）仍回退为新窗口/标签页打开。
  - 内嵌页面与主 DSH 完全隔离：只能加载本插件启动 API 返回的固定回环地址，不读取主 DSH 的存储；外部停止/移出环境时内嵌页会自动关闭。
- 「添加环境」选 live 可把已有 `.dsh` 目录作为独立环境。
- 启动一个 live 环境时会停止其他由本插件管理的 live 实例，避免多个实例同时占用内存；也可以手动「停止」。
- 移出一个 live 环境时会先停止它的进程；不会删除该环境文件夹。

### 5. 快照与导出

每个环境卡片的「保存快照」打开对话框：

| 预设 | 内容 |
| --- | --- |
| 仅会话记录 | `sessions/`、`storages/session_projcache/sessions/`、`storages/workspace.json` |
| 完整必要记录 | 上面 + `attachments/`、`skills/`、`.agent-presets/`、`skills-manager/state.json`、各 profile 的 `package.json` / `cordis.patch.yml` / `cordis.yml` / `pnpm-lock.yaml` / `pnpm-workspace.yaml` |
| 完整文件夹 | 整个源目录（含运行时依赖、缓存等） |

保存位置有三种：

- 「插件快照库」：保存为 `snapshots/<id>/` 文件夹，并加入环境列表。
- 「导出到指定文件夹」：复制到指定的绝对路径文件夹（不能位于源目录内），并加入环境列表。
- 「导出为 .zip 文件」：先按相同预设与凭据规则暂存到插件数据的 `tmp/`，再打包成单个 `.zip` 保存到指定文件（绝对路径，必须以 `.zip` 结尾），最后清理暂存；`.zip` 是文件而不是环境目录，**不会**加入环境列表。可用「选择文件夹」填入 `<文件夹>/dsh-snapshot-<时间>.zip`。

凭据规则：

- 默认排除 `.credentials*` 文件；勾选「包含凭据」后才会包含，请只在可信位置使用。ZIP 导出在写入压缩包时再次按此规则过滤；导入时也会在每一层重新过滤（默认不导入，见下）。
- 快照保存后会自动出现在环境列表里，可只读查看。
- 收件箱、引用环境、快照的源文件始终只读。

### 6. 导入快照（文件夹或 .zip）

管理页的「导入快照」卡片把本机的文件夹或 `.zip` 文件导入为新的只读快照：

- 「来源路径」填写绝对路径；文件夹可用「选择文件夹」填入，`.zip` 文件直接粘贴或输入完整路径（例如 `D:\backup\dsh-full-backup.zip`）。可选填写标题，留空则使用来源名称（`.zip` 去掉扩展名）。
- 导入会复制或解压到 `snapshots/<id>/`，用 `findDataHomes` 检测 DSH 数据（根目录或单层嵌套目录均可），写入 `dsh-container.snapshot.json`（`kind: 'dsh-gui-container-import'`，记录来源类型、profile、DSH home 相对路径与是否包含凭据），并追加 `kind: 'snapshot'`、`preset: 'imported'` 的环境。
- 默认排除 `.credentials*` 凭据文件：`.zip` 中的凭据条目根本不会被解压，文件夹中的凭据文件也不会被复制；只有勾选「包含凭据」才会保留，并显示明文凭据警告。
- 安全校验（ZIP 在解压前先解析并校验中央目录，任何一项不通过都不会写出文件）：
  - 拒绝路径穿越与越界路径：`..`、绝对路径、盘符、`:` 段、空字节，以及 Windows 保留/非法文件名；
  - 拒绝符号链接、FIFO/设备等特殊条目，拒绝加密 ZIP、不支持的压缩方式（仅 stored/deflate）和重复条目；
  - 限制：条目数 50000、解压后总大小 8 GiB、单文件 2 GiB、路径深度 64、解压比例（疑似压缩炸弹）；解压时再校验声明大小与 CRC32；
  - 文件夹导入同样拒绝符号链接/特殊文件，并应用相同的条目数与大小限制；来源不能包含插件快照目录或数据目录。
- 导入失败会清理未完成的 `snapshots/<id>/`，不会留下环境记录；导入成功的内容只读查看，不加载其中的插件/技能，不执行任何内容，也不写回来源。
- 可导入本插件导出的快照文件夹/`.zip`（原有快照标记会被导入标记覆盖），也可导入 DSH 备份 `.zip`（如 `dsh-full-backup.zip`，DSH home 在压缩包根目录）。

## 数据目录

插件自身数据位于 `<DSH_HOME>/dsh-gui-container/`：

```text
environments.json      环境登记表（标题、类型、根目录、profile）
preferences.json       插件偏好（当前为入口位置 placement：both/sidebar/settings）
inbox/                 收件箱（交给插件管理的 .dsh 数据文件夹）
snapshots/             插件快照库
homes/                 新建的空 live 环境
runs/                  live 实例日志与运行记录（含注入的隔离 SOMA 目录）
tmp/                   ZIP 导出时的临时暂存目录（打包完成后清理）
```

`<DSH_HOME>` 默认是 `%USERPROFILE%\.dsh`。插件不会写入任何会话日志。

## 安全与边界

- 接口注册在 `/_dsh/dsh-gui-container`，每个宿主进程生成一次性令牌；客户端通过回环专用的 bootstrap 入口取得令牌，之后所有数据接口都要带 `x-dsh-container-token`。
- `bootstrap` 只接受回环连接，并检查 `Origin` / `Sec-Fetch-Site` 是当前 DSH 页面或本机 HTTP 页面；普通外部网页不能取得令牌。其它接口仍只接受带令牌的请求。
- live 实例的启动程序固定为当前 DSH 自身的可执行文件，不接受请求传入的程序或任意参数；环境必须已登记。启动子进程时使用 `DSH_HOME`、独立的 `DSH_SOMA_DIR` 与独立端口。
- 只读模式不加载快照里的插件/技能，不连接外部网络；Markdown 里的链接只允许 `http(s)`，图片只通过宿主路由读取快照附件；原始 HTML 不会执行。
- `.credentials*` 不参与只读展示；文件夹/`.zip` 快照与导入默认不复制，只有显式勾选「包含凭据」才会包含。
- ZIP 导入只接受本机绝对路径（按路径读取，不走浏览器上传）；导入与导出接口同样要求带令牌的本机请求。
- **已知限制**：
  - 桌面端 live 窗口内嵌依赖当前 DSH Desktop 的 preload 桥（`window.dshDesktop.browser.acquire/release`）与 `<webview>` 租约策略；普通 Web 环境只回退为新窗口/标签页，不内嵌。若未来 DSH 改动该内部接口，内嵌可能失效，届时插件会报错并提供「在系统浏览器打开」。
  - 模拟容器的样式按 DeepSeek Harness Desktop `0.2.1-rc.2` 的真实布局与主题 token 还原；DSH 大幅改版后可能需要同步调整。过程组的“N 步 / M 次工具调用”是折叠摘要，不显示真实耗时；用户气泡为纯文本换行（不渲染行内 Markdown）。
  - 打开 live 内嵌页时，宿主窗口的 `Ctrl+Shift+I` / `F12` 可能被 guest 焦点截获，先点返回条或宿主空白区域再按。
  - ZIP 不保存空文件夹；经典 ZIP 上限约为 4 GB / 60000 个文件，超出时请改用「导出到指定文件夹」。ZIP64 打包/解包暂不支持；加密 ZIP 不支持导入（会明确拒绝）；ZIP 解压与索引时会在宿主进程内同步执行，超大备份会阻塞请求数秒。
  - 子代理会话只计入所属主会话的“子会话”数，不作为顶层会话列出。
  - 没有完整 `node_modules` 的快照里，插件描述会显示为“快照未包含该插件的说明”；只显示 profile 声明的名称/版本/启用状态。
  - 本插件的数据接口适用于本机回环访问；如果 DSH Web 以非回环方式暴露，bootstrap 会拒绝远程页面。
  - live 环境由独立 DSH 进程承载，profile 能否顺利启动取决于该 `.dsh` 里的 profile 与依赖是否完整；新建空环境使用 `web` profile。

## 开发与构建

```text
index.js                   Host 半体：路由、环境登记、快照、live 启动
lib/
  sessions.js              zstd 多帧会话解析、索引、会话视图模型
  artifacts.js             插件 / 技能 / 安全设置读取
  store.js                 环境登记、快照复制、ZIP 快照导出（暂存）与快照导入
  zip.js                   ZIP 安全读写：流式打包、中央目录校验、流式解压、限额与 CRC32
  prefs.js                 入口位置偏好（preferences.json）
  vendor/fflate/           内置 fflate 0.8.2（MIT，见 NOTICE.md / LICENSE）
  live.js                  live 实例启停
  util.js                  路径与数据目录辅助
src/client/                Client 源码（i18n、核心、管理页、切换菜单、模拟容器；
                           11-placement.js 入口位置/设置页、12-zip.js ZIP UI、
                           45-embed.js 桌面端 live 内嵌，以及各自的 i18n/CSS 文件）
scripts/build-client.mjs   将 Client 源码按顺序拼成 client.js（全部 *.js + style.css 后接其他 CSS）
client.js                  构建产物（运行时加载）
locale/                    插件标题/描述
icon.svg                   插件图标
```

重新构建 Client（用 DSH 自带 Node 24 即可）：

```bash
node scripts/build-client.mjs
node --check client.js
```

安装（当前环境已安装在 `desktop` profile）：

```bash
# 在 DSH 插件管理里安装本插件所在目录；
# 或 dsh plugin --profile desktop add <插件目录>
```

### 更新 Client 后必须重启 DSH Desktop

实测 DeepSeek Harness Desktop `0.2.1-rc.2` 会在 Host 进程启动时缓存一份 boot injections（包含每个插件 bundle 的 `rev`，由 `client.js` 的 mtime/size 决定）。重建 `client.js` 后，Host 侧 HMR 会把模块图换到新 rev，但**已经运行的 Desktop 主进程仍可能把旧 rev 发给新页面**；此时页面刷新会表现为：

- 控制台 `GET dsh-app://app/plugins/??@local/dsh-gui-container/client.js&rev=<旧rev> 404`；
- `web boot: 1 entry did not activate` / `@local/dsh-gui-container: import failed`，并弹出 DSH 的“应用无法启动或已意外停止”原生恢复对话框（包含“退出 / 重启 / 禁用第三方插件…”）。

这不是插件运行期错误，也不会损坏会话或环境数据。正确流程是：

1. 改源码 → 只运行一次 `node scripts/build-client.mjs`（避免多个构建并发写入）；
2. **重启 DSH Desktop**（弹窗时点「重启」，或退出后重新打开）；
3. 页面随新 Host 启动，自动加载新 bundle。

只改 Host 侧 `index.js` / `lib/*` 时，可在插件管理里把本插件关闭再启用（或重启 DSH）以重载 Host 代码；不要在页面加载过程中重建 `client.js`。本插件的测试/交付即按此流程完成。

## 设计参考与致谢

- 隔离实例的启动思路（同一 DSH 可执行文件 + `ELECTRON_RUN_AS_NODE=1` + 独立 `DSH_HOME` / 端口）参考了 [Lh1314-China/dsh-instance-launcher](https://github.com/Lh1314-China/dsh-instance-launcher)（MIT）的公开实现方式；界面与其余逻辑为原创。
- ZIP 压缩/解压使用内置的 [fflate](https://github.com/101arrowz/fflate) 0.8.2（MIT，Copyright (c) 2023 Arjun Barrett），源码与许可证见 `lib/vendor/fflate/`（`index.js` = 上游 `esm/index.mjs`，另见 `LICENSE`、`NOTICE.md`）；ZIP 容器校验、路径安全、凭据过滤与限额由本插件实现。
- 会话解析与只读浏览思路参考了 [impecme/Trajectory-Desk](https://github.com/impecme/Trajectory-Desk) 的公开行为；未复用其代码。
- 插槽、主题 token、Client 模块加载与安全约定遵循当前 DeepSeek Harness 的插件开发文档。
