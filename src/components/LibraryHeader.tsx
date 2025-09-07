import { useState } from "react";
import {
  Typography,
  Card,
  Col,
  Row,
  Input,
  Button,
  Modal,
  Form,
  Select,
} from "antd";
import {
  FolderOpenOutlined,
  PlusOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import type { BookType } from "./MainManager";

const { Title, Paragraph } = Typography;

export default function LibraryHeader({
  data,
  setData,
  search,
  setSearch,
  genreFilter,
  setGenreFilter,
}: {
  data: BookType[];
  setData: React.Dispatch<React.SetStateAction<BookType[]>>;
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  genreFilter: string | null;
  setGenreFilter: React.Dispatch<React.SetStateAction<string | null>>;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [form] = Form.useForm();

  // thêm sách mới
  const handleAdd = () => {
    form.validateFields().then((values) => {
      const newBook: BookType = {
        id: Date.now(),
        title: values.title,
        author: values.author,
        genre: values.genre,
        publishedYear: Number(values.publishedYear),
        quantity: Number(values.quantity),
        available: Number(values.quantity), // available = quantity
        isbn: values.isbn,
        status: values.status,
      };
      setData((prev) => [...prev, newBook]);
      form.resetFields();
      setModalOpen(false);
    });
  };

  return (
    <>
      {/* Header */}
      <div
        className="header-block"
        style={{ textAlign: "center", marginBottom: 24 }}
      >
        <Title style={{ color: "#705ebd" }} level={2}>
          📚 Quản Lý Thư Viện
        </Title>
        <Paragraph type="secondary">
          Hệ thống quản lý sách hiện đại và thông minh
        </Paragraph>
      </div>

      {/* Cards */}
      <div className="card">
        <Row gutter={16}>
          <Col span={8}>
            <Card
              className="card-item"
              style={{ height: "125px" }}
              variant="borderless"
            >
              <span>{data.length}</span>
              <p className="card-item-in4">Tổng số sách</p>
            </Card>
          </Col>
          <Col span={8}>
            <Card
              className="card-item"
              style={{ height: "125px" }}
              variant="borderless"
            >
              <span>{data.filter((b) => b.status === "available").length}</span>
              <p className="card-item-in4">Có sẵn</p>
            </Card>
          </Col>
          <Col span={8}>
            <Card
              className="card-item"
              style={{ height: "125px" }}
              variant="borderless"
            >
              <span>
                {data.filter((b) => b.status === "out_of_stock").length}
              </span>
              <p className="card-item-in4">Hết hàng</p>
            </Card>
          </Col>
        </Row>
      </div>

      {/* Search + Modal */}
      <div className="blockInput-search">
        <Input
          className="inputSearch"
          size="large"
          placeholder="Tìm kiếm sách"
          prefix={<SearchOutlined />}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <Select
          className="selectSearch"
          placeholder="Chọn thể loại"
          allowClear
          value={genreFilter || undefined}
          onChange={(value) => setGenreFilter(value || null)}
          options={[
            {
              label: (
                <span>
                  <FolderOpenOutlined /> Thể loại
                </span>
              ),
              options: Array.from(new Set(data.map((b) => b.genre))).map(
                (genre) => ({
                  label: genre,
                  value: genre,
                })
              ),
            },
          ]}
        />
        <Button
          className="buttonOpenModal"
          type="primary"
          onClick={() => setModalOpen(true)}
        >
          <PlusOutlined /> Thêm sách mới
        </Button>

        <Modal
          className="modal"
          title="Thêm sách mới"
          centered
          open={modalOpen}
          onOk={handleAdd}
          onCancel={() => setModalOpen(false)}
          okText="Lưu"
          cancelText="Hủy"
        >
          <Form layout="vertical" form={form}>
            <Form.Item
              label="Tên sách"
              name="title"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label="Tác giả"
              name="author"
              rules={[{ required: true }]}
            >
              <Input />
            </Form.Item>
            <Form.Item
              label="Thể loại"
              name="genre"
              rules={[{ required: true }]}
            >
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
    </>
  );
}
