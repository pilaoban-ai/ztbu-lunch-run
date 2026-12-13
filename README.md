# 干饭行动 · 郑工商｜最后一份鸡腿

**LUNCH-2　·　2026 年 12 月 13 日　·　玩法与接口同步**

第一名才有鸡腿饭。三人同跑，前面有人就要找空道，能量攒满才能再次冲刺。玩法见[主 PRD](specs/PRD.md)，开发对接看[协作协议](specs/协作协议.md)。本轮只升级开发要求，旧试玩页仍是首轮原型。

## 队友从这里开始

**[下载 LUNCH-2 文档包](https://github.com/pilaoban-ai/ztbu-lunch-run/releases/download/lunch-2/LUNCH-2-docs.zip)　·　[给编程助手的完整提示词](specs/TEAM_PROMPT.md)　·　[微信群通知](specs/微信群同步.md)**

- 已经在开发的队友保留原目录。将文档包解压到原项目根目录，得到与 src/ 同级的 LUNCH-2-docs/。已解压过首批 v2.0 文档的队友可以直接用下方链接，无需重复解压。
- 新队友可直接[下载本版完整协作目录](https://github.com/pilaoban-ai/ztbu-lunch-run/archive/refs/tags/lunch-2.zip)，解压后打开含 src/ 和 tools/ 的文件夹。仓库包含可独立开发的旧版预览和新版文档，主程序由 A 本地维护。
- 打开原工程，将下方的 B 换成本人岗位字母，整段发给自己的 Agent。

> 我是 B。请读取 https://raw.githubusercontent.com/pilaoban-ai/ztbu-lunch-run/lunch-2/specs/TEAM_PROMPT.md 并按 LUNCH-2 完成本岗开发、自测和打包。保留现有修改，只改本岗目录。返回 ZIP 路径和待联调项，不代发、不推送。

若助手不能打开链接，请它读本地 `LUNCH-2-docs/specs/TEAM_PROMPT.md` 或仓库内的 `specs/TEAM_PROMPT.md`。岗位分工见 [A 主程序](roles/A.md)、[B 人物](roles/B.md)、[C 界面](roles/C.md)、[D 道具与提交](roles/D.md)。

在原工程用 `node tools/serve.mjs` 看现有样例，用 `node tools/verify.mjs` 检查旧接口。新插槽、能量、AI 和战报需 A 更新共享程序后再验收。回包命令及版本识别看[协议第 5 节](specs/协作协议.md)。

## 今日合并安排

| 北京时间 | 目标 |
| --- | --- |
| 现在 | B 复用人体，C 改状态与布局，D 做两种障碍。无需等待实景照片。A 维护共享接口。 |
| 12:50 | 目标回传各岗最小可接入包，附已测与未测。时间不够先交能接的部分。 |
| 13:00–13:30 | A 按 D → B → C 接入，在主工程核对一整局。13:30 进度检查，随后只修阻塞问题。 |
| 14:00–14:30 | A 给 D 定稿和实测说明，D 录屏、核对提交并回传回执。14:50 复核，15:00 截止。 |

## A 本机与比赛交付

主工程执行 `npm run dev` 或构建后本地预览。主工程不在群发包中。午后依据照片还原教学楼出口、校道与食堂，处理人脸和车牌。保留原素材、实际 AI 工具使用过程和授权说明。

按[赛事指南](https://hcnazirf4tro.feishu.cn/docx/S6m0dv5rhopacuxdQi0c6B3tn7e)原分工，优先确保能玩完整一局、能认出校园、观众能看清超车原因。展示按 5 分钟路演、2 分钟问答准备。仅提交当天实际实现。原始照片、口令、私人对话、测试页和协作包不得作为成品发布。
