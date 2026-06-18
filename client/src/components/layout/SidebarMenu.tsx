import { useNavigate, useLocation } from 'react-router-dom'
import { Menu } from 'antd'
import {
  DashboardOutlined,
  BulbOutlined,
  FileTextOutlined,
  VideoCameraOutlined,
  CalendarOutlined,
  BarChartOutlined,
} from '@ant-design/icons'

const menuItems = [
  { key: '/dashboard', icon: <DashboardOutlined />, label: '数据看板' },
  { key: '/content/ideas', icon: <BulbOutlined />, label: '选题管理' },
  { key: '/content/scripts', icon: <FileTextOutlined />, label: '脚本管理' },
  { key: '/content/videos', icon: <VideoCameraOutlined />, label: '视频管理' },
  { key: '/calendar', icon: <CalendarOutlined />, label: '发布日历' },
  { key: '/analytics', icon: <BarChartOutlined />, label: '数据分析' },
]

export default function SidebarMenu() {
  const navigate = useNavigate()
  const location = useLocation()

  // Determine selected key from current path
  const selectedKey = menuItems.find((item) =>
    location.pathname.startsWith(item.key),
  )?.key || '/dashboard'

  return (
    <Menu
      mode="inline"
      selectedKeys={[selectedKey]}
      onClick={({ key }) => navigate(key)}
      items={menuItems}
      style={{ borderRight: 0, marginTop: 8 }}
    />
  )
}
