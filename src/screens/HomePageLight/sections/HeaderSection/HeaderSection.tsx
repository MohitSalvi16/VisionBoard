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
} from "../../../../components/ui/breadcrumb";
import { Button } from "../../../../components/ui/button";
import { useTheme } from "../../../../App";

export const HeaderSection = (): JSX.Element => {
  const { toggleTheme } = useTheme();

  const headerIcons = [
    {
      icon: SunIcon,
      alt: "Theme toggle",
      onClick: toggleTheme,
    },
    {
      icon: ClockIcon,
      alt: "ClockIcon counter",
    },
    {
      icon: BellIcon,
      alt: "Notifications",
    },
    {
      icon: MenuIcon,
      alt: "Sidebar",
    },
  ];

  return (
    <header className="flex w-full items-center justify-between px-7 py-4 bg-transparent border-b border-[#1c1c1c1a] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
      <div className="inline-flex gap-2 flex-[0_0_auto] items-center relative">
        <div className="inline-flex flex-wrap gap-[8px_8px] items-center relative flex-[0_0_auto] rounded-lg">
          <Button
            variant="ghost"
            size="sm"
            className="inline-flex items-center justify-center gap-1 p-1 relative flex-[0_0_auto] rounded-lg h-auto"
          >
            <MenuIcon className="w-5 h-5" />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="inline-flex items-center justify-center gap-1 p-1 relative flex-[0_0_auto] rounded-lg h-auto"
          >
            <StarIcon className="w-5 h-5" />
          </Button>
        </div>

        <Breadcrumb className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:100ms]">
          <BreadcrumbList className="inline-flex flex-wrap items-center gap-[8px_8px] relative flex-[0_0_auto] rounded-lg">
            <BreadcrumbItem>
              <BreadcrumbLink className="inline-flex items-center justify-center gap-1 px-2 py-1 relative flex-[0_0_auto] rounded-lg font-14-regular font-[number:var(--14-regular-font-weight)] text-[#1c1c1c66] text-[length:var(--14-regular-font-size)] text-center tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
                Dashboards
              </BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator className="inline-flex flex-col items-start justify-center relative flex-[0_0_auto] rounded-lg font-14-regular font-[number:var(--14-regular-font-weight)] text-[#1c1c1c33] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
              /
            </BreadcrumbSeparator>
            <BreadcrumbItem>
              <BreadcrumbPage className="inline-flex items-center justify-center gap-1 px-2 py-1 relative flex-[0_0_auto] rounded-lg font-14-regular font-[number:var(--14-regular-font-weight)] text-[#1c1c1c] text-[length:var(--14-regular-font-size)] text-center tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
                Default
              </BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>
      </div>

      <div className="inline-flex items-start gap-5 relative flex-[0_0_auto] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <div className="flex flex-wrap w-40 items-center gap-[8px_8px] px-2 py-1 relative bg-[#1c1c1c0d] rounded-lg">
          <div className="flex flex-wrap gap-[4px_4px] flex-1 grow rounded-lg items-center relative">
            <div className="inline-flex justify-center flex-[0_0_auto] rounded-lg items-center relative">
              <SearchIcon className="w-4 h-4" />
            </div>

            <div className="flex flex-col items-start justify-center relative flex-1 grow rounded-lg">
              <div className="relative self-stretch mt-[-1.00px] font-14-regular font-[number:var(--14-regular-font-weight)] text-[#1c1c1c33] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
                SearchIcon
              </div>
            </div>
          </div>

          <div className="inline-flex flex-col items-start justify-center relative flex-[0_0_auto] rounded-lg">
            <div className="relative self-stretch mt-[-1.00px] font-14-regular font-[number:var(--14-regular-font-weight)] text-[#1c1c1c33] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
              ⌘/
            </div>
          </div>
        </div>

        <div className="inline-flex flex-wrap gap-[8px_8px] items-center relative flex-[0_0_auto] rounded-lg">
          {headerIcons.map((iconData, index) => (
            <Button
              key={`header-icon-${index}`}
              variant="ghost"
              size="sm"
              className="inline-flex items-center justify-center gap-1 p-1 relative flex-[0_0_auto] rounded-lg h-auto"
              onClick={iconData.onClick}
            >
              <iconData.icon className="w-5 h-5" />
            </Button>
          ))}
        </div>
      </div>
    </header>
  );
};
