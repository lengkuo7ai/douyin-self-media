import { Card } from 'antd'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts'

interface Props {
  likes: number
  comments: number
  shares: number
  loading: boolean
}

const COLORS = ['#fe2c55', '#1677ff', '#52c41a']

export default function EngagementChart({ likes, comments, shares, loading }: Props) {
  const data = [
    { name: '点赞', value: likes },
    { name: '评论', value: comments },
    { name: '分享', value: shares },
  ].filter((d) => d.value > 0)

  if (data.length === 0) {
    data.push({ name: '暂无数据', value: 1 })
  }

  return (
    <Card title="🎯 互动分布" loading={loading} style={{ height: '100%' }}>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            paddingAngle={5}
            dataKey="value"
            label={({ name, percent }) =>
              percent > 0 ? `${name} ${(percent * 100).toFixed(0)}%` : ''
            }
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </Card>
  )
}
