import Anthropic from '@anthropic-ai/sdk'
import { config } from '../config/env.js'

const SYSTEM_PROMPTS = {
  ideas: `你是一个抖音内容策略专家，擅长发现和策划爆款短视频选题。你需要根据用户提供的话题和领域，生成适合抖音平台的创意内容选题。

对于每个选题，请提供：
- title: 吸引人的选题标题（15字以内）
- description: 选题的详细描述（50-100字）
- category: 分类（从以下选择：tutorial教程, vlog, comedy搞笑, review测评, trend热点, knowledge知识, food美食, travel旅行, fashion时尚, general其他）
- tags: 3-5个相关标签
- score: 预估爆款指数（0-1之间的小数）

请严格返回JSON数组格式。`,

  script: `你是一个专业的抖音短视频脚本撰写师，擅长创作适合抖音平台的短视频脚本。你需要根据给定的主题、风格和时长，撰写一份完整的拍摄脚本。

脚本要求：
1. **开头钩子**（前3秒）：必须有吸引人的开头，抓住观众注意力
2. **内容主体**：有节奏感，段落清晰，标注镜头语言
3. **结尾引导**：包含互动引导（点赞、关注、评论）
4. **时长控制**：按给定时长合理分配各段落

请返回JSON格式：
{
  "title": "视频标题",
  "content": "完整的脚本内容（用Markdown格式，包含#标题、##段落、镜头标注等）",
  "hashtags": ["话题标签1", "话题标签2", ...]
}`,

  title: `你是一个抖音标题优化专家。你需要根据给定的标题和内容领域，生成多个优化后的标题建议。

对每个标题，考虑：
- 吸引点击但不过度标题党
- 包含关键词以利于搜索
- 使用数字、疑问、悬念等技巧
- 保持在20字以内

请严格返回JSON格式：
{
  "titles": ["优化标题1", "优化标题2", ...],
  "analysis": "简要的优化思路分析（50字以内）"
}`,
}

export class AIService {
  private client: Anthropic | null = null

  constructor() {
    if (config.anthropicApiKey) {
      this.client = new Anthropic({ apiKey: config.anthropicApiKey })
    }
  }

  private ensureClient() {
    if (!this.client) {
      throw new Error('AI 功能未配置，请设置 ANTHROPIC_API_KEY 环境变量')
    }
    return this.client
  }

  async generateContentIdeas(params: {
    topic: string
    niche: string
    count: number
  }): Promise<Array<{
    title: string
    description: string
    category: string
    tags: string[]
    score: number
  }>> {
    const client = this.ensureClient()

    const msg = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2048,
      temperature: 0.8,
      system: SYSTEM_PROMPTS.ideas,
      messages: [{
        role: 'user',
        content: `请为以下领域生成 ${params.count} 个抖音选题创意：\n话题：${params.topic}\n细分领域：${params.niche}\n\n请严格按照JSON数组格式返回，每个元素包含 title, description, category, tags, score 字段。直接返回JSON，不要包含任何其他文字。`,
      }],
    })

    const text = (msg.content[0] as any).text as string
    // Extract JSON from response (in case AI wraps it in markdown)
    const jsonMatch = text.match(/\[[\s\S]*\]/)
    if (!jsonMatch) throw new Error('AI 返回格式错误')
    return JSON.parse(jsonMatch[0])
  }

  async generateScript(params: {
    topic: string
    style: string
    duration: number
    keywords?: string[]
  }): Promise<{
    title: string
    content: string
    hashtags: string[]
  }> {
    const client = this.ensureClient()

    const msg = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4096,
      temperature: 0.8,
      system: SYSTEM_PROMPTS.script,
      messages: [{
        role: 'user',
        content: `请撰写一个抖音短视频脚本：\n主题：${params.topic}\n风格：${params.style}\n时长：${params.duration}秒\n关键词：${params.keywords?.join(', ') || '无'}\n\n请严格按照JSON格式返回，包含 title, content（Markdown格式）, hashtags 字段。直接返回JSON。`,
      }],
    })

    const text = (msg.content[0] as any).text as string
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('AI 返回格式错误')
    return JSON.parse(jsonMatch[0])
  }

  async optimizeTitle(params: {
    title: string
    niche: string
  }): Promise<{
    titles: string[]
    analysis: string
  }> {
    const client = this.ensureClient()

    const msg = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      temperature: 0.4,
      system: SYSTEM_PROMPTS.title,
      messages: [{
        role: 'user',
        content: `请优化以下抖音视频标题：\n原标题：${params.title}\n领域：${params.niche}\n\n请严格按照JSON格式返回，包含 titles（数组）和 analysis 字段。直接返回JSON。`,
      }],
    })

    const text = (msg.content[0] as any).text as string
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (!jsonMatch) throw new Error('AI 返回格式错误')
    return JSON.parse(jsonMatch[0])
  }
}

export const aiService = new AIService()
