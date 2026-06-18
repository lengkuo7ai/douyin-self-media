import { useState } from 'react'
import {
  Typography, Row, Col, Button, Table, Space, Tag, Drawer,
  Form, Input, Select, Popconfirm, Empty, Spin, message,
} from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined } from '@ant-design/icons'
import { useScripts, useCreateScript, useUpdateScript, useDeleteScript } from '../hooks/useScripts'
import { useIdeas } from '../hooks/useIdeas'
import { useVideos } from '../hooks/useVideos'
import { SCRIPT_STATUS_MAP } from '../utils/constants'
import AIGeneratePanel from '../components/scripts/AIGeneratePanel'
import type { Script } from '../api/scripts'
import dayjs from 'dayjs'

const { Title, Text } = Typography
const { TextArea } = Input

export default function ScriptsPage() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editingScript, setEditingScript] = useState<Script | null>(null)
  const [form] = Form.useForm()

  const { data: scripts, isLoading } = useScripts()
  const { data: ideas } = useIdeas()
  const { data: videos } = useVideos()
  const createScript = useCreateScript()
  const updateScript = useUpdateScript()
  const deleteScript = useDeleteScript()

  const handleCreate = () => {
    setEditingScript(null)
    form.resetFields()
    setDrawerOpen(true)
  }

  const handleEdit = (script: Script) => {
    setEditingScript(script)
    form.setFieldsValue({
      title: script.title,
      content: script.content,
      status: script.status,
      video_id: script.video_id,
      idea_id: script.idea_id,
    })
    setDrawerOpen(true)
  }

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      if (editingScript) {
        updateScript.mutate({ id: editingScript.id, ...values }, {
          onSuccess: () => setDrawerOpen(false),
        })
      } else {
        createScript.mutate(values, {
          onSuccess: () => setDrawerOpen(false),
        })
      }
    } catch { /* validation error */ }
  }

  const columns = [
    {
      title: '标题',
      dataIndex: 'title',
      key: 'title',
      render: (text: string, record: Script) => (
        <a onClick={() => handleEdit(record)}>{text}</a>
      ),
    },
    {
      title: '版本',
      dataIndex: 'version',
      key: 'version',
      width: 60,
      render: (v: number) => `v${v}`,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        const info = SCRIPT_STATUS_MAP[status]
        return <Tag color={info?.color}>{info?.label || status}</Tag>
      },
    },
    {
      title: '更新时间',
      dataIndex: 'updated_at',
      key: 'updated_at',
      width: 160,
      render: (t: string) => dayjs(t).format('YYYY-MM-DD HH:mm'),
    },
    {
      title: '操作',
      key: 'actions',
      width: 120,
      render: (_: unknown, record: Script) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)}>
            编辑
          </Button>
          <Popconfirm title="确定删除？" onConfirm={() => deleteScript.mutate(record.id)}>
            <Button size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ]

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={4} style={{ margin: 0 }}>📝 脚本管理</Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
          新建脚本
        </Button>
      </div>

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: 100 }}><Spin size="large" /></div>
      ) : scripts && scripts.length > 0 ? (
        <Table
          dataSource={scripts}
          columns={columns}
          rowKey="id"
          pagination={{ pageSize: 10 }}
        />
      ) : (
        <Empty description="还没有脚本" />
      )}

      {/* Create/Edit Drawer */}
      <Drawer
        title={editingScript ? '编辑脚本' : '新建脚本'}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        width={640}
        extra={
          <Space>
            <Button onClick={() => setDrawerOpen(false)}>取消</Button>
            <Button type="primary" loading={createScript.isPending || updateScript.isPending} onClick={handleSubmit}>
              保存
            </Button>
          </Space>
        }
      >
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="脚本标题" rules={[{ required: true }]}>
            <Input placeholder="输入脚本标题" />
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item name="idea_id" label="关联选题">
                <Select
                  allowClear
                  placeholder="选择关联的选题"
                  options={ideas?.map((i) => ({ value: i.id, label: i.title })) || []}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="video_id" label="关联视频">
                <Select
                  allowClear
                  placeholder="选择关联的视频"
                  options={videos?.map((v) => ({ value: v.id, label: v.title })) || []}
                />
              </Form.Item>
            </Col>
          </Row>

          {editingScript && (
            <Form.Item name="status" label="状态">
              <Select
                options={Object.entries(SCRIPT_STATUS_MAP).map(([k, v]) => ({
                  value: k,
                  label: v.label,
                }))}
              />
            </Form.Item>
          )}

          <Form.Item name="content" label="脚本内容">
            <TextArea
              rows={18}
              placeholder="在这里编写你的脚本内容...&#10;&#10;提示：&#10;1. 开头3秒要有吸引人的钩子&#10;2. 中间内容要有节奏感&#10;3. 结尾要有互动引导"
            />
          </Form.Item>
        </Form>

        {/* AI Generate Panel */}
        {!editingScript && (
          <AIGeneratePanel
            onScriptGenerated={(title, content) => {
              form.setFieldsValue({ title, content })
            }}
          />
        )}
      </Drawer>
    </div>
  )
}
