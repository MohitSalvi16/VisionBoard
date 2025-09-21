import {
  BookOpenIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  CreditCardIcon,
  FolderOpenIcon,
  MessageCircleIcon,
  NotebookIcon,
  PieChartIcon,
  ShoppingBagIcon,
  UserIcon,
  UsersIcon,
} from "lucide-react";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../../../../components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../../../../components/ui/collapsible";

const navigationData = {
  favorites: [
    { label: "Favorites", active: true },
    { label: "Recently", active: false },
  ],
  quickNav: [
    { label: "Overview", icon: "dot" },
    { label: "Projects", icon: "dot" },
  ],
  dashboards: [
    {
      label: "Default",
      icon: PieChartIcon,
      selected: true,
      expandable: false,
    },
    {
      label: "eCommerce",
      icon: ShoppingBagIcon,
      selected: false,
      expandable: true,
      expanded: false,
    },
    {
      label: "Projects",
      icon: FolderOpenIcon,
      selected: false,
      expandable: true,
      expanded: false,
    },
    {
      label: "Online Courses",
      icon: BookOpenIcon,
      selected: false,
      expandable: true,
      expanded: false,
    },
  ],
  pages: [
    {
      label: "UserIcon Profile",
      icon: UserIcon,
      expandable: true,
      expanded: true,
      subItems: [
        { label: "Overview" },
        { label: "Projects" },
        { label: "Campaigns" },
        { label: "Documents" },
        { label: "Followers" },
      ],
    },
    {
      label: "Account",
      icon: CreditCardIcon,
      expandable: true,
      expanded: false,
    },
    {
      label: "Corporate",
      icon: UsersIcon,
      expandable: true,
      expanded: false,
    },
    {
      label: "Blog",
      icon: NotebookIcon,
      expandable: true,
      expanded: false,
    },
    {
      label: "Social",
      icon: MessageCircleIcon,
      expandable: true,
      expanded: false,
    },
  ],
};

export const NavigationSection = (): JSX.Element => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Favorites");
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

  const handleProjectsClick = () => {
    navigate("/orders");
  };

  return (
    <nav className="flex flex-col w-[280px] h-full items-center px-4 py-5 border-r border-[#1c1c1c1a] translate-y-[-1rem] animate-fade-in opacity-0">
      {/* Logo Section */}
      <div className="flex flex-wrap items-center gap-2 p-1 w-full rounded-lg mb-4">
        <div className="inline-flex items-center gap-2 rounded-lg">
          <div className="w-6 h-6 rounded-full bg-cover bg-center bg-[url(https://c.animaapp.com/mftr7v0aIRLFFZ/img/byewind.png)]" />
          <div className="font-14-regular font-[number:var(--14-regular-font-weight)] text-[#1c1c1c] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)]">
            ByeWind
          </div>
        </div>
      </div>

      {/* Favorites/Recently Toggle */}
      <div className="flex flex-col items-start gap-1 pb-3 w-full translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <div className="flex flex-wrap gap-2 w-full items-center rounded-lg">
          {navigationData.favorites.map((tab) => (
            <Button
              key={tab.label}
              variant="ghost"
              size="sm"
              className={`h-auto px-2 py-1 rounded-lg font-14-regular font-[number:var(--14-regular-font-weight)] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] ${
                activeTab === tab.label
                  ? "text-[#1c1c1c66]"
                  : "text-[#1c1c1c33]"
              }`}
              onClick={() => setActiveTab(tab.label)}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        {/* Quick Navigation */}
        {navigationData.quickNav.map((item, index) => (
          <Button
            key={item.label}
            variant="ghost"
            className="h-auto w-full justify-start gap-1 px-2 py-1 rounded-lg"
            onClick={item.label === "Projects" ? handleProjectsClick : undefined}
          >
            <img
              className="w-4 h-4"
              alt="Dot"
              src="https://c.animaapp.com/mftr7v0aIRLFFZ/img/dot.svg"
            />
            <span className="font-14-regular font-[number:var(--14-regular-font-weight)] text-[#1c1c1c] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)]">
              {item.label}
            </span>
          </Button>
        ))}
      </div>

      {/* Dashboards Section */}
      <div className="flex flex-col items-start gap-1 pb-3 w-full translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
        <div className="px-3 py-1 w-full rounded-lg">
          <div className="font-14-regular font-[number:var(--14-regular-font-weight)] text-[#1c1c1c66] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)]">
            Dashboards
          </div>
        </div>

        {navigationData.dashboards.map((item) => (
          <div
            key={item.label}
            className={`flex items-center gap-1 pr-2 py-1 w-full rounded-lg ${
              item.selected ? "bg-[#1c1c1c0d]" : ""
            }`}
          >
            <div className="flex items-center gap-0 -ml-3">
              {item.selected && (
                <img
                  className="w-5 h-5"
                  alt="Selected"
                  src="https://c.animaapp.com/mftr7v0aIRLFFZ/img/selected.svg"
                />
              )}
              {item.expandable && !item.selected && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-auto p-0 w-4 h-4"
                >
                  <ChevronRightIcon className="w-4 h-4" />
                </Button>
              )}
            </div>

            <Button
              variant="ghost"
              className="h-auto flex-1 justify-start gap-1 px-1 py-0"
            >
              <item.icon className="w-5 h-5" />
              <span className="font-14-regular font-[number:var(--14-regular-font-weight)] text-[#1c1c1c] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)]">
                {item.label}
              </span>
            </Button>
          </div>
        ))}
      </div>

      {/* Pages Section */}
      <div className="flex flex-col items-start gap-1 pb-3 w-full translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
        <div className="px-3 py-1 w-full rounded-lg">
          <div className="font-14-regular font-[number:var(--14-regular-font-weight)] text-[#1c1c1c66] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)]">
            Pages
          </div>
        </div>

        {navigationData.pages.map((item) => (
          <Collapsible
            key={item.label}
            open={expandedItems[item.label]}
            onOpenChange={() => toggleExpanded(item.label)}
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
                      {expandedItems[item.label] ? (
                        <ChevronDownIcon className="w-4 h-4" />
                      ) : (
                        <ChevronRightIcon className="w-4 h-4" />
                      )}
                    </Button>
                  </CollapsibleTrigger>
                )}
              </div>

              <Button
                variant="ghost"
                className="h-auto flex-1 justify-start gap-1 px-1 py-0"
              >
                <item.icon className="w-5 h-5" />
                <span className="font-14-regular font-[number:var(--14-regular-font-weight)] text-[#1c1c1c] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)]">
                  {item.label}
                </span>
              </Button>
            </div>

            {item.subItems && (
              <CollapsibleContent className="space-y-0">
                {item.subItems.map((subItem) => (
                  <Button
                    key={subItem.label}
                    variant="ghost"
                    className="h-auto w-full justify-start gap-1 pl-8 pr-2 py-1 rounded-lg"
                  >
                    <span className="font-14-regular font-[number:var(--14-regular-font-weight)] text-[#1c1c1c] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)]">
                      {subItem.label}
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
