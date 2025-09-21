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

const quickNavItems = [
  {
    icon: "dot",
    label: "Overview",
    src: "https://c.animaapp.com/mfttkhc4ZcEaV6/img/dot.svg"
  },
  {
    icon: "dot", 
    label: "Projects",
    src: "https://c.animaapp.com/mfttkhc4ZcEaV6/img/dot.svg"
  }
];

const dashboardItems = [
  {
    icon: PieChartIcon,
    label: "Default",
    isSelected: true,
    hasSubmenu: false
  },
  {
    icon: ShoppingBagIcon,
    label: "eCommerce", 
    isSelected: false,
    hasSubmenu: true
  },
  {
    icon: FolderOpenIcon,
    label: "Projects",
    isSelected: false,
    hasSubmenu: true
  },
  {
    icon: BookOpenIcon,
    label: "Online Courses",
    isSelected: false,
    hasSubmenu: true
  }
];

const pageItems = [
  {
    icon: UserIcon,
    label: "UserIcon Profile",
    isExpanded: true,
    hasSubmenu: true,
    subItems: [
      { label: "Overview" },
      { label: "Projects" },
      { label: "Campaigns" },
      { label: "Documents" },
      { label: "Followers" }
    ]
  },
  {
    icon: CreditCardIcon,
    label: "Account",
    isExpanded: false,
    hasSubmenu: true
  },
  {
    icon: UsersIcon,
    label: "Corporate",
    isExpanded: false,
    hasSubmenu: true
  },
  {
    icon: NotebookIcon,
    label: "Blog",
    isExpanded: false,
    hasSubmenu: true
  },
  {
    icon: MessageCircleIcon,
    label: "Social",
    isExpanded: false,
    hasSubmenu: true
  }
];

export const NavigationSection = (): JSX.Element => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Favorites");
  const [expandedPages, setExpandedPages] = useState<string[]>(["UserIcon Profile"]);

  const togglePageExpansion = (label: string) => {
    setExpandedPages(prev =>
      prev.includes(label) 
        ? prev.filter(item => item !== label)
        : [...prev, label]
    );
  };

  const handleProjectsClick = () => {
    navigate("/orders");
  };

  return (
    <nav className="flex flex-col w-[280px] h-full items-center gap-4 px-4 py-5 border-r border-[#ffffff1a] translate-y-[-1rem] animate-fade-in opacity-0">
      <div className="flex items-center gap-2 p-1 w-full rounded-lg mb-4">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-cover bg-center bg-[url(https://c.animaapp.com/mfttkhc4ZcEaV6/img/byewind.png)]" />
          <span className="font-14-regular font-[number:var(--14-regular-font-weight)] text-white text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
            ByeWind
          </span>
        </div>
      </div>

      <div className="flex flex-col items-start gap-1 pb-3 w-full translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <div className="flex items-center gap-2 w-full rounded-lg">
          <Button
            variant="ghost"
            size="sm"
            className={`h-auto px-2 py-1 font-14-regular font-[number:var(--14-regular-font-weight)] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)] ${
              activeTab === "Favorites" ? "text-[#ffffff66]" : "text-[#ffffff33]"
            }`}
            onClick={() => setActiveTab("Favorites")}
          >
            Favorites
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className={`h-auto px-2 py-1 font-14-regular font-[number:var(--14-regular-font-weight)] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)] ${
              activeTab === "Recently" ? "text-[#ffffff66]" : "text-[#ffffff33]"
            }`}
            onClick={() => setActiveTab("Recently")}
          >
            Recently
          </Button>
        </div>

        {quickNavItems.map((item, index) => (
          <Button
            key={`quick-nav-${index}`}
            variant="ghost"
            className="h-auto flex items-center gap-1 px-2 py-1 w-full justify-start rounded-lg"
            onClick={item.label === "Projects" ? handleProjectsClick : undefined}
          >
            <img
              className="w-4 h-4"
              alt="Dot"
              src={item.src}
            />
            <span className="font-14-regular font-[number:var(--14-regular-font-weight)] text-white text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
              {item.label}
            </span>
          </Button>
        ))}
      </div>

      <div className="flex flex-col items-start gap-1 pb-3 w-full translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
        <div className="px-3 py-1 w-full rounded-lg">
          <span className="font-14-regular font-[number:var(--14-regular-font-weight)] text-[#ffffff66] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
            Dashboards
          </span>
        </div>

        {dashboardItems.map((item, index) => (
          <Button
            key={`dashboard-${index}`}
            variant="ghost"
            className={`h-auto flex items-center gap-1 px-0 pr-2 py-1 w-full justify-start rounded-lg ${
              item.isSelected ? "bg-[#ffffff1a]" : ""
            }`}
          >
            <div className="flex items-center gap-0 -ml-3">
              {item.isSelected ? (
                <img
                  className="w-5 h-5"
                  alt="Selected"
                  src="https://c.animaapp.com/mfttkhc4ZcEaV6/img/selected.svg"
                />
              ) : (
                <div className="w-5 h-5" />
              )}
              {item.hasSubmenu && !item.isSelected && (
                <ChevronRightIcon className="w-4 h-4 text-[#ffffff66]" />
              )}
            </div>
            <item.icon className="w-5 h-5 text-white" />
            <span className="font-14-regular font-[number:var(--14-regular-font-weight)] text-white text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
              {item.label}
            </span>
          </Button>
        ))}
      </div>

      <div className="flex flex-col items-start gap-1 pb-3 w-full translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
        <div className="px-3 py-1 w-full rounded-lg">
          <span className="font-14-regular font-[number:var(--14-regular-font-weight)] text-[#ffffff66] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
            Pages
          </span>
        </div>

        {pageItems.map((item, index) => (
          <Collapsible
            key={`page-${index}`}
            open={expandedPages.includes(item.label)}
            onOpenChange={() => togglePageExpansion(item.label)}
          >
            <CollapsibleTrigger asChild>
              <Button
                variant="ghost"
                className="h-auto flex items-center gap-1 px-0 pr-2 py-1 w-full justify-start rounded-lg"
              >
                <div className="flex items-center gap-0 -ml-3">
                  <div className="w-5 h-5" />
                  {item.hasSubmenu && (
                    expandedPages.includes(item.label) ? (
                      <ChevronDownIcon className="w-4 h-4 text-[#ffffff66]" />
                    ) : (
                      <ChevronRightIcon className="w-4 h-4 text-[#ffffff66]" />
                    )
                  )}
                </div>
                <item.icon className="w-5 h-5 text-white" />
                <span className="font-14-regular font-[number:var(--14-regular-font-weight)] text-white text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
                  {item.label}
                </span>
              </Button>
            </CollapsibleTrigger>
            {item.subItems && (
              <CollapsibleContent className="ml-6 space-y-0">
                {item.subItems.map((subItem, subIndex) => (
                  <Button
                    key={`sub-${index}-${subIndex}`}
                    variant="ghost"
                    className="h-auto flex items-center gap-1 px-2 py-1 w-full justify-start rounded-lg"
                  >
                    <span className="font-14-regular font-[number:var(--14-regular-font-weight)] text-white text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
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
