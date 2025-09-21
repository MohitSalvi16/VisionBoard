import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { OrderListDark } from "./screens/OrderListDark";

createRoot(document.getElementById("app") as HTMLElement).render(
  <StrictMode>
    <OrderListDark />
  </StrictMode>,
);
