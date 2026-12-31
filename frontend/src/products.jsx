
import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router'
import axios from 'axios'
import { API_BASE_URL } from './config'
import {
  Table,
  Button,
  Input,
  InputNumber,
  Modal,
  Form,
  Select,
  Popconfirm,
  Space,
  message,
  Typography,
  Tag
} from 'antd'
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  SearchOutlined
} from '@ant-design/icons'

const { Title } = Typography
const API_URL = `${API_BASE_URL}/products/`
function Products() {
  const outletContext = useOutletContext()
  const user = outletContext?.user

  const isAdmin =
    user?.email?.toLowerCase() === 'arun@gmail.com' &&
    user?.role === 'admin'

  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')
  const [form] = Form.useForm()

  const token = localStorage.getItem('access_token')

  const headers = {
    Authorization: `Bearer ${token}`
  }

  const fetchProducts = async () => {
    try {
      setLoading(true)

      const response = await axios.get(API_URL, { headers })

      setProducts(response.data)
    } catch (error) {
      message.error(
        error.response?.data?.detail || 'Failed to fetch products'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  const categories = [
    ...new Set(products.map(product => product.category))
  ]

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(search.toLowerCase())

    const matchesCategory =
      !categoryFilter || product.category === categoryFilter

    return matchesSearch && matchesCategory
  })

  const openAddModal = () => {
    setEditingProduct(null)
    form.resetFields()
    setModalOpen(true)
  }

  const openEditModal = (product) => {
    setEditingProduct(product)

    form.setFieldsValue({
      name: product.name,
      description: product.description,
      price: product.price,
      category: product.category
    })

    setModalOpen(true)
  }

  const handleSubmit = async () => {
    try {
      const values = await form.validateFields()

      if (editingProduct) {
        await axios.put(
          `${API_URL}${editingProduct.id}`,
          values,
          { headers }
        )

        message.success('Product updated successfully')
      } else {
        await axios.post(
          API_URL,
          values,
          { headers }
        )

        message.success('Product added successfully')
      }

      setModalOpen(false)
      form.resetFields()
      setEditingProduct(null)

      fetchProducts()
    } catch (error) {
      if (error.response) {
        message.error(
          error.response.data.detail || 'Operation failed'
        )
      }
    }
  }

  const handleDelete = async (productId) => {
    try {
      await axios.delete(
        `${API_URL}${productId}`,
        { headers }
      )

      message.success('Product deleted successfully')

      fetchProducts()
    } catch (error) {
      message.error(
        error.response?.data?.detail || 'Failed to delete product'
      )
    }
  }

  const columns = [
    {
      title: 'ID',
      dataIndex: 'id',
      key: 'id',
      width: 70
    },
    {
      title: 'Product Name',
      dataIndex: 'name',
      key: 'name'
    },
    {
      title: 'Description',
      dataIndex: 'description',
      key: 'description',
      render: (description) => description || '-'
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `₹${Number(price).toLocaleString('en-IN')}`
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
      render: (category) => <Tag color="blue">{category}</Tag>
    },
    ...(isAdmin
      ? [
          {
            title: 'Actions',
            key: 'actions',
            width: 160,
            render: (_, record) => (
              <Space>
                <Button
                  type="primary"
                  icon={<EditOutlined />}
                  onClick={() => openEditModal(record)}
                >
                  Edit
                </Button>

                <Popconfirm
                  title="Delete this product?"
                  description="This action cannot be undone."
                  onConfirm={() => handleDelete(record.id)}
                  okText="Yes"
                  cancelText="No"
                >
                  <Button
                    danger
                    icon={<DeleteOutlined />}
                  >
                    Delete
                  </Button>
                </Popconfirm>
              </Space>
            )
          }
        ]
      : [])
  ]

  return (
    <div className="p-6">

      <div className="flex justify-between items-center mb-6">
        <Title level={2}>Products</Title>

        {isAdmin && (
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={openAddModal}
          >
            Add Product
          </Button>
        )}
      </div>

      <div className="flex flex-wrap gap-3 mb-5">

        <Input
          placeholder="Search products..."
          prefix={<SearchOutlined />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ width: 250 }}
          allowClear
        />

        <Select
          placeholder="Filter by category"
          value={categoryFilter || undefined}
          onChange={(value) => setCategoryFilter(value || '')}
          allowClear
          style={{ width: 220 }}
          options={categories.map(category => ({
            label: category,
            value: category
            
          }))}
        />

      </div>

      <Table
        columns={columns}
        dataSource={filteredProducts}
        rowKey="id"
        loading={loading}
        pagination={{
          pageSize: 5,
          showSizeChanger: true,
          pageSizeOptions: [5, 10, 20]
        }}
        scroll={{ x: 800 }}
      />

      <Modal
        title={editingProduct ? 'Edit Product' : 'Add Product'}
        open={modalOpen}
        onOk={handleSubmit}
        onCancel={() => {
          setModalOpen(false)
          form.resetFields()
          setEditingProduct(null)
        }}
        okText={editingProduct ? 'Update' : 'Add'}
        destroyOnHidden
      >

        <Form
          form={form}
          layout="vertical"
        >

          <Form.Item
            label="Product Name"
            name="name"
            rules={[
              { required: true, message: 'Please enter product name' },
              { min: 2, message: 'Minimum 2 characters required' },
              { max: 100, message: 'Maximum 100 characters allowed' }
            ]}
          >
            <Input placeholder="Enter product name" />
          </Form.Item>

          <Form.Item
            label="Description"
            name="description"
          >
            <Input.TextArea
              rows={3}
              placeholder="Enter product description"
            />
          </Form.Item>

          <Form.Item
            label="Price"
            name="price"
            rules={[
              { required: true, message: 'Please enter price' },
              {
                validator: (_, value) =>
                  value > 0
                    ? Promise.resolve()
                    : Promise.reject(new Error('Price must be greater than zero'))
              }
            ]}
          >
            <InputNumber
              min={0.01}
              precision={2}
              prefix="₹"
              style={{ width: '100%' }}
              placeholder="Enter price"
            />
          </Form.Item>

          <Form.Item
            label="Category"
            name="category"
            rules={[
              { required: true, message: 'Please enter category' }
            ]}
          >
            <Input placeholder="Enter category" />
          </Form.Item>

        </Form>

      </Modal>

    </div>
  )
}

export default Products
