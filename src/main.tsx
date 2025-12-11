import { createRoot } from 'react-dom/client'
import './index.css'
// GoodData UI styles
import "@gooddata/sdk-ui-kit/styles/css/main.css";
import "@gooddata/sdk-ui-filters/styles/css/main.css";
import "@gooddata/sdk-ui-charts/styles/css/main.css";
import "@gooddata/sdk-ui-ext/styles/css/main.css";
import "@gooddata/sdk-ui-dashboard/styles/css/main.css";
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <App />
)
