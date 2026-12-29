
import { Layout, Dropdown } from 'antd'
import { UserOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import { clearProfile } from './store/profileSlice'

const { Header } = Layout

function Navbar() {
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const profile = useSelector(state => state.profile.profile)

  const profileMenu = {
    items: [
      {
        key: 'profile',
        label: 'Profile'
      },
      {
        key: 'logout',
        label: 'Logout',
        danger: true
      }
    ],

    onClick: ({ key }) => {
      if (key === 'profile') {
        navigate('/profile')
      }

      if (key === 'logout') {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')

        dispatch(clearProfile())

        navigate('/login')
      }
    }
  }

  return (
    <Header className="bg-white flex items-center justify-between px-6 shadow-sm">
      <h2 className="text-xl font-bold text-white">
        My Dashboard
      </h2>

      <Dropdown menu={profileMenu} trigger={['click']}>
        <button className="flex items-center gap-2 text-white cursor-pointer">
          <UserOutlined />
          <h2 className="text-xl font-bold text-white">
            {profile?.username || 'Profile'}
          </h2>
        </button>
      </Dropdown>
    </Header>
  )
}

export default Navbar
