import { BrowserRouter, Route, Routes } from "react-router";
import { App } from "./App";
import { MonsterCreator } from "./MonsterCreator";

export const Router = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/monster-creator" element={<MonsterCreator />} />
      </Routes>
    </BrowserRouter>
  );
};
