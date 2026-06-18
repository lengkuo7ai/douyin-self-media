import { Card, Table, Tag } from 'antd'
import { VIDEO_STATUS_MAP } from '../../utils/constants'
import { useVideos } from '../../hooks/useVideos'
import type { Video } from '../../api/videos'
import dayjs from 'dayjs'

export default function RecentVideos() {
  const { data: videos, isLoading } = useVideos()

  const formatNumber = (n: number) => {
    if (n >= 10000) return (n / 10000).toFixed(1) + 'w'
    if (n >= 1000) return (n / 1000).toFixed(1) + 'k'
    return n.toString()
  }

  const columns = [
    {
      title: '视频',
      dataIndex: 'title',
      key: 'title',
      ellipsis: true,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 90,
      render: (s: string) => {
        const info = VIDEO_STATUS_MAP[s]
        return <Tag color={info?.color}>{info?.label || s}</Tag>
      },
    },
    {
      title: '播放',
      dataIndex: 'views',
      key: 'views',
      width: 70,
      render: (v: number) => formatNumber(v),
    },
    {
      title: '点赞',
      dataIndex: 'likes',
      key: 'likes',
      width: 70,
      render: (v: number) => formatNumber(v),
    },
    {
      title: '日期',
      dataIndex: 'created_at',
      key: 'created_at',
      width: 100,
      render: (t: string) => dayjs(t).format('MM-DD'),
    },
  ]

  return (
    <Card title="📋 最近视频">
      <Table
        dataSource={videos?.slice(0, 5) || []}
        columns={columns}
        rowKey="id"
        loading={isLoading}
        pagination={false}
        size="small"
        locale={{ emptyText: '暂无视频数据' }}
      />
    </Card>
  )
}
