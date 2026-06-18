import { Card, Tag, Rate, Space, Typography } from 'antd'
import { BulbOutlined, LinkOutlined } from '@ant-design/icons'
import { IDEA_CATEGORIES, IDEA_STATUS_MAP } from '../../utils/constants'
import type { ContentIdea } from '../../api/ideas'

const { Text, Paragraph } = Typography

interface Props {
  idea: ContentIdea
  onClick?: () => void
}

export default function IdeaCard({ idea, onClick }: Props) {
  const category = IDEA_CATEGORIES.find((c) => c.value === idea.category)
  const statusInfo = IDEA_STATUS_MAP[idea.status]

  return (
    <Card
      hoverable
      onClick={onClick}
      style={{ height: '100%', borderRadius: 8 }}
      bodyStyle={{ padding: 16 }}
    >
      <Space direction="vertical" style={{ width: '100%' }} size="small">
        <Space>
          {statusInfo && <Tag color={statusInfo.color}>{statusInfo.label}</Tag>}
          {category && <Tag color={category.color}>{category.label}</Tag>}
          {idea.ai_generated === 1 && (
            <Tag color="pink" icon={<BulbOutlined />}>AI</Tag>
          )}
        </Space>

        <Text strong style={{ fontSize: 16 }}>{idea.title}</Text>

        {idea.description && (
          <Paragraph
            ellipsis={{ rows: 2 }}
            type="secondary"
            style={{ marginBottom: 0 }}
          >
            {idea.description}
          </Paragraph>
        )}

        {idea.tags && (
          <Space size={4} wrap>
            {(JSON.parse(idea.tags) as string[]).map((tag) => (
              <Tag key={tag} style={{ fontSize: 11 }}>#{tag}</Tag>
            ))}
          </Space>
        )}

        <Space style={{ justifyContent: 'space-between', width: '100%' }}>
          <Rate disabled value={idea.priority} count={5} style={{ fontSize: 14 }} />
          {idea.source_url && (
            <a href={idea.source_url} target="_blank" rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}>
              <LinkOutlined style={{ fontSize: 14 }} />
            </a>
          )}
        </Space>
      </Space>
    </Card>
  )
}
