import { Row, Col, Card, Statistic } from 'antd'
import {
  EyeOutlined,
  TeamOutlined,
  RiseOutlined,
  VideoCameraOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
} from '@ant-design/icons'
import type { DashboardOverview } from '../../api/dashboard'

interface Props {
  data: DashboardOverview | undefined
  loading: boolean
}

export default function StatsCards({ data, loading }: Props) {
  const formatNumber = (n: number) => {
    if (n >= 10000) return (n / 10000).toFixed(1) + '万'
    return n.toLocaleString()
  }

  return (
    <Row gutter={16}>
      <Col xs={12} sm={6}>
        <Card>
          <Statistic
            title="总播放量"
            value={data?.totalViews || 0}
            loading={loading}
            formatter={(v) => formatNumber(Number(v))}
            prefix={<EyeOutlined />}
            suffix={data && data.viewsDelta !== 0 ? (
              <span style={{ fontSize: 14, color: data.viewsDelta > 0 ? '#52c41a' : '#ff4d4f' }}>
                {data.viewsDelta > 0 ? <ArrowUpOutlined /> : <ArrowDownOutlined />}
                {Math.abs(data.viewsDelta)}%
              </span>
            ) : null}
          />
        </Card>
      </Col>
      <Col xs={12} sm={6}>
        <Card>
          <Statistic
            title="粉丝数"
            value={data?.totalFollowers || 0}
            loading={loading}
            formatter={(v) => formatNumber(Number(v))}
            prefix={<TeamOutlined />}
          />
        </Card>
      </Col>
      <Col xs={12} sm={6}>
        <Card>
          <Statistic
            title="互动率"
            value={data?.engagementRate || 0}
            loading={loading}
            precision={1}
            suffix="%"
            prefix={<RiseOutlined />}
          />
        </Card>
      </Col>
      <Col xs={12} sm={6}>
        <Card>
          <Statistic
            title="视频总数"
            value={data?.totalVideos || 0}
            loading={loading}
            prefix={<VideoCameraOutlined />}
          />
        </Card>
      </Col>
    </Row>
  )
}
