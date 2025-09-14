import { Button, Form, Input } from "antd";
import { useCreateSneakers } from "../../../../hooks/use-mutation";

export const Adminform = () => {
  const [form] = Form.useForm();

  const { mutate: createSneakers, isPending } = useCreateSneakers()

  const onFinish = (values: any) => {
    createSneakers(values)
    form.resetFields()
  }

  return (
    <>

      <Form form={form} layout="vertical" autoComplete="off" onFinish={onFinish}>
        <Form.Item name="name" label="Название кроссовок" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="image" label="Фото (ссылка)" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item name="price" label="Цена" rules={[{ required: true }]}>
          <Input />
        </Form.Item>

        <Form.Item>
          <Button type="primary" htmlType="submit" loading={isPending}>
            Добавить
            
          </Button>
        </Form.Item>
      </Form>
    </>
  )
}