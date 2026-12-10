import { useRouteError } from 'react-router-dom';
import { Button, Alert, Typography } from 'antd';

export default function RouterErrorFallback() {
  const error = useRouteError();

  const message = error instanceof Error ? error.message : String(error ?? 'Неизвестная ошибка маршрута');
  const status = error instanceof Response ? error.status : null;

  return (
    <div
      style={{
        padding: '2rem',
        maxWidth: 700,
        margin: '2rem auto',
        textAlign: 'center',
        color: '#fff',
      }}
    >
      <Alert
        message={status ? `Ошибка ${status}` : 'Ошибка загрузки маршрута'}
        description={message}
        type="error"
        showIcon
      />
      <Button type="primary" onClick={() => window.location.reload()} style={{ marginTop: '10px' }}>
        Перезагрузить страницу
      </Button>
      <div><Typography.Text
        style={{
          marginTop: '1rem',
          fontSize: '0.875rem',
          color: 'rgba(255,255,255,0.5)',
        }}
      >
        Ошибка перехвачена на уровне React Router (ошибка в loader/action маршрута).
      </Typography.Text></div>
    </div>
  );
}