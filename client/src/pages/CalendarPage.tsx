import { useState } from 'react'
import {
  Typography, Button, Calendar, Badge, Drawer, Form, Input,
  Select, DatePicker, TimePicker, Space, Empty, Spin, Popconfirm,
} from 'antd'
import { PlusOutlined, DeleteOutlined } from '@ant-design/icons'
import dayjs, { Dayjs } from 'dayjs'
import { useSchedule, useCreateScheduleItem, useUpdateScheduleItem, useDeleteScheduleItem } from '../hooks/useSchedule'
import { useVideos } from '../hooks/useVideos'
import { useScripts } from '../hooks/useScripts'
import type { ScheduleItem } from '../api/schedule'

const { Title } = Typography

export default function CalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(dayjs().format('YYYY-MM'))
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<ScheduleItem | null>(null)
  const [form] = Form.useForm()

  const { data: scheduleItems, isLoading } = useSchedule(currentMonth)
  const { data: videos } = useVideos()
  const { data: scripts } = useScripts()
  const createItem = useCreateScheduleItem()
  const updateItem = useUpdateScheduleItem()
  const deleteItem = useDeleteScheduleItem()

  // Group schedule items by date
  const scheduleByDate: Record<string, ScheduleItem[]> = {}
  scheduleItems?.forEach((item) => {
    if (!scheduleByDate[item.scheduled_date]) {
      scheduleByDate[item.scheduled_date] = []
    }
    scheduleByDate[item.scheduled_date].push(item)
  })

  const handlePanelChange = (date: Dayjs) => {
    setCurrentMonth(date.format('YYYY-MM'))
  }

  const handleSelect = (date: Dayjs) => {
    setSelectedDate(date.format('YYYY-MM-DD'))
    setEditingItem(null)
    form.resetFields()
    form.setFieldValue('scheduled_date', date)
    setDrawerOpen(true)
  }

  const handleEditItem = (item: ScheduleItem) => {
    setEditingItem(item)
    setSelectedDate(item.scheduled_date)
    form.setFieldsValue({
      title: item.title,
      scheduled_date: dayjs(item.scheduled_date),
      scheduled_time: item.scheduled_time ? dayjs(item.scheduled_time, 'HH:mm') : null,
      video_id: item.video_id,
      script_id: item.script_id,
      notes: item.notes,
    })
    setDrawerOpen(true)
  }

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()
      const data = {
        ...values,
        scheduled_date: values.scheduled_date.format('YYYY-MM-DD'),
        scheduled_time: values.scheduled_time?.format('HH:mm') || null,
      }

      if (editingItem) {
        updateItem.mutate({ id: editingItem.id, ...data }, {
          onSuccess: () => setDrawerOpen(false),
        })
      } else {
        createItem.mutate(data, {
          onSuccess: () => setDrawerOpen(false),
        })
      }
    } catch { /* validation */ }
  }

  const dateCellRender = (date: Dayjs) => {
    const dateStr = date.format('YYYY-MM-DD')
    const items = scheduleByDate[dateStr] || []

    if (items.length === 0) return null

    return (
      <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
        {items.map((item) => (
          <li key={item.id} style={{ marginBottom: 2 }}>
            <Badge
              status={item.status === 'published' ? 'success' : item.status === 'cancelled' ? 'error' : 'processing'}
              text={
                <span
                  style={{ fontSize: 11, cursor: 'pointer' }}
                  onClick={(e) => {
                    e.stopPropagation()
                    handleEditItem(item)
                  }}
                >
                  {item.scheduled_time ? item.scheduled_time.substring(0, 5) + ' ' : ''}
                  {item.title.length > 10 ? item.title.substring(0, 10) + '...' : item.title}
                </span>
              }
            />
          </li>
        ))}
      </ul>
    )
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <Title level={4} style={{ margin: 0 }}>📅 发布日历</Title>
        <Button type="primary" icon={<PlusOutlined />} onClick={() => {
          setEditingItem(null)
          setSelectedDate(dayjs().format('YYYY-MM-DD'))
          form.resetFields()
          form.setFieldValue('scheduled_date', dayjs())
          setDrawerOpen(true)
        }}>
          新建排期
        </Button>
      </div>

      {isLoading ? (
        <div style={{ textAlign: 'center', padding: 100 }}><Spin size="large" /></div>
      ) : (
        <Calendar
          cellRender={dateCellRender}
          onSelect={handleSelect}
          onPanelChange={handlePanelChange}
        />
      )}

      {/* Create/Edit Drawer */}
      <Drawer
        title={editingItem ? '编辑排期' : '新建排期'}
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        width={440}
        extra={
          <Space>
            {editingItem && (
              <Popconfirm title="删除这个排期？" onConfirm={() => {
                deleteItem.mutate(editingItem.id)
                setDrawerOpen(false)
              }}>
                <Button danger icon={<DeleteOutlined />}>删除</Button>
              </Popconfirm>
            )}
            <Button onClick={() => setDrawerOpen(false)}>取消</Button>
            <Button type="primary" loading={createItem.isPending || updateItem.isPending} onClick={handleSubmit}>
              保存
            </Button>
          </Space>
        }
      >
        <Form form={form} layout="vertical">
          <Form.Item name="title" label="标题" rules={[{ required: true }]}>
            <Input placeholder="排期标题" />
          </Form.Item>

          <Form.Item name="scheduled_date" label="日期" rules={[{ required: true }]}>
            <DatePicker style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="scheduled_time" label="时间">
            <TimePicker format="HH:mm" style={{ width: '100%' }} />
          </Form.Item>

          <Form.Item name="video_id" label="关联视频">
            <Select
              allowClear
              placeholder="选择视频"
              options={videos?.map((v) => ({ value: v.id, label: v.title })) || []}
            />
          </Form.Item>

          <Form.Item name="script_id" label="关联脚本">
            <Select
              allowClear
              placeholder="选择脚本"
              options={scripts?.map((s) => ({ value: s.id, label: s.title })) || []}
            />
          </Form.Item>

          <Form.Item name="notes" label="备注">
            <Input.TextArea rows={3} placeholder="备注信息..." />
          </Form.Item>
        </Form>
      </Drawer>
    </div>
  )
}
