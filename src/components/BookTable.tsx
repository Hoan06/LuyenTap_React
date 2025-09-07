import { useState } from "react";
import { Space, Table, Tag, Button, Modal, Form, Input, Select } from "antd";
import type { TableProps } from "antd";
import type { BookType } from "./MainManager";

type ColumnsType<T extends object> = TableProps<T>["columns"];

export default function BookTable({
  data,
  setData,
}: {
  data: BookType[];
  setData: React.Dispatch<React.SetStateAction<BookType[]>>;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState<BookType | null>(null);

  const [form] = Form.useForm();

  const handleEdit = (record: BookType) => {
    setEditingBook(record);
    form.setFieldsValue(record);
    setIsModalOpen(true);
  };

  const handleDelete = (record: BookType) => {
    if (
      window.confirm(`Bạn có chắc muốn xóa cuốn sách "${record.title}" không?`)
    ) {
      setData((prev) => prev.filter((item) => item.id !== record.id));
    }
  };

  const handleCancel = () => {
    setIsModalOpen(false);
    setEditingBook(null);
    form.resetFields();
  };

  const handleSave = () => {
    form.validateFields().then((values) => {
      setData((prev) =>
        prev.map((item) =>
          item.id === editingBook?.id
            ? {
                ...editingBook,
                ...values,
                publishedYear: Number(values.publishedYear),
                quantity: Number(values.quantity),
                available: Number(values.quantity), // available = quantity
              }
            : item
        )
      );
      handleCancel();
    });
  };

  const columns: ColumnsType<BookType> = [
    { title: "ID", dataIndex: "id", key: "id" },
    { title: "Tên sách", dataIndex: "title", key: "title" },
    { title: "Tác giả", dataIndex: "author", key: "author" },
    { title: "Thể loại", dataIndex: "genre", key: "genre" },
    { title: "Năm xuất bản", dataIndex: "publishedYear", key: "publishedYear" },
    { title: "Số lượng", dataIndex: "quantity", key: "quantity" },
    { title: "ISBN", dataIndex: "isbn", key: "isbn" },
    {
      title: "Trạng thái",
      dataIndex: "status",
      key: "status",
      render: (status: string) => {
        let color = "default";
        if (status === "available") color = "green";
        else if (status === "out_of_stock") color = "volcano";
        else if (status === "discontinued") color = "red";
        return <Tag color={color}>{status}</Tag>;
      },
    },
    {
      title: "Hành động",
      key: "action",
      render: (_, record) => (
        <Space size="middle">
          <Button type="link" onClick={() => handleEdit(record)}>
            Sửa
          </Button>
          <Button type="link" danger onClick={() => handleDelete(record)}>
            Xóa
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className="table">
      <Table<BookType>
        className="custom-table"
        columns={columns}
        dataSource={data}
        rowKey="id"
        pagination={false}
      />

      {/* Modal sửa */}
      <Modal
        title="Chỉnh sửa sách"
        open={isModalOpen}
        onOk={handleSave}
        onCancel={handleCancel}
        okText="Lưu"
        cancelText="Hủy"
      >
        <Form layout="vertical" form={form}>
          <Form.Item label="Tên sách" name="title" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Tác giả" name="author" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item label="Thể loại" name="genre" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item
            label="Năm xuất bản"
            name="publishedYear"
            rules={[{ required: true }]}
          >
            <Input type="number" />
          </Form.Item>
          <Form.Item
            label="Số lượng"
            name="quantity"
            rules={[{ required: true }]}
          >
            <Input type="number" />
          </Form.Item>
          <Form.Item label="ISBN" name="isbn" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item
            label="Trạng thái"
            name="status"
            rules={[{ required: true }]}
          >
            <Select>
              <Select.Option value="available">Có sẵn</Select.Option>
              <Select.Option value="out_of_stock">Hết hàng</Select.Option>
              <Select.Option value="discontinued">Không có sẵn</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
}
