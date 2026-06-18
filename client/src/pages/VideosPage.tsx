import { useState } from 'react'
import {
  Typography, Button, Table, Tag, Space, Modal, Form, Input, Select,
  InputNumber, Empty, Spin, Popconfirm, message,
} from 'antd'
import { PlusOutlined, EditOutlined, DeleteOutlined, EyeOutlined } from '@ant-design/icons'
import { useVideos, useCreateVideo, useUpdateVideo, useDeleteVideo } from '../hooks/useVideos'
import { VIDEO_STATUS_MAP } from '../utils/constants'
import type { Video } from '../api/videos'
import dayjs from 'dayjs'

const { Title } = Typography
const { TextArea } = Input

export default function VideosPage() {
  const [modalOpen, setModalOpen] = useState(false)
  const [editingVideo, setEditingVideo] = useState<Video | null>(null)
  const [statusFilter, setStatusFilter] = useState<string | undefined>()
  const [form] = Form.useForm()

  const { data: videos, isLoading } = useVideos({ status: statusFilter })
  const createVideo = useCreateVideo()
  const updateVideo = useUpdateVideo()
  const deleteVideo = useDeleteVideo()

  const handleCreate = () => {
    setEditingVideo(null)
    form.resetFields()
    setModalOpen(true)
  }

  const handleEdit = (video: Video) => {
    setEditingVideo(video)
    form.setFieldsValue(video)
    setModalOpen(true)
  }

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      if (editingVideo) {
        updateVideo.mutate({ id: editingVideo.id, ...values }, {
          onSuccess: () => setModalOpen(false),
        })
      } else {
        createVideo.mutate(values, {
          onSuccess: () => setModalOpen(false),
        })
      }
    } catch { /* validation error */ }
  }

  const formatNumber = (n: number) => {
    if (n >= 10000) return (n / 10000).toFixed(1) + 'w'
    if (n >= 1000) return (n / 1000).toFixed(1) + 'k'
    return n.toString()
  }

  const columns = [
    {
      title: '标题',
      dataIndex: 'title',
      key: 'title',
      render: (text: string, record: Video) => (
        <a onClick={() => handleEdit(record)}>{text}</a>
      ),
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        const info = VIDEO_STATUS_MAP[status]
        return <Tag color={info?.color}>{info?.label || status}</Tag>
      },
    },
    {
      title: '播放量',
      dataIndex: 'views',
      key: 'views',
      width: 90,
      render: (v: number) => formatNumber(v),
    },
    {
      title: '点赞',
      dataIndex: 'likes',
      key: 'likes',
      width: 80,
      render: (v: number) => formatNumber(v),
    },
    {
      title: '评论',
      dataIndex: 'comments',
      key: 'comments',
      width: 80,
      render: (v: number) => formatNumber(v),
    },
    {
      title: '创建时间',
      dataIndex: 'created_at',
      key: 'created_at',
      width: 120,
      render: (t: string) => dayjs(t).format('MM-DD HH:mm'),
    },
    {
      title: '操作',
      key: 'actions',
      width: 130,
      render: (_: unknown, record: Video) => (
        <Space>
          <Button size="small" icon={<EditOutlined />} onClick={() => handleEdit(record)} />
          <Popconfirm title="确定归档？" onConfirm={() => deleteVideo.mutate(record.id)}>
            <Button size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </Space>
      ),
    },
  ]

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={4} style={{ margin: 0 }}>🎥 视频管理</Title>
        <Space>
          <Select
            placeholder="状态筛选"
            value={statusFilter}
            onChange={setStatusFilter}
            allowClear
            style={{ width: 120 }}
            options={Object.entries(VIDEO_STATUS_MAP).map(([k, v]) => ({
              value: k,
              label: v.label,
            }))}
          />
          <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
            新建视频
          </Button>
        </Space>
      </div>

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: 100 }}><Spin size="large" /></div>
      ) : videos && videos.length > 0 ? (
        <Table dataSource={videos} columns={columns} rowKey="id" pagination={{ pageSize: 10 }} />
      ) : (
        <Empty description="还没有视频" />
      )}

      <Modal
        title={editingVideo ? '编辑视频' : '新建视频'}
        open={modalOpen}
        onCancel={() => setModalOpen(false)}
        onOk={handleSubmit}
        confirmLoading={createVideo.isPending || updateVideo.isPending}
        width={560}
      >
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="视频标题" rules={[{ required: true }]}>
            <Input placeholder="输入视频标题" />
          </Form.Item>
          <Form.Item name="description" label="视频描述">
            <TextArea rows={3} placeholder="视频简介..." />
          </Form.Item>
          {editingVideo && (
            <>
              <Form.Item name="status" label="状态">
                <Select options={Object.entries(VIDEO_STATUS_MAP).map(([k, v]) => ({
                  value: k,
                  label: v.label,
                }))} />
              </Form.Item>
              <Space size="large">
                <Form.Item name="views" label="播放量">
                  <InputNumber min={0} />
                </Form.Item>
                <Form.Item name="likes" label="点赞">
                  <InputNumber min={0} />
                </Form.Item>
                <Form.Item name="comments" label="评论">
                  <InputNumber min={0} />
                </Form.Item>
                <Form.Item name="shares" label="分享">
                  <InputNumber min={0} />
                </Form.Item>
              </Space>
              <Form.Item name="duration" label="时长（秒）">
                <InputNumber min={0} max={3600} />
              </Form.Item>
              <Form.Item name="url" label="视频链接">
                <Input placeholder="抖音视频 URL" />
              </Form.Item>
            </>
          )}
        </Form>
      </Modal>
    </div>
  )
}
