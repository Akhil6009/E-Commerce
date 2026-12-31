
import { useState, useEffect } from 'react'
import { useOutletContext } from 'react-router'
import { API_BASE_URL } from './config'
import {
  Table,
  Tag,
  Input,
  InputNumber,
  Button,
  Space,
  Typography,
  message,
  Modal,
  Form,
  Popconfirm,
  Empty,
  Select
} from 'antd'
import axios from 'axios'

import {
  SearchOutlined,
  ReloadOutlined,
  EditOutlined,
  DeleteOutlined
} from '@ant-design/icons'

const { Title } = Typography

function Users() {
  const outletContext = useOutletContext() || {}
  const { user } = outletContext
  const isAdmin = user?.role === 'admin'

  const [users, setUsers] = useState([])
  const [search, setSearch] = useState('')
  const [age, setAge] = useState('')
  const [phone, setPhone] = useState('')
  const [domain, setDomain] = useState('')
  const [role, setRole] = useState('')

  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(5)
  const [totalUsers, setTotalUsers] = useState(0)
  const [loading, setLoading] = useState(false)

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedUser, setSelectedUser] = useState(null)

  const [form] = Form.useForm()

  const fetchUsers = async () => {
    const token = localStorage.getItem('access_token')

    setLoading(true)

    try {
      const response = await axios.get(
  `${API_BASE_URL}/users/`,
  {
    params: {
      search: search,
      age: age || undefined,
      phone: phone,
      domain: domain,
      role: role || undefined,
      page: page,
      limit: limit
    },
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
)

setUsers(response.data.users)
setTotalUsers(response.data.total_users)

    } catch (error) {
      message.error(
        error.response?.data?.detail || 'Failed to fetch users'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [search, age, phone, domain, role, page, limit])

  const handleEdit = (record) => {
    if (!isAdmin) return

    setSelectedUser(record)

    form.setFieldsValue({
      username: record.username,
      email: record.email,
      age: record.age,
      phone: record.phone,
      domain: record.domain,
      role: record.role
    })

    setIsModalOpen(true)
  }

  const handleUpdate = async (values) => {
    if (!isAdmin || !selectedUser) return

    const token = localStorage.getItem('access_token')

    try {
      const response = await axios.put(
        `${API_BASE_URL}/users/${selectedUser.id}`,
        null,
        {
          params: {
            username: values.username,
            email: values.email,
            age: values.age,
            phone: values.phone,
            domain: values.domain,
            role: values.role
          },
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const updatedUser = response.data.user

      setUsers((previousUsers) =>
        previousUsers.map((user) =>
          user.id === updatedUser.id
            ? { ...user, ...updatedUser }
            : user
        )
      )

      message.success('User updated successfully')

      setIsModalOpen(false)
      setSelectedUser(null)
      form.resetFields()

    } catch (error) {
      message.error(
        error.response?.data?.detail || 'Failed to update user'
      )
    }
  }

  const handleDelete = async (userId) => {
    if (!isAdmin) return

    const token = localStorage.getItem('access_token')

    try {
      await axios.delete(
        `${API_BASE_URL}/users/${userId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      message.success('User deleted successfully')

      if (users.length === 1 && page > 1) {
        setPage(page - 1)
      } else {
        fetchUsers()
      }

    } catch (error) {
      message.error(
        error.response?.data?.detail || 'Failed to delete user'
      )
    }
  }

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      sorter: (a, b) => a.id - b.id
    },
    {
      title: 'Username',
      dataIndex: 'username',
      key: 'username',
      sorter: (a, b) => a.username.localeCompare(b.username)
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
      sorter: (a, b) => a.email.localeCompare(b.email)
    },
    {
      title: 'Age',
      dataIndex: 'age',
      key: 'age'
    },
    {
      title: 'Phone',
      dataIndex: 'phone',
      key: 'phone'
    },
    {
      title: 'Domain',
      dataIndex: 'domain',
      key: 'domain'
    },
    {
      title: 'Role',
      dataIndex: 'role',
      key: 'role',
      render: (role) => (
        <Tag color={role === 'admin' ? 'blue' : 'default'}>
          {role?.toUpperCase()}
        </Tag>
      )
    },
    ...(isAdmin ? [
      {
        title: 'Actions',
        key: 'actions',
        render: (_, record) => (
          <Space>
            <Button
              type="primary"
              icon={<EditOutlined />}
              onClick={() => handleEdit(record)}
            >
              Edit
            </Button>

            <Popconfirm
              title="Delete this user?"
              description="This action cannot be undone."
              onConfirm={() => handleDelete(record.id)}
              okText="Yes"
              cancelText="No"
            >
              <Button danger icon={<DeleteOutlined />}>
                Delete
              </Button>
            </Popconfirm>
          </Space>
        )
      }
    ] : [])
  ]

  return (
    <div className="min-h-screen bg-slate-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">

        <div className="mb-8">
          <Title level={2}>User Management</Title>

          <p className="text-gray-500">
            View and manage all registered users.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-md p-6">

          <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-6">

            <Input
              placeholder="Search username or email"
              prefix={<SearchOutlined />}
              allowClear
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
              className="max-w-md"
              size="large"
            />

            <Input
              placeholder="Filter by age"
              type="number"
              value={age}
              onChange={(e) => {
                setAge(e.target.value)
                setPage(1)
              }}
              allowClear
            />

            <Input
              placeholder="Filter by phone"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value)
                setPage(1)
              }}
              allowClear
            />

            <Input
              placeholder="Filter by domain"
              value={domain}
              onChange={(e) => {
                setDomain(e.target.value)
                setPage(1)
              }}
              allowClear
            />

            <Select
              placeholder="Filter by role"
              value={role || undefined}
              onChange={(value) => {
                setRole(value || '')
                setPage(1)
              }}
              allowClear
              options={[
                { label: 'Admin', value: 'admin' },
                { label: 'User', value: 'user' }
              ]}
              style={{ minWidth: 140 }}
            />

            <Button
              icon={<ReloadOutlined />}
              onClick={fetchUsers}
              size="large"
            >
              Refresh
            </Button>

          </div>

          <Table
            columns={columns}
            dataSource={users}
            rowKey="id"
            loading={loading}
            locale={{
              emptyText: (
                <Empty
                  description={
                    search || age || phone || domain || role
                      ? 'No matching users found'
                      : 'No users available'
                  }
                />
              )
            }}
            pagination={{
              current: page,
              pageSize: limit,
              total: totalUsers,
              showSizeChanger: true,
              pageSizeOptions: ['5', '10', '20'],
              showTotal: (total) => `Total ${total} users`,
              onChange: (newPage, newLimit) => {
                setPage(newPage)
                setLimit(newLimit)
              }
            }}
          />

        </div>

        {isAdmin && (
          <Modal
            title="Edit User"
            open={isModalOpen}
            onCancel={() => {
              setIsModalOpen(false)
              setSelectedUser(null)
              form.resetFields()
            }}
            footer={null}
            destroyOnHidden
          >
            <Form
              form={form}
              layout="vertical"
              onFinish={handleUpdate}
            >

              <Form.Item
                label="Username"
                name="username"
                rules={[
                  {
                    required: true,
                    message: 'Please enter username'
                  }
                ]}
              >
                <Input placeholder="Enter username" />
              </Form.Item>

              <Form.Item
                label="Email"
                name="email"
                rules={[
                  {
                    required: true,
                    message: 'Please enter email'
                  },
                  {
                    type: 'email',
                    message: 'Please enter a valid email'
                  }
                ]}
              >
                <Input placeholder="Enter email" />
              </Form.Item>

              <Form.Item
                label="Age"
                name="age"
                rules={[
                  {
                    required: true,
                    message: 'Please enter age'
                  },
                  {
                    type: 'number',
                    min: 1,
                    max: 99,
                    message: 'Age must be between 1 and 99'
                  }
                ]}
              >
                <InputNumber
                  precision={0}
                  style={{ width: '100%' }}
                  placeholder="Enter age"
                />
              </Form.Item>

              <Form.Item
                label="Phone"
                name="phone"
                rules={[
                  {
                    required: true,
                    message: 'Please enter phone number'
                  }
                ]}
              >
                <Input />
              </Form.Item>

              <Form.Item
                label="Domain"
                name="domain"
                rules={[
                  {
                    required: true,
                    message: 'Please enter domain'
                  }
                ]}
              >
                <Input />
              </Form.Item>

              <Form.Item
                label="Role"
                name="role"
                rules={[
                  {
                    required: true,
                    message: 'Please select a role'
                  }
                ]}
              >
                <Select
                  options={[
                    { label: 'Admin', value: 'admin' },
                    { label: 'User', value: 'user' }
                  ]}
                />
              </Form.Item>

              <div className="flex justify-end gap-3">

                <Button
                  onClick={() => {
                    setIsModalOpen(false)
                    setSelectedUser(null)
                    form.resetFields()
                  }}
                >
                  Cancel
                </Button>

                <Button
                  type="primary"
                  htmlType="submit"
                >
                  Update User
                </Button>

              </div>

            </Form>
          </Modal>
        )}

      </div>
    </div>
  )
}

export default Users
