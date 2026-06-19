export interface PersonalInfo {
  name: string
  gender: string
  birth: string
  phone: string
  email: string
  github: string
  githubUrl: string
  position: string
  tagline: string
}

export interface Education {
  period: string
  school: string
  grade: string
  major: string
  degree: string
  gpa: string
  honors: string[]
}

export interface SkillCategory {
  title: string
  icon: string
  color: string
  description: string
  tags: string[]
}

export interface ProjectMetric {
  label: string
  value: string
}

export interface Project {
  name: string
  period: string
  description: string
  techStack: string[]
  responsibilities: string[]
  metrics: ProjectMetric[]
  github: string
  githubUrl: string
  demo: string
  demoUrl: string
  accent: string
}

export interface SelfEvaluation {
  title: string
  content: string
}

export const personal: PersonalInfo = {
  name: '马源鑫',
  gender: '男',
  birth: '2005-03',
  phone: '13072762133',
  email: 'haren12341@163.com',
  github: 'MA-cloud-dev',
  githubUrl: 'https://github.com/MA-cloud-dev/',
  position: '后端开发 & AI 应用工程师',
  tagline: '聚焦 Go 后端与 RAG/Agent 工程化落地,具备从需求到部署的完整交付闭环能力',
}

export const education: Education = {
  period: '2023.09 - 至今',
  school: '武汉科技大学',
  grade: '大三',
  major: '计算机科学与技术',
  degree: '本科',
  gpa: 'GPA 前 20%',
  honors: ['CET-6 通过', '校级三等奖学金', '校级优秀学生'],
}

export const skills: SkillCategory[] = [
  {
    title: 'Go 后端开发',
    icon: 'Code',
    color: '#00add8',
    description: '熟悉 Go 语言特性,熟练使用 Gin + Gorm 进行 Web 开发,熟悉 Go 并发编程',
    tags: ['Go', 'Gin', 'Gorm', '并发编程', 'net/http'],
  },
  {
    title: 'Python 开发',
    icon: 'Console',
    color: '#3776ab',
    description: '熟悉 Python 语法,能使用 Flask 搭建 Web 服务,具备脚本与数据处理能力',
    tags: ['Python', 'Flask', '数据处理', '脚本开发'],
  },
  {
    title: 'RAG / Agent',
    icon: 'Robot',
    color: '#722ed1',
    description: '熟悉 RAG 全链路构建(切片策略、混合召回、Rerank),会使用 LangGraph 构建具备任务规划、工具调用、记忆体系的 Agent',
    tags: ['RAG', 'LangGraph', 'Embedding', 'Rerank', 'BM25', 'Agent'],
  },
  {
    title: '部署与云服务',
    icon: 'CloudServer',
    color: '#13c2c2',
    description: '熟悉 Docker + Docker Compose + Nginx 项目部署,会使用阿里云 OSS 对象存储,了解 CDN 节点服务',
    tags: ['Docker', 'Docker Compose', 'Nginx', '阿里云 OSS', 'CDN'],
  },
  {
    title: 'AI Coding 工具',
    icon: 'Thunderbolt',
    color: '#fa8c16',
    description: '熟练使用 Codex、OpenCode、ClaudeCode 等 AI 编程工具提升开发效率,熟悉 MCP 协议与 Skills 机制,具备规范驱动开发实践',
    tags: ['Codex', 'OpenCode', 'ClaudeCode', 'MCP 协议', 'Skills'],
  },
  {
    title: '其他',
    icon: 'Database',
    color: '#52c41a',
    description: '熟悉 MySQL、Redis 基本使用,了解 Spring Boot 生态,熟悉 Git 版本管理',
    tags: ['MySQL', 'Redis', 'Spring Boot', 'Git'],
  },
]

