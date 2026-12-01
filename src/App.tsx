import AppLayout from './components/layout/AppLayout'
import { ThemeContextProvider } from "./context/theme-context";

export default function App() {
  return (
    <ThemeContextProvider>
      <AppLayout />
    </ThemeContextProvider>
  );
}
