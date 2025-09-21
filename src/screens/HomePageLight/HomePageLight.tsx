import React from "react";
import { HeaderSection } from "./sections/HeaderSection/HeaderSection";
import { MainContentSection } from "./sections/MainContentSection/MainContentSection";
import { NavigationSection } from "./sections/NavigationSection/NavigationSection";
import { NotificationsSection } from "./sections/NotificationsSection/NotificationsSection";

export const HomePageLight = (): JSX.Element => {
  return (
    <div
      className="w-full bg-white border border-solid border-black flex translate-y-[-1rem] animate-fade-in opacity-0"
      data-model-id="2:10420"
    >
      <NavigationSection />

      <div className="flex flex-col flex-1">
        <HeaderSection />

        <div className="flex flex-1">
          <div className="flex-1 relative p-7">
            <div className="inline-flex flex-col items-start justify-center mb-7 rounded-lg translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
              <div className="relative self-stretch mt-[-1.00px] font-14-semibold font-[number:var(--14-semibold-font-weight)] text-[#1c1c1c] text-[length:var(--14-semibold-font-size)] tracking-[var(--14-semibold-letter-spacing)] leading-[var(--14-semibold-line-height)] [font-style:var(--14-semibold-font-style)]">
                eCommerce
              </div>
            </div>

            <MainContentSection />
          </div>
        </div>
      </div>

      <NotificationsSection />
    </div>
  );
};
