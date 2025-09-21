import {
  ArrowUpDownIcon,
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CopyIcon,
  FilterIcon,
  MoreVerticalIcon,
  PlusIcon,
  SearchIcon,
} from "lucide-react";
import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Button } from "../../../../components/ui/button";
import { Checkbox } from "../../../../components/ui/checkbox";
import { Input } from "../../../../components/ui/input";

const orderData = [
  {
    id: "#CM9801",
    user: {
      name: "Natali Craig",
      avatar: "https://c.animaapp.com/mftv2sjbrBerYX/img/female15-1.png",
    },
    project: "Landing Page",
    address: "Meadow Lane Oakland",
    date: "Just now",
    status: { label: "In Progress", color: "#8a8cd9" },
    selected: true,
    highlighted: false,
  },
  {
    id: "#CM9802",
    user: {
      name: "Kate Morrison",
      avatar: "https://c.animaapp.com/mftv2sjbrBerYX/img/female09-1.png",
    },
    project: "CRM Admin pages",
    address: "Larry San Francisco",
    date: "A minute ago",
    status: { label: "Complete", color: "#4aa785" },
    selected: false,
    highlighted: false,
  },
  {
    id: "#CM9803",
    user: {
      name: "Drew Cano",
      avatar: "https://c.animaapp.com/mftv2sjbrBerYX/img/male08-1.png",
    },
    project: "Client Project",
    address: "Bagwell Avenue Ocala",
    date: "1 hour ago",
    status: { label: "Pending", color: "#59a8d4" },
    selected: false,
    highlighted: false,
  },
  {
    id: "#CM9804",
    user: {
      name: "Orlando Diggs",
      avatar: "https://c.animaapp.com/mftv2sjbrBerYX/img/male06-1.png",
    },
    project: "Admin Dashboard",
    address: "Washburn Baton Rouge",
    date: "Yesterday",
    status: { label: "Approved", color: "#ffc554" },
    selected: false,
    highlighted: false,
  },
  {
    id: "#CM9805",
    user: {
      name: "Andi Lane",
      avatar: "https://c.animaapp.com/mftv2sjbrBerYX/img/female08-1.png",
    },
    project: "App Landing Page",
    address: "Nest Lane Olivette",
    date: "Feb 2, 2023",
    status: { label: "Rejected", color: "#1c1c1c66" },
    selected: true,
    highlighted: true,
    showCopyIcon: true,
  },
  {
    id: "#CM9801",
    user: {
      name: "Natali Craig",
      avatar: "https://c.animaapp.com/mftv2sjbrBerYX/img/female15-1.png",
    },
    project: "Landing Page",
    address: "Meadow Lane Oakland",
    date: "Just now",
    status: { label: "In Progress", color: "#8a8cd9" },
    selected: false,
    highlighted: false,
  },
  {
    id: "#CM9802",
    user: {
      name: "Kate Morrison",
      avatar: "https://c.animaapp.com/mftv2sjbrBerYX/img/female09-1.png",
    },
    project: "CRM Admin pages",
    address: "Larry San Francisco",
    date: "A minute ago",
    status: { label: "Complete", color: "#4aa785" },
    selected: false,
    highlighted: false,
  },
  {
    id: "#CM9803",
    user: {
      name: "Drew Cano",
      avatar: "https://c.animaapp.com/mftv2sjbrBerYX/img/male08-1.png",
    },
    project: "Client Project",
    address: "Bagwell Avenue Ocala",
    date: "1 hour ago",
    status: { label: "Pending", color: "#59a8d4" },
    selected: false,
    highlighted: false,
  },
  {
    id: "#CM9804",
    user: {
      name: "Orlando Diggs",
      avatar: "https://c.animaapp.com/mftv2sjbrBerYX/img/male06-1.png",
    },
    project: "Admin Dashboard",
    address: "Washburn Baton Rouge",
    date: "Yesterday",
    status: { label: "Approved", color: "#ffc554" },
    selected: false,
    highlighted: false,
  },
  {
    id: "#CM9805",
    user: {
      name: "Andi Lane",
      avatar: "https://c.animaapp.com/mftv2sjbrBerYX/img/female08-1.png",
    },
    project: "App Landing Page",
    address: "Nest Lane Olivette",
    date: "Feb 2, 2023",
    status: { label: "Rejected", color: "#1c1c1c66" },
    selected: false,
    highlighted: false,
  },
];

