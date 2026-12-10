import { Button, Alert, Typography } from 'antd';
import { useState } from 'react';

interface ErrorFallbackProps {
  error: Error;
  resetError: () => void;
}

export default function ErrorFallback({ error, resetError }: ErrorFallbackProps) {
  const [showDetails, setShowDetails] = useState(false);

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
      <Alert message="Произошла ошибка в компоненте" description={error.message} type="error" showIcon />
      <Button onClick={() => setShowDetails(!showDetails)} style={{ marginTop: '1rem' }}>
        {showDetails ? 'Скрыть подробности' : 'Показать подробности'}
      </Button>
      {showDetails && (
        <pre
          style={{
            textAlign: 'left',
            marginTop: '1rem',
            fontSize: '0.875rem',
            color: 'rgba(255,255,255,0.65)',
            overflow: 'auto',
            maxHeight: 240,
          }}
        >
          {error.stack ?? ''}
        </pre>
      )}
      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', justifyContent: 'center' }}>
        <Button type="primary" onClick={resetError}>
          Попробовать ещё раз
        </Button>
        <Button onClick={() => window.location.reload()}>Перезагрузить страницу</Button>
      </div>
    </div>
  );
}