export const projects: Project[] = [
  {
    name: 'GoWatch 轻量级服务监控系统',
    period: '2026.05 - 2026.06',
    description:
      '基于 Go 实现轻量级服务监控系统,对标企业微服务监控需求,打通目标管理、实例级探测、批量落库、规则分析、告警去重聚合、Web Dashboard 与模拟评估闭环。',
    techStack: ['Go', 'MySQL', 'net/http', 'goroutine/channel', 'React', 'Ant Design', 'Docker', 'Nginx'],
    responsibilities: [
      '面对批量目标注册和服务启停依赖全表轮询的问题,设计 Target API → Worker Supervisor → target goroutine → results channel → batch writer 链路,用事件驱动处理创建/启停,启动时全量加载、运行中低频 reconcile 兜底。',
      '面对慢实例、超时实例互相阻塞的问题,将早期全局任务队列演进为每个 target 独立 goroutine,结合 initial_jitter 分散启动探测,使慢实例只影响自身。',
      '面对高频探测和数据库写入压力,使用全局有限 results channel、多写入器批量 INSERT、批次大小/定时刷新和运行指标计数控制写入边界。',
      '面对误报、重复告警和告警风暴问题,设计失败率、连续失败、高延迟三类规则,加入多窗口确认、同目标同规则去重和按 job 聚合事件。',
    ],
    metrics: [
      { label: '事件覆盖率', value: '100%' },
      { label: 'target event drop', value: '0' },
      { label: 'Job 隔离测试', value: '1000/1000' },
      { label: '批量插入耗时', value: '12.58ms' },
      { label: '告警召回率', value: '97.94%' },
      { label: '误报率', value: '0.00%' },
    ],
    github: 'MA-cloud-dev/gowatch',
    githubUrl: 'https://github.com/MA-cloud-dev/gowatch',
    demo: '在线演示',
    demoUrl: 'https://harenweb.online/gowatch/',
    accent: '#1677ff',
  },
  {
    name: 'FictionRag 多书小说 RAG 问答系统',
    period: '2026.02 - 2026.04',
    description:
      '面向本地长篇小说原文构建多书 RAG 问答系统,支持文本清洗、结构化切片、混合召回、rerank 重排、答案生成、离线评测与 Web 在线访问。',
    techStack: ['Python', 'Flask', 'text-embedding-v4', 'qwen3-rerank', 'BM25', 'DeepSeek API', 'Docker', 'Nginx'],
    responsibilities: [
      '负责 RAG 索引构建链路,针对长篇小说章节、场景分隔符和自然段结构设计切片规则,以场景聚合和自然段为基本单位生成 chunk,保留 book_name/chapter/scene_id/chunk_index 元数据,降低跨场景语义污染。',
      '设计多书召回策略,融合 dense 向量召回与 BM25 稀疏召回,加入多书路由、单书结果上限、scene 邻近上下文扩展和第 5 位 rescue slot,提升长文本人物、事件、地点类问题的可召回性。',
      '接入 qwen3-rerank 对 Top 30 候选池进行重排,在线问答默认先召回候选再 rerank 选取 Top K;离线评测中在 10 卷 197 条样本上显著提升召回效果。',
      '搭建 Flask API 与轻量前端,支持在线问答、上下文溯源、访问次数控制和自定义 API Key 测试;基于 26 卷小说构建 4729 个 chunk,保证效果描述有可复现实验数据支撑。',
    ],
    metrics: [
      { label: 'Recall@5 提升', value: '78.68% → 89.34%' },
      { label: 'MRR 提升', value: '0.7084 → 0.8276' },
      { label: 'chunk 数量', value: '4729' },
      { label: '评测样本', value: '197 条' },
      { label: '小说规模', value: '26 卷' },
      { label: '新增样本 Recall@5', value: '85.89%' },
    ],
    github: 'MA-cloud-dev/FictionRag',
    githubUrl: 'https://github.com/MA-cloud-dev/FictionRag',
    demo: '在线演示',
    demoUrl: 'https://harenweb.online/FictionRag/',
    accent: '#722ed1',
  },
]

export const evaluations: SelfEvaluation[] = [
  {
    title: '完整交付闭环能力',
    content:
      '能围绕实际业务场景独立推进需求拆解、方案设计、接口实现、前后端联调、容器化部署与问题修复,在 GoWatch 服务监控系统、RAG 问答系统等项目中均有完整落地经历。',
  },
  {
    title: 'AI 应用工程化意识',
    content:
      '不局限于模型调用本身,能够将任务契约、工作流编排、CLI 工具、人工兜底、日志记录与结果回传组合到真实业务链路中,关注系统的可执行性、可审计性与可维护性。',
  },
  {
    title: '深度 AI 使用者',
    content:
      '日常使用 Codex、ClaudeCode 等 AI 编程工具辅助学习与开发,善于借助 AI 快速掌握新技术栈与前沿概念,保持对大模型应用、Agent 开发等方向的持续关注与实践。',
  },
]

export const navLinks = [
  { key: 'hero', label: '首页' },
  { key: 'about', label: '关于我' },
  { key: 'skills', label: '技能栈' },
  { key: 'projects', label: '项目展示' },
  { key: 'contact', label: '联系方式' },
]
