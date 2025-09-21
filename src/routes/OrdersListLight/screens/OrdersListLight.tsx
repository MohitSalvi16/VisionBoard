import React from "react";
import { HeaderSection } from "./sections/HeaderSection";
import { NavigationSidebarSection } from "./sections/NavigationSidebarSection";
import { OrderListSection } from "./sections/OrderListSection";

export const OrdersListLight = (): JSX.Element => {
  return (
    <div className="w-full bg-white border border-solid border-black flex">
      <NavigationSidebarSection />
      <div className="flex flex-col flex-1">
        <HeaderSection />
        <OrderListSection />
      </div>
    </div>
  );
};
