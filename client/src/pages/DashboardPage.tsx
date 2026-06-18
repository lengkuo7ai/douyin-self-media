import { Row, Col } from 'antd'
import StatsCards from '../components/dashboard/StatsCards'
import TrendChart from '../components/dashboard/TrendChart'
import EngagementChart from '../components/dashboard/EngagementChart'
import RecentVideos from '../components/dashboard/RecentVideos'
import { useDashboardOverview, useDashboardTrends } from '../hooks/useDashboard'
import { useVideos } from '../hooks/useVideos'

export default function DashboardPage() {
  const { data: overview, isLoading: overviewLoading } = useDashboardOverview()
  const { data: trends, isLoading: trendsLoading } = useDashboardTrends(30)
  const { data: videos } = useVideos()

  const totalLikes = videos?.reduce((sum, v) => sum + v.likes, 0) || 0
  const totalComments = videos?.reduce((sum, v) => sum + v.comments, 0) || 0
  const totalShares = videos?.reduce((sum, v) => sum + v.shares, 0) || 0

  return (
    <div>
      <h2 style={{ marginBottom: 24 }}>📊 数据看板</h2>

      {/* Stats Overview */}
      <StatsCards data={overview} loading={overviewLoading} />

      {/* Charts Row */}
      <Row gutter={16} style={{ marginTop: 24 }}>
        <Col xs={24} lg={16}>
          <TrendChart data={trends} loading={trendsLoading} />
        </Col>
        <Col xs={24} lg={8}>
          <EngagementChart
            likes={totalLikes}
            comments={totalComments}
            shares={totalShares}
            loading={overviewLoading}
          />
        </Col>
      </Row>

      {/* Recent Videos */}
      <Row style={{ marginTop: 24 }}>
        <Col span={24}>
          <RecentVideos />
        </Col>
      </Row>
    </div>
  )
}
