import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CounterContextProvider from './Context/CounterContext.jsx'
import TokenContextProvider from './Context/TokenContext.jsx'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast'

const query = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={query}>
      <TokenContextProvider>
        <CounterContextProvider>
          <Toaster position="top-center"/>
          <App />
        </CounterContextProvider>
      </TokenContextProvider>
    </QueryClientProvider>
  </StrictMode>
)
