
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router'
import { useState, useEffect } from 'react'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import axios from 'axios'
import Layout from './layout'
import { useDispatch, useSelector } from 'react-redux'
import { setProfile, updateProfile } from './store/profileSlice'
import { API_BASE_URL } from './config'
import ProtectedRoute from './ProtectedRoute'
import Users from './users'
import Products from'./products'

import {
  EyeOutlined,
  EyeInvisibleOutlined,
  IdcardOutlined,
  UserOutlined,
  MailOutlined,
  PhoneOutlined,
  EditOutlined,
  SaveOutlined,
  CloseOutlined
} from '@ant-design/icons'

import {
  Card,
  Avatar,
  Tag,
  Spin,
  Input,
  Button,
  message
} from 'antd'


function Home() {
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="bg-white rounded-2xl shadow-xl p-10 text-center w-full max-w-md">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Welcome!
        </h1>

        <p className="text-gray-500 mb-8">
          Get started by logging in.
        </p>

        <Link
          to="/login"
          className="block w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
        >
          Login
        </Link>
      </div>
    </div>
  )
}



function Signup() {
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const formik = useFormik({
    initialValues: {
      username: '',
      email: '',
      password: '',
      age: '',
      phone: '',
      domain: ''
    },

    validationSchema: Yup.object({
      username: Yup.string()
        .required('Username is required'),

      email: Yup.string()
        .email('Invalid email')
        .required('Email is required'),

      password: Yup.string()
        .required('Password is required'),

      age: Yup.number()
        .transform((value, originalValue) =>
          originalValue === '' ? undefined : value
        )
        .typeError('Age must be a number')
        .integer('Age must be a whole number')
        .min(1, 'Age must be at least 1')
        .max(120, 'Age cannot exceed 120')
        .notRequired(),

      phone: Yup.string()
        .matches(
          /^[0-9]{10}$/,
          'Phone number must contain 10 digits'
        )
        .required('Phone number is required'),

      domain: Yup.string()
        .required('Domain is required')
    }),

    onSubmit: async (values, { resetForm }) => {
      setErrorMessage('')
      setSuccessMessage('')

      try {
        const payload = {
          ...values,
          age: values.age === '' ? null : Number(values.age)
        }

        await axios.post(
          `${API_BASE_URL}/auth/signup`,
          payload
        )

        setSuccessMessage('Account created successfully!')
        resetForm()
      } catch (error) {
        setErrorMessage(
          error.response?.data?.detail || 'Signup failed'
        )
      }
    }
  })

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-100 via-slate-100 to-purple-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-md p-8 sm:p-10 rounded-3xl shadow-2xl">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Create Account
          </h1>

          <p className="text-gray-500 mt-2">
            Join us and get started today
          </p>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Username
            </label>

            <input
              type="text"
              placeholder="Enter your username"
              {...formik.getFieldProps('username')}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            {formik.touched.username && formik.errors.username && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.username}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              {...formik.getFieldProps('email')}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.email}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Create a password"
                {...formik.getFieldProps('password')}
                className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <EyeInvisibleOutlined /> : <EyeOutlined />}
              </button>
            </div>

            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.password}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Age (Optional)
            </label>

            <input
              type="number"
              placeholder="Enter your age"
              {...formik.getFieldProps('age')}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-4 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            {formik.touched.age && formik.errors.age && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.age}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Phone Number
            </label>

            <input
              type="tel"
              placeholder="Enter your phone number"
              {...formik.getFieldProps('phone')}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            {formik.touched.phone && formik.errors.phone && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.phone}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Domain
            </label>

            <input
              type="text"
              placeholder="Enter your domain"
              {...formik.getFieldProps('domain')}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            {formik.touched.domain && formik.errors.domain && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.domain}
              </p>
            )}
          </div>

          {errorMessage && (
            <p className="text-red-500 text-sm">
              {errorMessage}
            </p>
          )}

          {successMessage && (
            <p className="text-green-600 text-sm">
              {successMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50"
          >
            {formik.isSubmitting ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <p className="text-center text-gray-500 mt-7 text-sm">
          Already have an account?{' '}
          <Link to="/login" className="text-indigo-600 font-bold">
            Login
          </Link>
        </p>

      </div>
    </div>
  )
}



function Login() {
  const navigate = useNavigate()
  const [errorMessage, setErrorMessage] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const formik = useFormik({
    initialValues: {
      email: '',
      password: ''
    },

    validationSchema: Yup.object({
      email: Yup.string()
        .email('Enter a valid email address')
        .required('Email is required'),

      password: Yup.string()
        .required('Password is required')
    }),

    onSubmit: async (values) => {
      setErrorMessage('')

      try {
        const response = await axios.post(
          `${API_BASE_URL}/auth/login`,
          {
    ...values

  }

        )

        localStorage.setItem(
          'access_token',
          response.data.access_token
        )

        localStorage.setItem(
          'refresh_token',
          response.data.refresh_token
        )

        navigate('/dashboard')
      } catch (error) {
        setErrorMessage(
          error.response?.data?.detail || 'Login failed'
        )
      }
    }
  })

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-100 via-slate-100 to-purple-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-md p-8 sm:p-10 rounded-3xl shadow-2xl">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Welcome Back
          </h1>

          <p className="text-gray-500 mt-2">
            Login to continue to your account
          </p>
        </div>

        <form onSubmit={formik.handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              {...formik.getFieldProps('email')}
              className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
            />

            {formik.touched.email && formik.errors.email && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.email}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                {...formik.getFieldProps('password')}
                className="w-full border border-gray-200 bg-gray-50 rounded-xl px-4 py-3 pr-12 outline-none focus:ring-2 focus:ring-indigo-500"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
              >
                {showPassword ? <EyeInvisibleOutlined /> : <EyeOutlined />}
              </button>
            </div>

            {formik.touched.password && formik.errors.password && (
              <p className="text-red-500 text-sm mt-1">
                {formik.errors.password}
              </p>
            )}
          </div>

          {errorMessage && (
            <p className="text-red-500 text-sm">{errorMessage}</p>
          )}

          <button
            type="submit"
            disabled={formik.isSubmitting}
            className="w-full bg-indigo-600 text-white py-3.5 rounded-xl font-semibold hover:bg-indigo-700 disabled:opacity-50"
          >
            {formik.isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <p className="text-center text-gray-500 mt-7 text-sm">
          Don't have an account?{' '}
          <Link to="/signup" className="text-indigo-600 font-bold">
            Signup
          </Link>
        </p>

      </div>
    </div>
  )
}


function Dashboard() {
  const [profile, setProfile] = useState(null)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    async function fetchProfile() {
      try {
        const token = localStorage.getItem('access_token')

        const response = await axios.get(
          `${API_BASE_URL}/pages/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        setProfile(response.data)
      } catch (error) {
        setErrorMessage(
          error.response?.data?.detail || 'Unable to fetch profile'
        )
      }
    }

    fetchProfile()
  }, [])

  return (
    <div className="min-h-screen bg-slate-100">
      <div className="max-w-5xl mx-auto p-8">
        <h1 className="text-3xl font-bold">
          My Dashboard 
        </h1>

        <p className="mt-2 text-gray-600">
          Welcome to your Dashboard.
        </p>
      </div>
    </div>
  )
}





function Profile() {
  const location = useLocation()

  const dispatch = useDispatch()

  const profile = useSelector(state => state.profile.profile)

  const [editData, setEditData] = useState({
    username: '',
    email: '',
    age: '',
    phone: '',
    domain: ''
  })

  const [editMode, setEditMode] = useState(false)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true)
        setErrorMessage('')

        const token = localStorage.getItem('access_token')

        const response = await axios.get(
          `${API_BASE_URL}/pages/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        dispatch(setProfile(response.data))

        setEditData({
          username: response.data.username || '',
          email: response.data.email || '',
          age: response.data.age ?? '',
          phone: response.data.phone || '',
          domain: response.data.domain || ''
        })
      } catch (error) {
        setErrorMessage(
          error.response?.data?.detail || 'Failed to load profile'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchProfile()
  }, [location.key, dispatch])

  const handleEdit = () => {
    setEditData({
      username: profile.username || '',
      email: profile.email || '',
      age: profile.age ?? '',
      phone: profile.phone || '',
      domain: profile.domain || ''
    })

    setEditMode(true)
  }

  const handleChange = (field, value) => {
    setEditData(prev => ({
      ...prev,
      [field]: value
    }))
  }

  const handleCancel = () => {
    setEditData({
      username: profile.username || '',
      email: profile.email || '',
      age: profile.age ?? '',
      phone: profile.phone || '',
      domain: profile.domain || ''
    })

    setEditMode(false)
  }

  const handleSave = async () => {
    let payload

    try {
      payload = {
        username: editData.username.trim(),
        email: editData.email.trim(),
        phone: editData.phone.trim() === ''
          ? null
          : editData.phone.trim(),
        age: editData.age === '' || editData.age === null
          ? null
          : Number(editData.age),
        domain: editData.domain.trim() === ''
          ? null
          : editData.domain.trim()
      }

      setSaving(true)

      const token = localStorage.getItem('access_token')

      const response = await axios.put(
        `${API_BASE_URL}/pages/profile`,
        payload,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        }
      )

      dispatch(updateProfile(response.data))

      setEditData({
        username: response.data.username || '',
        email: response.data.email || '',
        age: response.data.age ?? '',
        phone: response.data.phone || '',
        domain: response.data.domain || ''
      })

      setEditMode(false)
      message.success('Profile updated successfully')
    } catch (error) {
      const detail = error.response?.data?.detail

      const errorText = Array.isArray(detail)
        ? detail.map(item => `${item.loc.join('.')}: ${item.msg}`).join(', ')
        : detail || 'Failed to update profile'

      message.error(errorText)
    } finally {
      setSaving(false)
    }
  }

  const renderField = (label, field, type = 'text') => (
    <div className="mb-4">
      <label className="block mb-2 font-medium text-gray-600">
        {label}
      </label>

      {editMode ? (
        <Input
          type={type}
          value={editData[field]}
          onChange={e => handleChange(field, e.target.value)}
          size="large"
          placeholder={`Enter ${label.toLowerCase()}`}
        />
      ) : (
        <div className="p-3 bg-gray-50 rounded-lg border border-gray-200">
          {profile?.[field] ?? 'Not provided'}
        </div>
      )}
    </div>
  )

  if (loading) {
    return (
      <div className="flex justify-center items-center p-10">
        <Spin size="large" />
      </div>
    )
  }

  if (!profile) {
    return (
      <div className="p-6 text-red-500">
        {errorMessage || 'Unable to load profile'}
      </div>
    )
  }

  return (
    <div className="p-6">
      <Card className="max-w-3xl mx-auto shadow-md rounded-xl">

        <div className="flex flex-col items-center mb-6">
          <Avatar
            size={90}
            icon={<UserOutlined />}
            className="mb-3"
          />

          <h2 className="text-2xl font-semibold">
            {profile.username}
          </h2>

          <Tag color={profile.role === 'admin' ? 'blue' : 'green'}>
            {profile.role || 'user'}
          </Tag>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {renderField('Username', 'username')}
          {renderField('Email', 'email', 'email')}
          {renderField('Age', 'age', 'number')}
          {renderField('Phone Number', 'phone', 'tel')}
          {renderField('Domain', 'domain')}
        </div>

        <div className="flex justify-end gap-3 mt-6">
          {editMode ? (
            <>
              <Button
                icon={<CloseOutlined />}
                onClick={handleCancel}
                disabled={saving}
              >
                Cancel
              </Button>

              <Button
                type="primary"
                icon={<SaveOutlined />}
                loading={saving}
                onClick={handleSave}
              >
                Save Changes
              </Button>
            </>
          ) : (
            <Button
              type="primary"
              icon={<EditOutlined />}
              onClick={handleEdit}
            >
              Edit Profile
            </Button>
          )}
        </div>

      </Card>
    </div>
  )
}


function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/signup" element={<Signup />} />

      <Route path="/login" element={<Login />} />

      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/profile" element={<Profile />} />

        <Route path="/users" element={<Users />} />
        <Route path = "/products" element = {<Products/>}/>
      </Route>
    </Routes>
  )
}

export default App


