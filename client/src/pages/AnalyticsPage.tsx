import { useState } from 'react'
import { Typography, Row, Col, Card, Table, Select, Space, Spin } from 'antd'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useVideos } from '../hooks/useVideos'
import { useDashboardTrends } from '../hooks/useDashboard'
import { VIDEO_STATUS_MAP } from '../utils/constants'
import type { Video } from '../api/videos'
import dayjs from 'dayjs'

const { Title } = Typography

export default function AnalyticsPage() {
  const [trendDays, setTrendDays] = useState(30)
  const { data: videos, isLoading } = useVideos()
  const { data: trends, isLoading: trendsLoading } = useDashboardTrends(trendDays)

  const formatNumber = (n: number) => {
    if (n >= 10000) return (n / 10000).toFixed(1) + 'w'
    if (n >= 1000) return (n / 1000).toFixed(1) + 'k'
    return n.toString()
  }

  // Status distribution for bar chart
  const statusDistribution = Object.entries(
    (videos || []).reduce<Record<string, number>>((acc, v) => {
      acc[v.status] = (acc[v.status] || 0) + 1
      return acc
    }, {}),
  ).map(([status, count]) => ({
    status: VIDEO_STATUS_MAP[status]?.label || status,
    count,
  }))

  // Top videos by views
  const topVideos = [...(videos || [])]
    .sort((a, b) => b.views - a.views)
    .slice(0, 10)

  const videoColumns = [
    { title: '排名', key: 'rank', width: 60, render: (_: unknown, __: unknown, i: number) => i + 1 },
    { title: '视频标题', dataIndex: 'title', key: 'title', ellipsis: true },
    { title: '播放量', dataIndex: 'views', key: 'views', width: 90, render: (v: number) => formatNumber(v) },
    { title: '点赞', dataIndex: 'likes', key: 'likes', width: 80, render: (v: number) => formatNumber(v) },
    { title: '评论', dataIndex: 'comments', key: 'comments', width: 80, render: (v: number) => formatNumber(v) },
    {
      title: '互动率', key: 'engagement', width: 80,
      render: (_: unknown, r: Video) =>
        r.views > 0 ? ((r.likes + r.comments + r.shares) / r.views * 100).toFixed(1) + '%' : '0%',
    },
  ]

  return (
    <div>
      <Title level={4} style={{ marginBottom: 24 }}>📈 数据分析</Title>

      <Row gutter={[16, 16]}>
        {/* Trends Chart */}
        <Col span={24}>
          <Card
            title="📊 趋势变化"
            loading={trendsLoading}
            extra={
              <Select value={trendDays} onChange={setTrendDays} size="small" style={{ width: 100 }}>
                <Select.Option value={7}>近7天</Select.Option>
                <Select.Option value={30}>近30天</Select.Option>
                <Select.Option value={90}>近90天</Select.Option>
              </Select>
            }
          >
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={trends || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="views" name="播放量" fill="#fe2c55" radius={[4, 4, 0, 0]} />
                <Bar dataKey="likes" name="点赞" fill="#1677ff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Col>

        {/* Status Distribution */}
        <Col xs={24} md={12}>
          <Card title="📋 视频状态分布">
            {statusDistribution.length > 0 ? (
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={statusDistribution} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis type="category" dataKey="status" width={80} />
                  <Tooltip />
                  <Bar dataKey="count" name="数量" fill="#fe2c55" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ textAlign: 'center', padding: 60, color: '#999' }}>暂无数据</div>
            )}
          </Card>
        </Col>

        {/* Top Videos Summary */}
        <Col xs={24} md={12}>
          <Card title="🏆 视频表现排名">
            <Table
              dataSource={topVideos}
              columns={videoColumns}
              rowKey="id"
              loading={isLoading}
              pagination={false}
              size="small"
              locale={{ emptyText: '暂无视频数据' }}
            />
          </Card>
        </Col>
      </Row>
    </div>
  )
}
