import {
  BookOpenIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CreditCardIcon,
  DotIcon,
  FolderOpenIcon,
  MessageCircleIcon,
  NotebookIcon,
  PieChartIcon,
  ShoppingBagIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react";
import React, { useState } from "react";
import { Button } from "../../components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../components/ui/collapsible";

const favoritesTabs = [
  { label: "Favorites", active: true },
  { label: "Recently", active: false },
];

const quickNavItems = [
  { label: "Overview", icon: DotIcon },
  { label: "Projects", icon: DotIcon },
];

const dashboardItems = [
  {
    label: "Default",
    icon: PieChartIcon,
    selected: true,
    hasSubmenu: false,
  },
  {
    label: "eCommerce",
    icon: ShoppingBagIcon,
    selected: false,
    hasSubmenu: true,
    expanded: false,
  },
  {
    label: "Projects",
    icon: FolderOpenIcon,
    selected: false,
    hasSubmenu: true,
    expanded: false,
  },
  {
    label: "Online Courses",
    icon: BookOpenIcon,
    selected: false,
    hasSubmenu: true,
    expanded: false,
  },
];

const pageItems = [
  {
    label: "UserIcon Profile",
    icon: UserIcon,
    hasSubmenu: true,
    expanded: true,
    subItems: ["Overview", "Projects", "Campaigns", "Documents", "Followers"],
  },
  {
    label: "Account",
    icon: CreditCardIcon,
    hasSubmenu: true,
    expanded: false,
  },
  {
    label: "Corporate",
    icon: UsersIcon,
    hasSubmenu: true,
    expanded: false,
  },
  {
    label: "Blog",
    icon: NotebookIcon,
    hasSubmenu: true,
    expanded: false,
  },
  {
    label: "Social",
    icon: MessageCircleIcon,
    hasSubmenu: true,
    expanded: false,
  },
];

export const NavigationSidebarSection = (): JSX.Element => {
  const [expandedItems, setExpandedItems] = useState<{
    [key: string]: boolean;
  }>({
    "UserIcon Profile": true,
  });

  const toggleExpanded = (itemLabel: string) => {
    setExpandedItems((prev) => ({
      ...prev,
      [itemLabel]: !prev[itemLabel],
    }));
  };

  return (
    <nav className="flex flex-col w-full h-full items-start gap-4 px-4 py-5 border-r border-[#ffffff1a]">
      <div className="flex items-center gap-2 p-1 w-full">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-cover bg-center bg-[url(https://c.animaapp.com/mftv9u97GvE9js/img/byewind.png)]" />
          <span className="font-14-regular font-[number:var(--14-regular-font-weight)] text-white text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
            ByeWind
          </span>
        </div>
      </div>

      <div className="flex flex-col items-start gap-1 w-full">
        <div className="flex items-center gap-2 w-full">
          {favoritesTabs.map((tab) => (
            <Button
              key={tab.label}
              variant="ghost"
              size="sm"
              className={`h-auto px-2 py-1 font-14-regular font-[number:var(--14-regular-font-weight)] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)] ${
                tab.active ? "text-[#ffffff66]" : "text-[#ffffff33]"
              }`}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        {quickNavItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <Button
              key={item.label}
              variant="ghost"
              className="h-auto w-full justify-start gap-1 px-2 py-1 text-white font-14-regular font-[number:var(--14-regular-font-weight)] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]"
            >
              <IconComponent className="w-4 h-4" />
              {item.label}
            </Button>
          );
        })}
      </div>

      <div className="flex flex-col items-start gap-1 w-full">
        <div className="px-3 py-1 w-full">
          <span className="font-14-regular font-[number:var(--14-regular-font-weight)] text-[#ffffff66] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
            Dashboards
          </span>
        </div>

        {dashboardItems.map((item) => {
          const IconComponent = item.icon;
          return (
            <div key={item.label} className="w-full">
              <Button
                variant="ghost"
                className={`h-auto w-full justify-start gap-1 pr-2 py-1 font-14-regular font-[number:var(--14-regular-font-weight)] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)] ${
                  item.selected ? "bg-[#ffffff1a] text-white" : "text-white"
                }`}
              >
                <div className="flex items-center gap-0 -ml-3">
                  {item.selected && (
                    <img
                      className="w-5 h-5"
                      alt="Selected"
                      src="https://c.animaapp.com/mftv9u97GvE9js/img/selected.svg"
                    />
                  )}
                  {item.hasSubmenu && !item.selected && (
                    <ChevronRightIcon className="w-4 h-4" />
                  )}
                </div>
                <IconComponent className="w-5 h-5" />
                {item.label}
              </Button>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col items-start gap-1 w-full">
        <div className="px-3 py-1 w-full">
          <span className="font-14-regular font-[number:var(--14-regular-font-weight)] text-[#ffffff66] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
            Pages
          </span>
        </div>

        {pageItems.map((item) => {
          const IconComponent = item.icon;
          const isExpanded = expandedItems[item.label];

          return (
            <Collapsible
              key={item.label}
              open={isExpanded}
              onOpenChange={() => toggleExpanded(item.label)}
            >
              <CollapsibleTrigger asChild>
                <Button
                  variant="ghost"
                  className="h-auto w-full justify-start gap-1 pr-2 py-1 text-white font-14-regular font-[number:var(--14-regular-font-weight)] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]"
                >
                  <div className="flex items-center gap-0 -ml-3">
                    {item.hasSubmenu &&
                      (isExpanded ? (
                        <ChevronDownIcon className="w-4 h-4" />
                      ) : (
                        <ChevronRightIcon className="w-4 h-4" />
                      ))}
                  </div>
                  <IconComponent className="w-5 h-5" />
                  {item.label}
                </Button>
              </CollapsibleTrigger>

              {item.subItems && (
                <CollapsibleContent className="ml-6">
                  {item.subItems.map((subItem) => (
                    <Button
                      key={subItem}
                      variant="ghost"
                      className="h-auto w-full justify-start py-1 text-white font-14-regular font-[number:var(--14-regular-font-weight)] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]"
                    >
                      {subItem}
                    </Button>
                  ))}
                </CollapsibleContent>
              )}
            </Collapsible>
          );
        })}
      </div>
    </nav>
  );
};
