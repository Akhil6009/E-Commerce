
import { Layout, Menu } from 'antd'
import {
  DashboardOutlined,
  ShoppingOutlined,
  TeamOutlined
} from '@ant-design/icons'
import { useNavigate, useLocation } from 'react-router'

const { Sider } = Layout

function Sidebar({ user }) {
  const navigate = useNavigate()
  const location = useLocation()

  const isAdmin =
    user?.email?.toLowerCase() === 'arun@gmail.com' &&
    user?.role?.toLowerCase() === 'admin'

  const menuItems = [
    {
      key: '/dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard'
    },
    ...(isAdmin
      ? [
          {
            key: '/users',
            icon: <TeamOutlined />,
            label: 'Users'
          }
        ]
      : []),
    {
      key: '/products',
      icon: <ShoppingOutlined />,
      label: 'Products'
    }
  ]

  return (
    <Sider width={230} theme="dark">
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[location.pathname]}
        items={menuItems}
        onClick={({ key }) => navigate(key)}
      />
    </Sider>
  )
}

export default Sidebar
