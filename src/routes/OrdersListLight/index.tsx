import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { OrdersListLight } from "./screens/OrdersListLight";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <OrdersListLight />
  </StrictMode>,
);
