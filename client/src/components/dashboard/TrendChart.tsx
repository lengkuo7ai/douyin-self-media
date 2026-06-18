import { Card } from 'antd'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import type { TrendDataPoint } from '../../api/dashboard'

interface Props {
  data: TrendDataPoint[] | undefined
  loading: boolean
}

export default function TrendChart({ data, loading }: Props) {
  return (
    <Card title="📈 播放趋势" loading={loading} style={{ height: '100%' }}>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data || []}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="date" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Line
            type="monotone"
            dataKey="views"
            name="播放量"
            stroke="#fe2c55"
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4 }}
          />
          <Line
            type="monotone"
            dataKey="likes"
            name="点赞"
            stroke="#1677ff"
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="followers"
            name="涨粉"
            stroke="#52c41a"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}
