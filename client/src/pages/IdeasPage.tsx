import { useState } from 'react'
import {
  Typography, Row, Col, Button, Select, Input, Space, Spin, Empty, Popconfirm,
} from 'antd'
import { PlusOutlined, SearchOutlined, BulbOutlined } from '@ant-design/icons'
import { useIdeas, useCreateIdea, useUpdateIdea, useDeleteIdea } from '../hooks/useIdeas'
import IdeaCard from '../components/ideas/IdeaCard'
import IdeaForm from '../components/ideas/IdeaForm'
import AIBrainstormModal from '../components/ideas/AIBrainstormModal'
import { IDEA_CATEGORIES, IDEA_STATUS_MAP } from '../utils/constants'
import type { ContentIdea } from '../api/ideas'

const { Title } = Typography

export default function IdeasPage() {
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState<string | undefined>()
  const [statusFilter, setStatusFilter] = useState<string | undefined>()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editingIdea, setEditingIdea] = useState<ContentIdea | null>(null)
  const [aiModalOpen, setAiModalOpen] = useState(false)

  const { data: ideas, isLoading } = useIdeas({
    search: search || undefined,
    category: categoryFilter,
    status: statusFilter,
  })

  const createIdea = useCreateIdea()
  const updateIdea = useUpdateIdea()
  const deleteIdea = useDeleteIdea()

  const handleCreate = () => {
    setEditingIdea(null)
    setDrawerOpen(true)
  }

  const handleEdit = (idea: ContentIdea) => {
    setEditingIdea(idea)
    setDrawerOpen(true)
  }

  const handleSubmit = (values: any) => {
    if (editingIdea) {
      updateIdea.mutate({ id: editingIdea.id, ...values }, {
        onSuccess: () => setDrawerOpen(false),
      })
    } else {
      createIdea.mutate(values, {
        onSuccess: () => setDrawerOpen(false),
      })
    }
  }

  const handleDelete = (id: string) => {
    deleteIdea.mutate(id)
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={4} style={{ margin: 0 }}>💡 选题管理</Title>
        <Space>
          <Button icon={<BulbOutlined />} onClick={() => setAiModalOpen(true)}>
            AI 选题
          </Button>
          <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
            新建选题
          </Button>
        </Space>
      </div>

      {/* Filters */}
      <Space style={{ marginBottom: 24, flexWrap: 'wrap' }} size="middle">
        <Input
          placeholder="搜索选题..."
          prefix={<SearchOutlined />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 240 }}
          allowClear
        />
        <Select
          placeholder="分类"
          value={categoryFilter}
          onChange={setCategoryFilter}
          allowClear
          style={{ width: 140 }}
          options={IDEA_CATEGORIES.map((c) => ({ value: c.value, label: c.label }))}
        />
        <Select
          placeholder="状态"
          value={statusFilter}
          onChange={setStatusFilter}
          allowClear
          style={{ width: 120 }}
          options={Object.entries(IDEA_STATUS_MAP).map(([key, val]) => ({
            value: key,
            label: val.label,
          }))}
        />
      </Space>

      {/* Content */}
      {isLoading ? (
        <div style={{ textAlign: 'center', padding: 100 }}>
          <Spin size="large" />
        </div>
      ) : ideas && ideas.length > 0 ? (
        <Row gutter={[16, 16]}>
          {ideas.map((idea) => (
            <Col key={idea.id} xs={24} sm={12} md={8} lg={6}>
              <Popconfirm
                title="确定删除这个选题吗？"
                onConfirm={() => handleDelete(idea.id)}
                okText="删除"
                cancelText="取消"
              >
                <IdeaCard idea={idea} onClick={() => handleEdit(idea)} />
              </Popconfirm>
            </Col>
          ))}
        </Row>
      ) : (
        <Empty description="还没有选题，点击右上角新建吧" />
      )}

      {/* Create/Edit Drawer */}
      <IdeaForm
        open={drawerOpen}
        idea={editingIdea}
        onClose={() => setDrawerOpen(false)}
        onSubmit={handleSubmit}
        loading={createIdea.isPending || updateIdea.isPending}
      />

      {/* AI Brainstorm Modal */}
      <AIBrainstormModal
        open={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
      />
    </div>
  )
}
