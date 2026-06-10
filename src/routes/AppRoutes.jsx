import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import WeatherDetail from "../pages/WeatherDetail";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/weather/:city" element={<WeatherDetail />} />
    </Routes>
  );
}
