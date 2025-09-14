import { useState } from "react";
import { useDeleteSneakers, useUpdateSneakers } from "../../../../hooks/use-mutation";
import { useGetSneakers } from "../../../../services/sneakers.api";
import { Button, Form, Image, Input, message, Modal, Space, Table } from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";

// Описываем тип для кроссовок
interface Sneaker {
  id: number;
  name: string;
  price: number;
  image: string;
}

export const AdminMain = () => {
  const { data, isLoading } = useGetSneakers();
  const { mutate: deleteSneakers } = useDeleteSneakers();
  const { mutate: updateSneakers } = useUpdateSneakers();

  const [editingItem, setEditingItem] = useState<Sneaker | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [form] = Form.useForm();

  // Открываем модалку и заполняем форму
  const handleEdit = (item: Sneaker) => {
    setEditingItem(item);
    form.setFieldsValue({
      name: item.name,
      price: item.price,
      image: item.image,
    });
    setIsModalOpen(true);
  };

  const handleUpdate = (values: Omit<Sneaker, "id">) => {
    if (!editingItem) return;
    updateSneakers({ id: editingItem.id, ...values });
    setIsModalOpen(false);
    message.success("Кроссовки обновлены!");
  };

  const columns = [
    {
      title: "Фото",
      dataIndex: "image",
      key: "image",
      render: (image: string) => <Image src={image} alt="sneaker" width={80} />,
    },
    {
      title: "Название",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Цена",
      dataIndex: "price",
      key: "price",
    },
    {
      title: "Действия",
      key: "actions",
      render: (_: any, record: Sneaker) => (
        <Space style={{ display: "flex", gap: 40 }}>
          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => deleteSneakers(record.id)}
          />
          <Button
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          />
        </Space>
      ),
    },
  ];

  return (
    <>
      <Table<Sneaker>
        rowKey="id"
        columns={columns}
        dataSource={data}
        loading={isLoading}
        bordered
        pagination={{ pageSize: 4 }}
      />

      <Modal
        title="Редактировать кроссовки"
        open={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        footer={null}
      >
        <Form form={form} layout="vertical" onFinish={handleUpdate}>
          <Form.Item name="name" label="Название" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="price" label="Цена" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Form.Item name="image" label="Фото (URL)" rules={[{ required: true }]}>
            <Input />
          </Form.Item>
          <Button type="primary" htmlType="submit">
            Сохранить
          </Button>
        </Form>
      </Modal>
    </>
  );
};