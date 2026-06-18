import { useState } from 'react'
import { Form, Input, Select, InputNumber, Button, Spin, Typography, message } from 'antd'
import { RobotOutlined } from '@ant-design/icons'
import { useGenerateScript } from '../../hooks/useAI'

const { Text } = Typography

interface Props {
  onScriptGenerated: (title: string, content: string) => void
}

const STYLE_OPTIONS = [
  { value: 'tutorial', label: '教程/教学' },
  { value: 'vlog', label: 'Vlog日常' },
  { value: 'comedy', label: '搞笑/段子' },
  { value: 'review', label: '测评/种草' },
  { value: 'knowledge', label: '知识科普' },
  { value: 'story', label: '故事/剧情' },
]

export default function AIGeneratePanel({ onScriptGenerated }: Props) {
  const [form] = Form.useForm()
  const generateMutation = useGenerateScript()

  const handleGenerate = async () => {
    try {
      const values = await form.validateFields()
      const result = await generateMutation.mutateAsync(values)
      onScriptGenerated(result.title, result.content)
      message.success('脚本生成成功！已填入编辑器')
    } catch { /* validation or API error */ }
  }

  return (
    <div style={{ padding: '16px 0' }}>
      <div style={{ marginBottom: 16 }}>
        <Text strong><RobotOutlined /> AI 智能生成脚本</Text>
        <Text type="secondary" style={{ marginLeft: 8, fontSize: 12 }}>
          输入主题和风格，AI 帮你写脚本
        </Text>
      </div>

      <Form form={form} layout="vertical" size="small">
        <Form.Item name="topic" label="视频主题" rules={[{ required: true }]}>
          <Input placeholder="你想拍什么内容？" />
        </Form.Item>

        <Form.Item name="style" label="视频风格" rules={[{ required: true }]}>
          <Select placeholder="选择风格" options={STYLE_OPTIONS} />
        </Form.Item>

        <Form.Item name="duration" label="时长（秒）" initialValue={60}>
          <InputNumber min={15} max={300} step={15} style={{ width: '100%' }} />
        </Form.Item>

        <Form.Item name="keywords" label="关键词">
          <Select mode="tags" placeholder="输入关键词后回车" />
        </Form.Item>

        <Form.Item>
          <Button
            type="primary"
            icon={<RobotOutlined />}
            onClick={handleGenerate}
            loading={generateMutation.isPending}
            block
          >
            生成脚本
          </Button>
        </Form.Item>
      </Form>
    </div>
  )
}
