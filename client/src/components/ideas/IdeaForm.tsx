import { useEffect } from 'react'
import { Drawer, Form, Input, Select, Slider, Space, Button } from 'antd'
import { IDEA_CATEGORIES, IDEA_STATUS_MAP } from '../../utils/constants'
import type { ContentIdea } from '../../api/ideas'

interface Props {
  open: boolean
  idea?: ContentIdea | null
  onClose: () => void
  onSubmit: (values: any) => void
  loading?: boolean
}

export default function IdeaForm({ open, idea, onClose, onSubmit, loading }: Props) {
  const [form] = Form.useForm()

  useEffect(() => {
    if (open) {
      if (idea) {
        form.setFieldsValue({
          ...idea,
          tags: idea.tags ? JSON.parse(idea.tags) : [],
        })
      } else {
        form.resetFields()
      }
    }
  }, [open, idea, form])

  const handleFinish = (values: any) => {
    onSubmit({
      ...values,
      tags: values.tags ? JSON.stringify(values.tags) : null,
    })
  }

  return (
    <Drawer
      title={idea ? '编辑选题' : '新建选题'}
      open={open}
      onClose={onClose}
      width={480}
      extra={
        <Space>
          <Button onClick={onClose}>取消</Button>
          <Button type="primary" loading={loading} onClick={() => form.submit()}>
            保存
          </Button>
        </Space>
      }
    >
      <Form form={form} layout="vertical" onFinish={handleFinish}>
        <Form.Item name="title" label="选题标题" rules={[{ required: true, message: '请输入标题' }]}>
          <Input placeholder="输入选题标题" />
        </Form.Item>

        <Form.Item name="category" label="分类" initialValue="general">
          <Select options={IDEA_CATEGORIES.map((c) => ({ value: c.value, label: c.label }))} />
        </Form.Item>

        <Form.Item name="description" label="选题描述">
          <Input.TextArea rows={4} placeholder="详细描述这个选题的想法..." />
        </Form.Item>

        <Form.Item name="tags" label="标签">
          <Select mode="tags" placeholder="输入标签后回车" />
        </Form.Item>

        <Form.Item name="source_url" label="参考链接">
          <Input placeholder="灵感的来源链接（可选）" />
        </Form.Item>

        <Form.Item name="priority" label="优先级" initialValue={0}>
          <Slider min={0} max={5} marks={{ 0: '0', 1: '1', 2: '2', 3: '3', 4: '4', 5: '5' }} />
        </Form.Item>

        {idea && (
          <Form.Item name="status" label="状态">
            <Select
              options={Object.entries(IDEA_STATUS_MAP).map(([key, val]) => ({
                value: key,
                label: val.label,
              }))}
            />
          </Form.Item>
        )}
      </Form>
    </Drawer>
  )
}
