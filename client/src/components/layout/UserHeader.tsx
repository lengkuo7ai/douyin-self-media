import { Dropdown, Avatar, Space, Typography } from 'antd'
import { UserOutlined, LogoutOutlined } from '@ant-design/icons'
import { useAuthStore } from '../../stores/authStore'
import { useNavigate } from 'react-router-dom'

const { Text } = Typography

export default function UserHeader() {
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const items = [
    {
      key: 'name',
      label: <Text strong>{user?.name || '用户'}</Text>,
      disabled: true,
    },
    {
      key: 'email',
      label: <Text type="secondary">{user?.email || ''}</Text>,
      disabled: true,
    },
    { type: 'divider' as const },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: '退出登录',
      onClick: handleLogout,
    },
  ]

  return (
    <Dropdown menu={{ items }} placement="bottomRight">
      <Space style={{ cursor: 'pointer' }}>
        <Avatar icon={<UserOutlined />} style={{ backgroundColor: '#fe2c55' }} />
        <Text>{user?.name || '用户'}</Text>
      </Space>
    </Dropdown>
  )
}
