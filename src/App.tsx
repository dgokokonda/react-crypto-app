import AppLayout from './components/layout/AppLayout'
import { CryptoContextProvider } from "./context/crypto-context";
import { ThemeContextProvider } from "./context/theme-context";

export default function App() {
  return (
    <CryptoContextProvider>
      <ThemeContextProvider>
        <AppLayout />
      </ThemeContextProvider>
    </CryptoContextProvider>
  );
}
