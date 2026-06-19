import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ConfigProvider } from 'antd'
import zhCN from 'antd/locale/zh_CN'
import App from './App.tsx'
import './styles/global.css'

const theme = {
  token: {
    colorPrimary: '#1c8ef7',
    colorInfo: '#1c8ef7',
    colorSuccess: '#dfff72',
    colorText: '#343434',
    colorBorder: '#343434',
    colorBgContainer: '#fffdf7',
    borderRadius: 10,
    fontFamily: `-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei', sans-serif`,
  },
  components: {
    Card: {
      borderRadiusLG: 18,
      boxShadowTertiary: '0 12px 0 rgba(52, 52, 52, 0.05)',
    },
    Button: {
      borderRadius: 999,
      controlHeight: 44,
    },
    Tag: {
      borderRadiusSM: 999,
    },
  },
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConfigProvider locale={zhCN} theme={theme}>
      <App />
    </ConfigProvider>
  </StrictMode>,
)
