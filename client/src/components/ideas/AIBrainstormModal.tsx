import { useState } from 'react'
import { Modal, Form, Input, Slider, Button, List, Tag, Checkbox, Space, Spin, Typography } from 'antd'
import { BulbOutlined } from '@ant-design/icons'
import { useGenerateIdeas } from '../../hooks/useAI'
import { useCreateIdea } from '../../hooks/useIdeas'
import type { AIGeneratedIdea } from '../../api/ai'
import { IDEA_CATEGORIES } from '../../utils/constants'

const { Text } = Typography

interface Props {
  open: boolean
  onClose: () => void
}

export default function AIBrainstormModal({ open, onClose }: Props) {
  const [form] = Form.useForm()
  const [results, setResults] = useState<AIGeneratedIdea[]>([])
  const [selected, setSelected] = useState<Set<number>>(new Set())
  const [generated, setGenerated] = useState(false)

  const generateMutation = useGenerateIdeas()
  const createIdea = useCreateIdea()

  const handleGenerate = async () => {
    const values = await form.validateFields()
    const ideas = await generateMutation.mutateAsync(values)
    setResults(ideas)
    setGenerated(true)
    setSelected(new Set())
  }

  const handleSaveSelected = async () => {
    let saved = 0
    for (const idx of selected) {
      const idea = results[idx]
      await createIdea.mutateAsync({
        title: idea.title,
        description: idea.description,
        category: idea.category,
        tags: JSON.stringify(idea.tags),
        score: idea.score,
      })
      saved++
    }
    if (saved > 0) {
      setResults(results.filter((_, i) => !selected.has(i)))
      setSelected(new Set())
    }
  }

  const handleClose = () => {
    setResults([])
    setGenerated(false)
    setSelected(new Set())
    onClose()
  }

  return (
    <Modal
      title={<><BulbOutlined /> AI 智能选题</>}
      open={open}
      onCancel={handleClose}
      width={640}
      footer={
        generated ? [
          <Button key="regenerate" onClick={handleGenerate} loading={generateMutation.isPending}>
            重新生成
          </Button>,
          <Button key="cancel" onClick={handleClose}>关闭</Button>,
          <Button
            key="save"
            type="primary"
            disabled={selected.size === 0}
            onClick={handleSaveSelected}
            loading={createIdea.isPending}
          >
            保存选中 ({selected.size})
          </Button>,
        ] : [
          <Button key="cancel" onClick={handleClose}>取消</Button>,
          <Button key="generate" type="primary" onClick={handleGenerate} loading={generateMutation.isPending}>
            生成选题
          </Button>,
        ]
      }
    >
      {!generated ? (
        <Form form={form} layout="vertical">
          <Form.Item name="topic" label="话题方向" rules={[{ required: true }]}>
            <Input placeholder="例如：AI工具推荐" />
          </Form.Item>
          <Form.Item name="niche" label="细分领域" rules={[{ required: true }]}>
            <Input placeholder="例如：程序员效率提升" />
          </Form.Item>
          <Form.Item name="count" label="生成数量" initialValue={5}>
            <Slider min={1} max={10} marks={{ 1: '1', 3: '3', 5: '5', 7: '7', 10: '10' }} />
          </Form.Item>
        </Form>
      ) : generateMutation.isPending ? (
        <div style={{ textAlign: 'center', padding: 48 }}>
          <Spin size="large" tip="AI 正在生成选题..." />
        </div>
      ) : (
        <List
          dataSource={results}
          renderItem={(idea, idx) => {
            const category = IDEA_CATEGORIES.find((c) => c.value === idea.category)
            return (
              <List.Item>
                <Checkbox
                  checked={selected.has(idx)}
                  onChange={(e) => {
                    const next = new Set(selected)
                    e.target.checked ? next.add(idx) : next.delete(idx)
                    setSelected(next)
                  }}
                >
                  <Space direction="vertical" size={4}>
                    <Space>
                      <Text strong>{idea.title}</Text>
                      <Tag color={category?.color}>{category?.label || idea.category}</Tag>
                      <Tag color="pink">🔥 {((idea.score || 0) * 100).toFixed(0)}%</Tag>
                    </Space>
                    <Text type="secondary" style={{ fontSize: 12 }}>{idea.description}</Text>
                    <Space size={4}>
                      {(idea.tags || []).map((tag: string) => (
                        <Tag key={tag} style={{ fontSize: 10 }}>#{tag}</Tag>
                      ))}
                    </Space>
                  </Space>
                </Checkbox>
              </List.Item>
            )
          }}
        />
      )}
    </Modal>
  )
}
