import {
  BellIcon,
  ClockIcon,
  MenuIcon,
  SearchIcon,
  StarIcon,
  MoonIcon,
} from "lucide-react";
import React from "react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "../../../../components/ui/breadcrumb";
import { Button } from "../../../../components/ui/button";
import { useTheme } from "../../../../App";

const leftIcons = [
  {
    icon: MenuIcon,
    alt: "Sidebar",
  },
  {
    icon: StarIcon,
    alt: "Star",
  },
];

export const HeaderSection = (): JSX.Element => {
  const { toggleTheme } = useTheme();

  const rightIcons = [
    {
      icon: MoonIcon,
      alt: "Theme Toggle",
      onClick: toggleTheme,
    },
    {
      icon: ClockIcon,
      alt: "Clock counter",
    },
    {
      icon: BellIcon,
      alt: "Bell",
    },
    {
      icon: MenuIcon,
      alt: "Sidebar",
    },
  ];

  return (
    <header className="flex w-full items-center justify-between px-7 py-4 bg-transparent border-b border-[#ffffff1a] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
      <div className="inline-flex gap-2 flex-[0_0_auto] items-center relative">
        <div className="inline-flex flex-wrap gap-[8px_8px] items-center relative flex-[0_0_auto] rounded-lg">
          {leftIcons.map((iconData, index) => (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              className="inline-flex items-center justify-center gap-1 p-1 relative flex-[0_0_auto] rounded-lg h-auto"
            >
              <iconData.icon className="w-5 h-5 text-white" />
            </Button>
          ))}
        </div>

        <Breadcrumb className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:100ms]">
          <BreadcrumbList className="inline-flex flex-wrap items-center gap-[8px_8px] relative flex-[0_0_auto] rounded-lg">
            <BreadcrumbItem>
              <BreadcrumbLink className="inline-flex items-center justify-center gap-1 px-2 py-1 relative flex-[0_0_auto] rounded-lg font-14-regular font-[number:var(--14-regular-font-weight)] text-[#ffffff66] text-[length:var(--14-regular-font-size)] text-center tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
                Dashboards
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="inline-flex flex-col items-start justify-center relative flex-[0_0_auto] rounded-lg font-14-regular font-[number:var(--14-regular-font-weight)] text-[#ffffff33] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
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

      <div className="inline-flex items-start gap-5 relative flex-[0_0_auto] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <div className="flex flex-wrap w-40 items-center gap-[8px_8px] px-2 py-1 relative bg-[#ffffff1a] rounded-lg">
          <div className="flex flex-wrap gap-[4px_4px] flex-1 grow rounded-lg items-center relative">
            <div className="inline-flex justify-center flex-[0_0_auto] rounded-lg items-center relative">
              <SearchIcon className="w-4 h-4 text-[#ffffff33]" />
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

        <div className="inline-flex flex-wrap gap-[8px_8px] items-center relative flex-[0_0_auto] rounded-lg">
          {rightIcons.map((iconData, index) => (
            <Button
              key={index}
              variant="ghost"
              size="sm"
              className="inline-flex items-center justify-center gap-1 p-1 relative flex-[0_0_auto] rounded-lg h-auto"
              onClick={iconData.onClick}
            >
              <iconData.icon className="w-5 h-5 text-white" />
            </Button>
          ))}
        </div>
      </div>
    </header>
  );
};
