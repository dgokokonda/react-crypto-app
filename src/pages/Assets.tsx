import { useNavigate } from 'react-router-dom';
import { useCrypto } from '@/store/cryptoStore';
import { Card, List, Typography, Tag } from 'antd';
import { ArrowUpOutlined, ArrowDownOutlined } from '@ant-design/icons';
import { capitalize } from '@/utils';
import type { AssetWithStats } from '@/types';

export default function AssetsPage() {
  const { assets, crypto } = useCrypto();
  const navigate = useNavigate();

  if (!assets || assets.length === 0) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <Typography.Title level={3}>Активы не найдены</Typography.Title>
        <ButtonLink onClick={() => navigate('/')}>На главную</ButtonLink>
      </div>
    );
  }

  const assetCode = (item: AssetWithStats) => {
    const asset = crypto.find(c => c.id === item.id || c.name === item.name)
    return asset?.symbol || capitalize(item.id)[0]
  }

  return (
    <div style={{ padding: '2rem', maxWidth: 900, margin: '0 auto' }}>
      <Typography.Title level={3}>Ваши активы</Typography.Title>
      <List
        itemLayout="horizontal"
        dataSource={assets}
        renderItem={item => (
          <List.Item>
            <Card
              style={{ width: '100%', marginBottom: '1rem' }}
              bordered={false}
              bodyStyle={{ padding: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}
            >
              <div style={{ fontWeight: 'bold', color: '#cb6c6c', flexShrink: 0, width: 48, height: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8, background: 'rgba(255,255,255,0.05)' }}>
                {assetCode(item)}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <Typography.Text style={{ fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {capitalize(item.name || item.id)} ({item.id.split('_')[0].toUpperCase()})
                </Typography.Text>
                <List.Item.Meta
                  description={
                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: '0.25rem' }}>
                      <Typography.Text style={{ fontSize: '1.25rem', fontWeight: 600 }}>
                        ${item.totalAmount?.toFixed(2) ?? 0}
                      </Typography.Text>
                      {item.grow !== undefined ? (
                        <>
                          <Tag color={item.grow ? 'green' : 'red'}>
                            {item.grow ? <ArrowUpOutlined /> : <ArrowDownOutlined />}{' '}
                            {item.growPercent?.toFixed(2)}%
                          </Tag>
                          <Typography.Text style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.65)' }}>
                            Прибыль: ${item.totalProfit?.toFixed(2) ?? 0}
                          </Typography.Text>
                        </>
                      ) : null}
                    </div>
                  }
                />
              </div>
            </Card>
          </List.Item>
        )}
      />
      <div style={{ marginTop: '1.5rem', textAlign: 'right' }}>
        <ButtonLink onClick={() => navigate('/')}>На главную</ButtonLink>
      </div>
    </div>
  );
}

interface ButtonLinkProps {
  onClick: () => void;
  children: React.ReactNode;
}
function ButtonLink({ onClick }: ButtonLinkProps) {
  return (
    <button
      onClick={onClick}
      style={{
        background: 'transparent',
        border: 'none',
        color: '#1890ff',
        cursor: 'pointer',
        fontSize: '1rem',
        textDecoration: 'underline',
      }}
    />
  );
}
