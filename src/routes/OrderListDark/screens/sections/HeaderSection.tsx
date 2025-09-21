import {
  BellIcon,
  ClockIcon,
  MenuIcon,
  SearchIcon,
  StarIcon,
  SunIcon,
} from "lucide-react";
import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../components/ui/breadcrumb";
import { Button } from "../../components/ui/button";

const leftIcons = [
  { icon: MenuIcon, alt: "Sidebar" },
  { icon: StarIcon, alt: "Star" },
];

const rightIcons = [
  { icon: SunIcon, alt: "Sun" },
  { icon: ClockIcon, alt: "ClockIcon counter" },
  { icon: BellIcon, alt: "Bell" },
  { icon: MenuIcon, alt: "Sidebar" },
];

export const HeaderSection = (): JSX.Element => {
  return (
    <header className="flex w-full items-center justify-between px-7 py-5 bg-transparent border-b border-[#ffffff1a]">
      <div className="inline-flex gap-2 flex-[0_0_auto] items-center relative">
        <div className="inline-flex flex-wrap items-center gap-2 relative flex-[0_0_auto] rounded-lg">
          {leftIcons.map((iconData, index) => (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              className="inline-flex p-1 flex-[0_0_auto] items-center justify-center gap-1 relative rounded-lg h-auto"
            >
              <iconData.icon className="w-5 h-5" />
            </Button>
          ))}
        </div>

        <Breadcrumb>
          <BreadcrumbList className="inline-flex flex-wrap items-center gap-2 relative flex-[0_0_auto] rounded-lg">
            <BreadcrumbItem>
              <BreadcrumbLink className="inline-flex items-center justify-center gap-1 px-2 py-1 relative flex-[0_0_auto] rounded-lg font-14-regular font-[number:var(--14-regular-font-weight)] text-[#ffffff66] text-[length:var(--14-regular-font-size)] text-center tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
                Dashboards
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="font-14-regular font-[number:var(--14-regular-font-weight)] text-[#ffffff33] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
              /
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage className="inline-flex items-center justify-center gap-1 px-2 py-1 relative flex-[0_0_auto] rounded-lg font-14-regular font-[number:var(--14-regular-font-weight)] text-white text-[length:var(--14-regular-font-size)] text-center tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
                Default
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="inline-flex items-start gap-5 relative flex-[0_0_auto]">
        <div className="flex flex-wrap w-40 items-center gap-2 px-2 py-1 relative bg-[#ffffff1a] rounded-lg">
          <div className="flex flex-wrap gap-1 flex-1 grow rounded-lg items-center relative">
            <div className="inline-flex justify-center flex-[0_0_auto] rounded-lg items-center relative">
              <SearchIcon className="w-4 h-4" />
            </div>

            <div className="flex flex-col items-start justify-center relative flex-1 grow rounded-lg">
              <div className="relative self-stretch mt-[-1.00px] font-14-regular font-[number:var(--14-regular-font-weight)] text-[#ffffff33] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
                SearchIcon
              </div>
            </div>
          </div>

          <div className="inline-flex flex-col items-start justify-center relative flex-[0_0_auto] rounded-lg">
            <div className="relative self-stretch mt-[-1.00px] font-14-regular font-[number:var(--14-regular-font-weight)] text-[#ffffff33] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
              ⌘/
            </div>
          </div>
        </div>

        <div className="inline-flex flex-wrap items-center gap-2 relative flex-[0_0_auto] rounded-lg">
          {rightIcons.map((iconData, index) => (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              className="inline-flex p-1 flex-[0_0_auto] items-center justify-center gap-1 relative rounded-lg h-auto"
            >
              <iconData.icon className="w-5 h-5" />
            </Button>
          ))}
        </div>
      </div>
    </header>
  );
};
