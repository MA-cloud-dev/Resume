## 个人信息
*   **姓名**：马源鑫
*   **性别**：男
*   **出生年月**：2005-03
*   **电话**：13072762133
*   **邮箱**:   haren12341@163.com
*   **求职意向**: 后端开发实习(具备AI应用开发经验)
*   **Github**:  https://github.com/MA-cloud-dev/

## 教育经历
*   **2023.09 ~ 至今** | **武汉科技大学**(大三) | **计算机科学与技术专业** (本科) | **GPA前20%**
*  **在校荣誉**:  通过六级|校级三等奖学金|校级优秀学生


## 相关技能

*   **Go 后端开发**：熟悉 Go 语言特性，熟练使用 Gin + Gorm 进行 Web 开发，熟悉 Go 并发编程
*   **Python 开发**：熟悉 Python 语法，能使用 Flask 搭建 Web 服务，具备脚本与数据处理能力
*   **RAG / Agent**：熟悉 RAG 全链路构建（切片策略、混合召回、Rerank），会使用 LangGraph 构建具有任务规划、工具调用、记忆体系的 Agent。
*   **部署与云服务**：熟悉 Docker + Docker Compose + Nginx 项目部署，会使用阿里云 OSS 对象存储，了解 CDN 节点服务
*   **AI Coding 工具**：熟练使用 Codex、OpenCode、ClaudeCode 等 AI 编程工具提升开发效率，熟悉 MCP 协议与 Skills 机制，具备规范驱动开发实践
*   **其他**：熟悉 MySQL、Redis 基本使用，了解 Spring Boot 生态，熟悉 Git 版本管理


## 项目经历
### **GoWatch 轻量级服务监控系统**| **2026.05-2026.06**

**项目描述**：
基于 Go 实现轻量级服务监控系统 ,对标企业微服务监控需求, 打通目标管理、实例级探测、批量落库、规则分析、告警去重聚合、Web Dashboard 与模拟评估闭环。

**技术栈**：
Go + MySQL + net/http + goroutine/channel + React + Ant Design + Docker + Nginx

**个人职责**：
*   面对批量目标注册和服务启停依赖全表轮询的问题，设计 `Target API -> Worker Supervisor -> target goroutine -> results channel -> batch writer` 链路，用事件驱动处理创建/启停，启动时全量加载、运行中低频 reconcile 兜底；在 `1000` targets、`3` 分钟事件驱动测试中实现覆盖率 `100%`，target event drop 为 `0`。
*   面对慢实例、超时实例互相阻塞的问题，将早期全局任务队列 / Worker Pool 演进为每个 target 独立 goroutine，结合 `initial_jitter = target_id % interval_sec` 分散启动探测，使慢实例只影响自身；在 `1000` targets、`5` 分钟 Job 隔离测试中 `1000/1000` 目标均有结果，结果丢弃 `0`、批量写入失败 `0`。
*   面对高频探测和数据库写入压力，使用全局有限 `results channel`、多写入器批量 INSERT、批次大小 / 定时刷新和运行指标计数控制写入边界；在 `3000` 运行实例、`10` 分钟联调中结果队列最大长度为 `0`、结果丢弃 `0`、批量写入失败 `0`，最终平均批量插入耗时约 `12.58ms`。
*   面对误报、重复告警和告警风暴问题，设计失败率、连续失败、高延迟三类规则，加入多窗口确认、同目标同规则去重和按 job 聚合事件；在 `13` 类企业故障场景中验证 timeout、随机 500、高延迟、依赖故障、恢复、告警风暴和负样本，`3` 分钟事件驱动测试告警召回率 `97.94%`、误报率 `0.00%`。
**项目展示**：
*   GitHub:  https://github.com/MA-cloud-dev/gowatch
*   演示地址:  https://harenweb.online/gowatch/
### **FictionRag 多书小说 RAG 问答系统**| **2026.02-2026.04**

**项目描述**：
面向本地长篇小说原文构建多书 RAG 问答系统，支持文本清洗、结构化切片、混合召回、rerank 重排、答案生成、离线评测与 Web 在线访问。

**技术栈**：
Python + Flask + text-embedding-v4 + qwen3-rerank + BM25 + DeepSeek API + Docker + Nginx

**个人职责**：
*   负责 RAG 索引构建链路，针对长篇小说章节、场景分隔符和自然段结构设计切片规则，以场景聚合和自然段为基本单位生成 chunk，并保留 `book_name / chapter / scene_id / chunk_index` 等元数据，降低跨场景语义污染。
*   设计多书召回策略，融合 dense 向量召回与 BM25 稀疏召回，并加入多书路由、单书结果上限、scene 邻近上下文扩展和第 5 位 rescue slot，提升长文本人物、事件、地点类问题的可召回性。
*   接入 `qwen3-rerank` 对 Top 30 候选池进行重排，在线问答默认先召回候选再 rerank 选取 Top K；离线评测中在 10 卷 197 条样本上将 Recall@5 从 `78.68%` 提升到 `89.34%`，MRR 从 `0.7084` 提升到 `0.8276`。
*   搭建 Flask API 与轻量前端，支持在线问答、上下文溯源、访问次数控制和自定义 API Key 测试；基于 26 卷小说构建 `4729` 个 chunk，并在新增 16 卷 `319` 条样本评测中达到 Recall@5 `85.89%`，保证效果描述有可复现实验数据支撑。
**项目展示**：
*   GitHub:  https://github.com/MA-cloud-dev/FictionRag
*   演示地址:  https://harenweb.online/FictionRag/


## 自我评价

*   **具备完整交付闭环能力**：
    能围绕实际业务场景独立推进需求拆解、方案设计、接口实现、前后端联调、容器化部署与问题修复，在 GoWatch 服务监控系统、RAG 问答系统等项目中均有完整落地经历。

*   **具备 AI 应用工程化意识**：
    不局限于模型调用本身，能够将任务契约、工作流编排、CLI 工具、人工兜底、日志记录与结果回传组合到真实业务链路中，关注系统的可执行性、可审计性与可维护性。

*   **深度 AI 使用者**：
    日常使用 Codex、ClaudeCode 等 AI 编程工具辅助学习与开发，善于借助 AI 快速掌握新技术栈与前沿概念，保持对大模型应用、Agent 开发等方向的持续关注与实践。
