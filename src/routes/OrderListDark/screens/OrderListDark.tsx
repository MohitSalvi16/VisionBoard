import React from "react";
import { HeaderSection } from "./sections/HeaderSection";
import { NavigationSidebarSection } from "./sections/NavigationSidebarSection";
import { OrderListSection } from "./sections/OrderListSection";

export const OrderListDark = (): JSX.Element => {
  return (
    <div className="flex bg-[#1c1c1c]">
      <NavigationSidebarSection />
      <div className="flex flex-col flex-1">
        <HeaderSection />
        <OrderListSection />
      </div>
    </div>
  );
};
