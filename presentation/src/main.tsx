import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from 'sonner';
import App from "./App.tsx";
import "./index.css";

// 确保在应用加载前设置生产环境标志
if (typeof window !== 'undefined') {
  // 禁用开发环境检测
  Object.defineProperties(window, {
    '__VITE_IS_DEV__': {
      value: false,
      writable: false,
      configurable: false
    },
    '__DEV__': {
      value: false,
      writable: false,
      configurable: false
    },
    'IS_DEV': {
      value: false,
      writable: false,
      configurable: false
    }
  });
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
      <Toaster />
    </BrowserRouter>
  </StrictMode>
);
