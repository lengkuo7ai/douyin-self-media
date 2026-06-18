export const IDEA_CATEGORIES = [
  { value: 'tutorial', label: '教程', color: 'blue' },
  { value: 'vlog', label: 'Vlog', color: 'green' },
  { value: 'comedy', label: '搞笑', color: 'orange' },
  { value: 'review', label: '测评', color: 'purple' },
  { value: 'trend', label: '热点追踪', color: 'red' },
  { value: 'knowledge', label: '知识科普', color: 'cyan' },
  { value: 'food', label: '美食', color: 'magenta' },
  { value: 'travel', label: '旅行', color: 'geekblue' },
  { value: 'fashion', label: '时尚', color: 'pink' },
  { value: 'general', label: '其他', color: 'default' },
]

export const IDEA_STATUS_MAP: Record<string, { label: string; color: string }> = {
  new: { label: '新选题', color: 'blue' },
  approved: { label: '已采纳', color: 'green' },
  in_progress: { label: '制作中', color: 'orange' },
  used: { label: '已使用', color: 'default' },
  archived: { label: '已归档', color: 'default' },
}

export const VIDEO_STATUS_MAP: Record<string, { label: string; color: string }> = {
  draft: { label: '草稿', color: 'default' },
  scripting: { label: '写脚本', color: 'blue' },
  filming: { label: '拍摄中', color: 'orange' },
  editing: { label: '剪辑中', color: 'purple' },
  ready: { label: '待发布', color: 'cyan' },
  published: { label: '已发布', color: 'green' },
  archived: { label: '已归档', color: 'default' },
}

export const SCRIPT_STATUS_MAP: Record<string, { label: string; color: string }> = {
  draft: { label: '草稿', color: 'default' },
  review: { label: '审核中', color: 'orange' },
  approved: { label: '已通过', color: 'green' },
  final: { label: '终稿', color: 'blue' },
}
