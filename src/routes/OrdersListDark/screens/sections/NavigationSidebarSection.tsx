import {
  BookOpenIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CreditCardIcon,
  FolderIcon,
  MessageCircleIcon,
  NotebookIcon,
  PieChartIcon,
  ShoppingBagIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react";
import React, { useState } from "react";
import { Button } from "../../../../components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../../../components/ui/collapsible";

export const NavigationSidebarSection = (): JSX.Element => {
  const [activeTab, setActiveTab] = useState("Favorites");
  const [expandedSections, setExpandedSections] = useState<
    Record<string, boolean>
  >({
    "UserIcon Profile": true,
  });

  const toggleSection = (section: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const favoriteItems = [
    { name: "Overview", icon: "dot" },
    { name: "Projects", icon: "dot" },
  ];

  const dashboardItems = [
    { name: "Default", icon: PieChartIcon, selected: true },
    { name: "eCommerce", icon: ShoppingBagIcon, expandable: true },
    { name: "Projects", icon: FolderIcon, expandable: true },
    { name: "Online Courses", icon: BookOpenIcon, expandable: true },
  ];

  const pageItems = [
    {
      name: "UserIcon Profile",
      icon: UserIcon,
      expandable: true,
      subItems: ["Overview", "Projects", "Campaigns", "Documents", "Followers"],
    },
    { name: "Account", icon: CreditCardIcon, expandable: true },
    { name: "Corporate", icon: UsersIcon, expandable: true },
    { name: "Blog", icon: NotebookIcon, expandable: true },
    { name: "Social", icon: MessageCircleIcon, expandable: true },
  ];

  return (
    <nav className="flex flex-col w-[280px] h-full items-center px-4 py-5 border-r border-[#ffffff1a]">
      <div className="flex flex-wrap items-center gap-2 p-1 w-full rounded-lg mb-4">
        <div className="inline-flex items-center gap-2 rounded-lg">
          <div className="w-6 h-6 rounded-full bg-cover bg-center bg-[url(https://c.animaapp.com/mftsm0umbvdhK6/img/byewind.png)]" />
          <div className="font-14-regular font-[number:var(--14-regular-font-weight)] text-white text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)]">
            ByeWind
          </div>
        </div>
      </div>

      <div className="flex flex-col items-start gap-1 pb-3 w-full">
        <div className="flex flex-wrap gap-2 w-full items-center rounded-lg">
          <Button
            variant="ghost"
            size="sm"
            className={`h-auto px-2 py-1 rounded-lg font-14-regular font-[number:var(--14-regular-font-weight)] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] ${
              activeTab === "Favorites"
                ? "text-[#ffffff66]"
                : "text-[#ffffff33]"
            }`}
            onClick={() => setActiveTab("Favorites")}
          >
            Favorites
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={`h-auto px-2 py-1 rounded-lg font-14-regular font-[number:var(--14-regular-font-weight)] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] ${
              activeTab === "Recently"
                ? "text-[#ffffff66]"
                : "text-[#ffffff33]"
            }`}
            onClick={() => setActiveTab("Recently")}
          >
            Recently
          </Button>
        </div>

        {favoriteItems.map((item, index) => (
          <Button
            key={item.name}
            variant="ghost"
            className="h-auto w-full justify-start gap-1 px-2 py-1 rounded-lg"
          >
            <img
              className="w-4 h-4"
              alt="Dot"
              src="https://c.animaapp.com/mftsm0umbvdhK6/img/dot.svg"
            />
            <span className="font-14-regular font-[number:var(--14-regular-font-weight)] text-white text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)]">
              {item.name}
            </span>
          </Button>
        ))}
      </div>

      <div className="flex flex-col items-start gap-1 pb-3 w-full">
        <div className="px-3 py-1 w-full rounded-lg">
          <div className="font-14-regular font-[number:var(--14-regular-font-weight)] text-[#ffffff66] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)]">
            Dashboards
          </div>
        </div>

        {dashboardItems.map((item) => (
          <div
            key={item.name}
            className={`flex items-center gap-1 pr-2 py-1 w-full rounded-lg ${
              item.selected ? "bg-[#ffffff1a]" : ""
            }`}
          >
            <div className="flex items-center gap-0 -ml-3">
              {item.selected && (
                <img
                  className="w-5 h-5"
                  alt="Selected"
                  src="https://c.animaapp.com/mftsm0umbvdhK6/img/selected.svg"
                />
              )}
              {item.expandable && !item.selected && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 w-4 h-4"
                >
                  <ChevronRightIcon className="w-4 h-4 text-[#ffffff66]" />
                </Button>
              )}
            </div>

            <Button
              variant="ghost"
              className="h-auto flex-1 justify-start gap-1 px-1 py-0"
            >
              <item.icon className="w-5 h-5 text-white" />
              <span className="font-14-regular font-[number:var(--14-regular-font-weight)] text-white text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)]">
                {item.name}
              </span>
            </Button>
          </div>
        ))}
      </div>

      <div className="flex flex-col items-start gap-1 pb-3 w-full">
        <div className="px-3 py-1 w-full rounded-lg">
          <div className="font-14-regular font-[number:var(--14-regular-font-weight)] text-[#ffffff66] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)]">
            Pages
          </div>
        </div>

        {pageItems.map((item) => (
          <Collapsible
            key={item.name}
            open={expandedSections[item.name]}
            onOpenChange={() => toggleSection(item.name)}
          >
            <div className="flex items-center gap-1 pr-2 py-1 w-full rounded-lg">
              <div className="flex items-center gap-0 -ml-3">
                {item.expandable && (
                  <CollapsibleTrigger asChild>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-auto p-0 w-4 h-4"
                    >
                      {expandedSections[item.name] ? (
                        <ChevronDownIcon className="w-4 h-4 text-[#ffffff66]" />
                      ) : (
                        <ChevronRightIcon className="w-4 h-4 text-[#ffffff66]" />
                      )}
                    </Button>
                  </CollapsibleTrigger>
                )}
              </div>

              <Button
                variant="ghost"
                className="h-auto flex-1 justify-start gap-1 px-1 py-0"
              >
                <item.icon className="w-5 h-5 text-white" />
                <span className="font-14-regular font-[number:var(--14-regular-font-weight)] text-white text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)]">
                  {item.name}
                </span>
              </Button>
            </div>

            {item.subItems && (
              <CollapsibleContent className="space-y-0">
                {item.subItems.map((subItem) => (
                  <Button
                    key={subItem}
                    variant="ghost"
                    className="h-auto w-full justify-start gap-1 pl-8 pr-2 py-1 rounded-lg"
                  >
                    <span className="font-14-regular font-[number:var(--14-regular-font-weight)] text-white text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)]">
                      {subItem}
                    </span>
                  </Button>
                ))}
              </CollapsibleContent>
            )}
          </Collapsible>
        ))}
      </div>
    </nav>
  );
};
