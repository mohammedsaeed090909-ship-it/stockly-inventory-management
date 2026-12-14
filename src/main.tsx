import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import store from './app/store.ts';
import './index.css';
import App from './App.tsx';
import { supabase } from './Lib/supabase.ts';

supabase.auth.getSession().then(console.log);

createRoot(document.getElementById('root')!).render(
  <Provider store={store}>
    <StrictMode>
      <App />
    </StrictMode>
  </Provider>
);
