import { Layout, Spin } from "antd";
import AppHeader from './AppHeader';
import AppSider from "./AppSider";
import AppContent from "./AppContent";
import { useCrypto } from "../../context/crypto-context";
import { useTheme } from "../../context/theme-context";
import CounterDemo from "../demo/CounterDemo";

export default function AppLayout() {
  const { loading } = useCrypto()
  const { theme } = useTheme()

  if (loading) return (<Spin style={{ backgroundColor: '#001529' }} fullscreen />)

  return (
    <Layout className={theme}>
      <AppHeader />
      <Layout>
        <CounterDemo />
        <AppSider />
        <AppContent />
      </Layout>
    </Layout>
  )
}