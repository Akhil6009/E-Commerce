
import { useState, useEffect } from 'react'
import { Layout as AntLayout, Spin } from 'antd'
import { Outlet, useNavigate } from 'react-router'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import Navbar from './navbar'
import Sidebar from './Sidebar'
import { setProfile, clearProfile } from './store/profileSlice'
import { API_BASE_URL } from './config'

const { Content } = AntLayout

function Layout() {
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const user = useSelector(state => state.profile.profile)

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('access_token')

      if (!token) {
        dispatch(clearProfile())
        setLoading(false)
        navigate('/login', { replace: true })
        return
      }

      try {
        const response = await axios.get(`${API_BASE_URL}/pages/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        dispatch(setProfile(response.data))
      } catch (error) {
        localStorage.removeItem('access_token')
        localStorage.removeItem('refresh_token')
        dispatch(clearProfile())
        navigate('/login', { replace: true })
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [navigate, dispatch])

  return (
    <AntLayout className="min-h-screen">
      <Navbar />

      <AntLayout>
        {!loading && user && <Sidebar user={user} />}

        <Content className="bg-slate-100 p-6 min-h-screen">
          {loading ? (
            <Spin size="large" />
          ) : user ? (
            <Outlet context={{ user }} />
          ) : null}
        </Content>
      </AntLayout>
    </AntLayout>
  )
}

export default Layout
