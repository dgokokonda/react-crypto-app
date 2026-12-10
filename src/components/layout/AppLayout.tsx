import { Layout, Spin } from "antd";
import { Outlet } from 'react-router-dom';
import AppHeader from './AppHeader';
import AppSider from "./AppSider";
import { useCrypto } from "@/store/cryptoStore";
import { useTheme } from "@/context/theme-context";
import ErrorBoundary from "@/components/common/ErrorBoundary";

export default function AppLayout() {
  const { loading } = useCrypto()
  const { theme } = useTheme()

  if (loading) return (<Spin style={{ backgroundColor: '#001529' }} fullscreen />)

  return (
    <Layout className={theme}>
      <AppHeader />
      <Layout>
        <AppSider />
        <Layout.Content style={{ padding: '1rem', paddingLeft: '335px', paddingTop: '80px', minHeight: '100vh', backgroundColor: '#072a66' }}>
          <ErrorBoundary>
            <Outlet />
          </ErrorBoundary>
        </Layout.Content>
      </Layout>
    </Layout>
  )
}