const paginationNumbers = [1, 2, 3, 4, 5];

export const OrderListSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-end gap-3 relative p-6">
      <div className="gap-4 p-2 self-stretch w-full bg-[#f7f9fb] rounded-lg flex flex-wrap items-center relative">
        <div className="flex flex-wrap items-center gap-2 relative flex-1 grow rounded-lg">
          <Button variant="ghost" size="sm" className="h-auto p-1">
            <PlusIcon className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="h-auto p-1">
            <FilterIcon className="w-5 h-5" />
          </Button>
          <Button variant="ghost" size="sm" className="h-auto p-1">
            <ArrowUpDownIcon className="w-5 h-5" />
          </Button>
        </div>

        <div className="inline-flex flex-wrap items-center gap-2 px-2 py-1 relative bg-[#ffffff66] rounded-lg border border-solid border-[#1c1c1c1a]">
          <div className="flex w-[116px] gap-1 flex-wrap items-center relative rounded-lg">
            <SearchIcon className="w-4 h-4 text-[#1c1c1c33]" />
            <Input
              placeholder="Search"
              className="flex-1 border-0 bg-transparent p-0 text-sm text-[#1c1c1c33] placeholder:text-[#1c1c1c33] focus-visible:ring-0"
            />
          </div>
          <div className="inline-flex flex-col items-start justify-center relative opacity-0">
            <div className="relative self-stretch mt-[-1.00px] font-12-regular font-[number:var(--12-regular-font-weight)] text-[#1c1c1c33] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
              ⌘/
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-start relative self-stretch w-full">
        <div className="relative w-full overflow-auto">
          <table className="w-full caption-bottom text-sm">
            <thead className="[&_tr]:border-b">
              <tr className="border-b border-[#1c1c1c33]">
                <th className="w-6 px-0 py-2 text-left align-middle font-medium text-muted-foreground">
                  <div className="flex w-6 min-h-10 items-center justify-center px-0 py-2">
                    <Checkbox className="w-4 h-4" />
                  </div>
                </th>
                <th className="min-w-20 max-w-[220px] px-3 py-2 text-left align-middle font-medium text-muted-foreground">
                  <div className="font-12-regular font-[number:var(--12-regular-font-weight)] text-[#1c1c1c66] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                    Order ID
                  </div>
                </th>
                <th className="px-3 py-2 text-left align-middle font-medium text-muted-foreground">
                  <div className="font-12-regular font-[number:var(--12-regular-font-weight)] text-[#1c1c1c66] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                    User
                  </div>
                </th>
                <th className="min-w-[88px] max-w-60 px-3 py-2 text-left align-middle font-medium text-muted-foreground">
                  <div className="font-12-regular font-[number:var(--12-regular-font-weight)] text-[#1c1c1c66] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                    Project
                  </div>
                </th>
                <th className="max-w-[400px] w-[270px] px-3 py-2 text-left align-middle font-medium text-muted-foreground">
                  <div className="font-12-regular font-[number:var(--12-regular-font-weight)] text-[#1c1c1c66] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                    Address
                  </div>
                </th>
                <th className="max-w-60 w-[191px] px-3 py-2 text-left align-middle font-medium text-muted-foreground">
                  <div className="font-12-regular font-[number:var(--12-regular-font-weight)] text-[#1c1c1c66] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                    Date
                  </div>
                </th>
                <th className="max-w-[220px] w-[110px] px-3 py-2 text-left align-middle font-medium text-muted-foreground">
                  <div className="font-12-regular font-[number:var(--12-regular-font-weight)] text-[#1c1c1c66] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                    Status
                  </div>
                </th>
                <th className="w-12 px-3 py-2"></th>
              </tr>
            </thead>
            <tbody className="[&_tr:last-child]:border-0">
              {orderData.map((order, index) => (
                <tr
                  key={`${order.id}-${index}`}
                  className={`border-b border-[#1c1c1c0d] transition-colors hover:bg-muted/50 ${order.highlighted ? "bg-[#f7f9fb]" : ""}`}
                >
                  <td className="w-6 px-0 py-2 align-middle">
                    <div className="flex w-6 min-h-10 items-center justify-center px-0 py-2">
                      <Checkbox checked={order.selected} className="w-4 h-4" />
                    </div>
                  </td>
                  <td className="min-w-20 max-w-[220px] px-3 py-2 align-middle">
                    <div className="font-12-regular font-[number:var(--12-regular-font-weight)] text-[#1c1c1c] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                      {order.id}
                    </div>
                  </td>
                  <td className="px-3 py-2 align-middle">
                    <div className="flex gap-2 items-center">
                      <Avatar className="w-6 h-6">
                        <AvatarImage src={order.user.avatar} />
                        <AvatarFallback>
                          {order.user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div className="font-12-regular font-[number:var(--12-regular-font-weight)] text-[#1c1c1c] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                        {order.user.name}
                      </div>
                    </div>
                  </td>
                  <td className="min-w-[88px] max-w-60 px-3 py-2 align-middle">
                    <div className="font-12-regular font-[number:var(--12-regular-font-weight)] text-[#1c1c1c] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                      {order.project}
                    </div>
                  </td>
                  <td className="max-w-[400px] w-[270px] px-3 py-2 align-middle">
                    <div className="flex gap-1 items-center">
                      <div className="font-12-regular font-[number:var(--12-regular-font-weight)] text-[#1c1c1c] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] whitespace-nowrap [font-style:var(--12-regular-font-style)]">
                        {order.address}
                      </div>
                      {order.showCopyIcon && <CopyIcon className="w-4 h-4" />}
                    </div>
                  </td>
                  <td className="max-w-60 w-[191px] px-3 py-2 align-middle">
                    <div className="flex gap-1 items-center">
                      <CalendarIcon className="w-4 h-4" />
                      <div className="font-12-regular font-[number:var(--12-regular-font-weight)] text-[#1c1c1c] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                        {order.date}
                      </div>
                    </div>
                  </td>
                  <td className="max-w-[220px] w-[110px] pl-2 pr-3 py-2 align-middle">
                    <div className="flex items-center gap-1">
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: order.status.color }}
                      />
                      <div
                        className="font-12-regular font-[number:var(--12-regular-font-weight)] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] whitespace-nowrap [font-style:var(--12-regular-font-style)]"
                        style={{ color: order.status.color }}
                      >
                        {order.status.label}
                      </div>
                    </div>
                  </td>
                  <td className="w-12 px-3 py-2 align-middle">
                    {order.highlighted && (
                      <Button variant="ghost" size="sm" className="h-auto p-1">
                        <MoreVerticalIcon className="w-4 h-4" />
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <nav className="inline-flex flex-wrap items-center gap-2 relative rounded-lg mx-auto flex w-full justify-center">
        <ul className="flex flex-row items-center gap-1">
          <li>
            <a className="h-auto p-1 flex items-center justify-center gap-1 rounded-lg gap-1 pl-2.5 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">
              <img
                className="w-5 h-5"
                alt="Arrow line left"
                src="https://c.animaapp.com/mftv2sjbrBerYX/img/arrowlineleft.svg"
              />
              <span>Previous</span>
            </a>
          </li>
          {paginationNumbers.map((number) => (
            <li key={number}>
              <a
                className={`w-7 px-2 py-1 flex items-center justify-center gap-1 rounded-lg font-14-regular font-[number:var(--14-regular-font-weight)] text-[#1c1c1c] text-[length:var(--14-regular-font-size)] text-center tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)] inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 h-9 w-9 ${number === 1 ? "bg-[#1c1c1c0d] border border-input bg-background shadow-sm hover:bg-accent hover:text-accent-foreground" : "hover:bg-accent hover:text-accent-foreground"}`}
              >
                {number}
              </a>
            </li>
          ))}
          <li>
            <a className="h-auto p-1 flex items-center justify-center gap-1 rounded-lg gap-1 pr-2.5 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:bg-accent hover:text-accent-foreground h-9 px-4 py-2">
              <span>Next</span>
              <img
                className="w-5 h-5"
                alt="Arrow line right"
                src="https://c.animaapp.com/mftv2sjbrBerYX/img/arrowlineright.svg"
              />
            </a>
          </li>
        </ul>
      </nav>
    </section>
  );
};
