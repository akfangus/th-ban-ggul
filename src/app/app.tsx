import { Routes, Route, Navigate } from "react-router-dom";

import { HomePage } from "../pages/home-page";
import { PresetPage } from "../pages/preset-page";
import { StockPage } from "../pages/stock-page";

export interface AppProps {}

export function App(_props: AppProps): JSX.Element {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/preset/:presetId" element={<PresetPage />} />
      <Route path="/stock/:ticker" element={<StockPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}


