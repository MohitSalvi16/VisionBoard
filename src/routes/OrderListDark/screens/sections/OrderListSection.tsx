import {
  ArrowUpDownIcon,
  CalendarIcon,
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
} from "../../components/ui/avatar";
import { Button } from "../../components/ui/button";
import { Checkbox } from "../../components/ui/checkbox";
import { Input } from "../../components/ui/input";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "../../components/ui/pagination";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";

const orderData = [
  {
    id: "#CM9801",
    user: {
      name: "Natali Craig",
      avatar: "https://c.animaapp.com/mftv9u97GvE9js/img/female15-1.png",
    },
    project: "Landing Page",
    address: "Meadow Lane Oakland",
    date: "Just now",
    status: { label: "In Progress", color: "text-[#8a8cd9]" },
    selected: false,
    highlighted: false,
  },
  {
    id: "#CM9802",
    user: {
      name: "Kate Morrison",
      avatar: "https://c.animaapp.com/mftv9u97GvE9js/img/female09-1.png",
    },
    project: "CRM Admin pages",
    address: "Larry San Francisco",
    date: "A minute ago",
    status: { label: "Complete", color: "text-[#4aa785]" },
    selected: false,
    highlighted: false,
  },
  {
    id: "#CM9803",
    user: {
      name: "Drew Cano",
      avatar: "https://c.animaapp.com/mftv9u97GvE9js/img/male08-1.png",
    },
    project: "Client Project",
    address: "Bagwell Avenue Ocala",
    date: "1 hour ago",
    status: { label: "Pending", color: "text-[#59a8d4]" },
    selected: false,
    highlighted: false,
  },
  {
    id: "#CM9804",
    user: {
      name: "Orlando Diggs",
      avatar: "https://c.animaapp.com/mftv9u97GvE9js/img/male06-1.png",
    },
    project: "Admin Dashboard",
    address: "Washburn Baton Rouge",
    date: "Yesterday",
    status: { label: "Approved", color: "text-[#ffc554]" },
    selected: false,
    highlighted: false,
  },
  {
    id: "#CM9805",
    user: {
      name: "Andi Lane",
      avatar: "https://c.animaapp.com/mftv9u97GvE9js/img/female08-1.png",
    },
    project: "App Landing Page",
    address: "Nest Lane Olivette",
    date: "Feb 2, 2023",
    status: { label: "Rejected", color: "text-[#ffffff66]" },
    selected: true,
    highlighted: true,
  },
  {
    id: "#CM9801",
    user: {
      name: "Natali Craig",
      avatar: "https://c.animaapp.com/mftv9u97GvE9js/img/female15-1.png",
    },
    project: "Landing Page",
    address: "Meadow Lane Oakland",
    date: "Just now",
    status: { label: "In Progress", color: "text-[#8a8cd9]" },
    selected: false,
    highlighted: false,
  },
  {
    id: "#CM9802",
    user: {
      name: "Kate Morrison",
      avatar: "https://c.animaapp.com/mftv9u97GvE9js/img/female09-1.png",
    },
    project: "CRM Admin pages",
    address: "Larry San Francisco",
    date: "A minute ago",
    status: { label: "Complete", color: "text-[#4aa785]" },
    selected: false,
    highlighted: false,
  },
  {
    id: "#CM9803",
    user: {
      name: "Drew Cano",
      avatar: "https://c.animaapp.com/mftv9u97GvE9js/img/male08-1.png",
    },
    project: "Client Project",
    address: "Bagwell Avenue Ocala",
    date: "1 hour ago",
    status: { label: "Pending", color: "text-[#59a8d4]" },
    selected: false,
    highlighted: false,
  },
  {
    id: "#CM9804",
    user: {
      name: "Orlando Diggs",
      avatar: "https://c.animaapp.com/mftv9u97GvE9js/img/male06-1.png",
    },
    project: "Admin Dashboard",
    address: "Washburn Baton Rouge",
    date: "Yesterday",
    status: { label: "Approved", color: "text-[#ffc554]" },
    selected: false,
    highlighted: false,
  },
  {
    id: "#CM9805",
    user: {
      name: "Andi Lane",
      avatar: "https://c.animaapp.com/mftv9u97GvE9js/img/female08-1.png",
    },
    project: "App Landing Page",
    address: "Nest Lane Olivette",
    date: "Feb 2, 2023",
    status: { label: "Rejected", color: "text-[#ffffff66]" },
    selected: false,
    highlighted: false,
  },
];

const paginationPages = [1, 2, 3, 4, 5];

