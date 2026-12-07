import { Link } from 'react-router-dom';
import { Button, Typography } from 'antd';

export default function NotFoundPage() {
  return (
    <div style={{ padding: '3rem', textAlign: 'center' }}>
      <Typography.Title level={3}>404 — Страница не найдена</Typography.Title>
      <Typography.Text style={{ marginBottom: '1.5rem' }}>Запрашиваемый маршрут не существует.</Typography.Text>
      <Link to="/">
        <Button type="primary">Вернуться на главную</Button>
      </Link>
    </div>
  );
}
