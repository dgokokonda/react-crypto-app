import { useNavigate } from 'react-router-dom';
import { Button, Card, Typography } from 'antd';

export default function PortfolioPage() {
  const navigate = useNavigate();

  return (
    <div style={{ padding: '2rem', maxWidth: 800, margin: '0 auto' }}>
      <Card>
        <Typography.Title level={3}>Портфель</Typography.Title>
        <Typography.Text>
          Здесь отображается общая стоимость ваших криптоактивов и история
          изменений.
        </Typography.Text>
        <div style={{ marginTop: '1.5rem' }}>
          <Button type="primary" onClick={() => navigate('/assets')}>
            Перейти к активам
          </Button>
          <Button style={{ marginLeft: '0.5rem' }} onClick={() => navigate('/')}>
            На главную
          </Button>
        </div>
      </Card>
    </div>
  );
}
