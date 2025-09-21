import React from "react";
import { HeaderSection } from "./sections/HeaderSection";
import { NavigationSidebarSection } from "./sections/NavigationSidebarSection";
import { OrderListSection } from "./sections/OrderListSection";

export const OrdersListDark = (): JSX.Element => {
  return (
    <div className="w-full bg-[#1c1c1c] border border-solid border-[#ffffff1a] flex">
      <NavigationSidebarSection />
      <div className="flex flex-col flex-1">
        <HeaderSection />
        <OrderListSection />
      </div>
    </div>
  );
};