export const OrderListSection = (): JSX.Element => {
  return (
    <section className="flex flex-col w-full items-end gap-3 relative">
      <div className="gap-4 p-2 self-stretch w-full bg-[#ffffff0d] rounded-lg flex flex-wrap items-center relative">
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

        <div className="inline-flex flex-wrap items-center gap-2 px-2 py-1 relative bg-[#1c1c1c66] rounded-lg border border-solid border-[#ffffff1a]">
          <div className="flex w-[116px] gap-1 flex-wrap items-center relative rounded-lg">
            <SearchIcon className="w-4 h-4 text-[#ffffff33]" />
            <Input
              placeholder="Search"
              className="flex-1 bg-transparent border-0 text-[#ffffff33] placeholder:text-[#ffffff33] font-12-regular text-[length:var(--12-regular-font-size)] p-0 h-auto focus-visible:ring-0"
            />
          </div>
          <div className="inline-flex flex-col items-start justify-center relative opacity-0">
            <div className="relative self-stretch mt-[-1.00px] font-12-regular font-[number:var(--12-regular-font-weight)] text-[#ffffff33] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
              ⌘/
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-start relative self-stretch w-full">
        <Table className="w-full">
          <TableHeader>
            <TableRow className="border-b border-[#ffffff33] hover:bg-transparent">
              <TableHead className="w-6 h-10 p-0">
                <div className="flex w-6 min-h-10 items-center justify-center px-0 py-2">
                  <Checkbox className="w-4 h-4" />
                </div>
              </TableHead>
              <TableHead className="min-w-20 max-w-[220px] h-10 px-3 py-2 text-[#ffffff66] font-12-regular font-[number:var(--12-regular-font-weight)] text-[length:var(--12-regular-font-size)]">
                Order ID
              </TableHead>
              <TableHead className="min-w-20 max-w-[220px] h-10 px-3 py-2 text-[#ffffff66] font-12-regular font-[number:var(--12-regular-font-weight)] text-[length:var(--12-regular-font-size)]">
                User
              </TableHead>
              <TableHead className="min-w-[88px] max-w-60 h-10 px-3 py-2 text-[#ffffff66] font-12-regular font-[number:var(--12-regular-font-weight)] text-[length:var(--12-regular-font-size)]">
                Project
              </TableHead>
              <TableHead className="max-w-[400px] w-[270px] h-10 px-3 py-2 text-[#ffffff66] font-12-regular font-[number:var(--12-regular-font-weight)] text-[length:var(--12-regular-font-size)]">
                Address
              </TableHead>
              <TableHead className="max-w-60 w-[191px] h-10 px-3 py-2 text-[#ffffff66] font-12-regular font-[number:var(--12-regular-font-weight)] text-[length:var(--12-regular-font-size)]">
                Date
              </TableHead>
              <TableHead className="max-w-[220px] w-[110px] h-10 px-3 py-2 text-[#ffffff66] font-12-regular font-[number:var(--12-regular-font-weight)] text-[length:var(--12-regular-font-size)]">
                Status
              </TableHead>
              <TableHead className="w-12 h-10 px-3 py-2"></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {orderData.map((order, index) => (
              <TableRow
                key={`${order.id}-${index}`}
                className={`border-b border-[#ffffff1a] hover:bg-transparent ${order.highlighted ? "bg-[#ffffff0d]" : ""}`}
              >
                <TableCell className="w-6 h-10 p-0">
                  <div className="flex w-6 min-h-10 items-center justify-center px-0 py-2">
                    <Checkbox className="w-4 h-4" checked={order.selected} />
                  </div>
                </TableCell>
                <TableCell className="min-w-20 max-w-[220px] min-h-10 px-3 py-2">
                  <div className="relative self-stretch font-12-regular font-[number:var(--12-regular-font-weight)] text-white text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                    {order.id}
                  </div>
                </TableCell>
                <TableCell className="min-w-20 max-w-[220px] min-h-10 px-3 py-2">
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
                    <div className="relative self-stretch font-12-regular font-[number:var(--12-regular-font-weight)] text-white text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                      {order.user.name}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="min-w-[88px] max-w-60 min-h-10 px-3 py-2">
                  <div className="relative self-stretch font-12-regular font-[number:var(--12-regular-font-weight)] text-white text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                    {order.project}
                  </div>
                </TableCell>
                <TableCell className="max-w-[400px] w-[270px] min-h-10 px-3 py-2">
                  <div className="flex gap-1 items-center">
                    <div className="relative self-stretch font-12-regular font-[number:var(--12-regular-font-weight)] text-white text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] whitespace-nowrap [font-style:var(--12-regular-font-style)]">
                      {order.address}
                    </div>
                    {order.highlighted && <CopyIcon className="w-4 h-4" />}
                  </div>
                </TableCell>
                <TableCell className="max-w-60 w-[191px] min-h-10 px-3 py-2">
                  <div className="flex gap-1 items-center">
                    <CalendarIcon className="w-4 h-4" />
                    <div className="relative self-stretch font-12-regular font-[number:var(--12-regular-font-weight)] text-white text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                      {order.date}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="max-w-[220px] w-[110px] min-h-10 pl-2 pr-3 py-2">
                  <div className="flex items-center gap-1">
                    <img
                      className="w-4 h-4"
                      alt="Dot"
                      src="https://c.animaapp.com/mftv9u97GvE9js/img/dot.svg"
                    />
                    <div
                      className={`relative font-12-regular font-[number:var(--12-regular-font-weight)] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] whitespace-nowrap [font-style:var(--12-regular-font-style)] ${order.status.color}`}
                    >
                      {order.status.label}
                    </div>
                  </div>
                </TableCell>
                <TableCell className="w-12 h-10 px-3 py-2">
                  {order.highlighted && (
                    <Button variant="ghost" size="sm" className="h-auto p-1">
                      <MoreVerticalIcon className="w-4 h-4" />
                    </Button>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      <Pagination className="inline-flex flex-wrap items-center gap-2 relative rounded-lg">
        <PaginationContent className="flex items-center gap-2">
          <PaginationPrevious className="p-1 h-auto">
            <img
              className="w-5 h-5"
              alt="Arrow line left"
              src="https://c.animaapp.com/mftv9u97GvE9js/img/arrowlineleft.svg"
            />
          </PaginationPrevious>
          {paginationPages.map((page, index) => (
            <PaginationItem key={page}>
              <PaginationLink
                className={`w-7 px-2 py-1 h-auto ${index === 0 ? "bg-[#ffffff1a]" : ""} text-white font-14-regular font-[number:var(--14-regular-font-weight)] text-[length:var(--14-regular-font-size)]`}
              >
                {page}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationNext className="p-1 h-auto">
            <img
              className="w-5 h-5"
              alt="Arrow line right"
              src="https://c.animaapp.com/mftv9u97GvE9js/img/arrowlineright.svg"
            />
          </PaginationNext>
        </PaginationContent>
      </Pagination>
    </section>
  );
};
