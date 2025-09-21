import { TrendingDownIcon, TrendingUpIcon } from "lucide-react";
import React from "react";
import { Card, CardContent } from "../../../../components/ui/card";

const metricsData = [
  {
    title: "Customers",
    value: "3,781",
    change: "+11.01%",
    isPositive: true,
    bgColor: "bg-[#e3f5ff]",
    textColor: "text-black-100",
  },
  {
    title: "Orders",
    value: "1,219",
    change: "-0.03%",
    isPositive: false,
    bgColor: "bg-[#ffffff0d]",
    textColor: "text-white",
  },
  {
    title: "Revenue",
    value: "$695",
    change: "+15.03%",
    isPositive: true,
    bgColor: "bg-[#ffffff0d]",
    textColor: "text-white",
  },
  {
    title: "Growth",
    value: "30.1%",
    change: "+6.08%",
    isPositive: true,
    bgColor: "bg-[#e5ecf6]",
    textColor: "text-black-100",
  },
];

const yAxisLabels = ["30M", "20M", "10M", "0"];
const xAxisLabels = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];

const chartBars = [
  { paddingTop: "pt-[50px]" },
  { paddingTop: "pt-[30px]" },
  { paddingTop: "pt-[45px]" },
  { paddingTop: "pt-5" },
  { paddingTop: "pt-[60px]" },
  { paddingTop: "pt-[30px]" },
];

const locationData = [
  { name: "New York", value: "72K", paddingRight: "pr-10" },
  { name: "San Francisco", value: "39K", paddingRight: "pr-[90px]" },
  { name: "Sydney", value: "25K", paddingRight: "pr-20" },
  { name: "Singapore", value: "61K", paddingRight: "pr-[60px]" },
];

const productData = [
  {
    name: "ASOS Ridley High Waist",
    price: "$79.49",
    quantity: "82",
    amount: "$6,518.18",
  },
  {
    name: "Marco Lightweight Shirt",
    price: "$128.50",
    quantity: "37",
    amount: "$4,754.50",
  },
  {
    name: "Half Sleeve  Shirt",
    price: "$39.99",
    quantity: "64",
    amount: "$2,559.36",
  },
  {
    name: "Lightweight Jacket",
    price: "$20.00",
    quantity: "184",
    amount: "$3,680.00",
  },
  { name: "Marco Shoes", price: "$79.49", quantity: "64", amount: "$1,965.81" },
];

const salesData = [
  { label: "Direct", value: "$300.56" },
  { label: "Affilliate", value: "$135.18" },
  { label: "Sponsored", value: "$154.02" },
  { label: "E-mail", value: "$48.96" },
];

export const MainContentSection = (): JSX.Element => {
  return (
    <section className="flex flex-wrap w-full items-start gap-6 relative">
      <div className="flex flex-col items-start gap-6 relative flex-1 grow">
        <div className="flex flex-wrap items-start gap-6 relative w-full">
          {metricsData.map((metric, index) => (
            <Card
              key={metric.title}
              className={`min-w-[200px] flex-1 grow ${metric.bgColor} border-0 rounded-2xl translate-y-[-1rem] animate-fade-in opacity-0 hover:bg-opacity-80 transition-colors cursor-pointer`}
              style={
                { "--animation-delay": `${index * 100}ms` } as React.CSSProperties
              }
            >
              <CardContent className="gap-2 p-6 flex flex-col items-start">
                <div className="flex-wrap items-center gap-2 flex-[0_0_auto] flex relative self-stretch w-full rounded-lg">
                  <div className="flex flex-col items-start justify-center relative flex-1 grow rounded-lg">
                    <div
                      className={`relative self-stretch mt-[-1.00px] font-14-semibold font-[number:var(--14-semibold-font-weight)] ${metric.textColor} text-[length:var(--14-semibold-font-size)] tracking-[var(--14-semibold-letter-spacing)] leading-[var(--14-semibold-line-height)] [font-style:var(--14-semibold-font-style)]`}
                    >
                      {metric.title}
                    </div>
                  </div>
                </div>

                <div className="flex-wrap items-center justify-between gap-2 flex-[0_0_auto] flex relative self-stretch w-full rounded-lg">
                  <div className="inline-flex flex-col items-start justify-center relative flex-[0_0_auto] rounded-lg">
                    <div
                      className={`relative self-stretch mt-[-1.00px] font-24-semibold font-[number:var(--24-semibold-font-weight)] ${metric.textColor} text-[length:var(--24-semibold-font-size)] tracking-[var(--24-semibold-letter-spacing)] leading-[var(--24-semibold-line-height)] [font-style:var(--24-semibold-font-style)]`}
                    >
                      {metric.value}
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1 flex-[0_0_auto] flex-wrap relative rounded-lg">
                    <div className="inline-flex flex-col items-start justify-center relative flex-[0_0_auto] rounded-lg">
                      <div
                        className={`relative self-stretch mt-[-1.00px] font-12-regular font-[number:var(--12-regular-font-weight)] ${metric.textColor} text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]`}
                      >
                        {metric.change}
                      </div>
                    </div>

                    <div className="inline-flex justify-center flex-[0_0_auto] rounded-lg items-center relative">
                      {metric.isPositive ? (
                        <TrendingUpIcon className={`relative w-4 h-4 ${metric.textColor}`} />
                      ) : (
                        <TrendingDownIcon className={`relative w-4 h-4 ${metric.textColor}`} />
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      <Card
        className="min-w-[400px] h-[252px] flex-1 grow bg-[#ffffff0d] border-0 rounded-2xl overflow-hidden translate-y-[-1rem] animate-fade-in opacity-0"
        style={{ "--animation-delay": "400ms" } as React.CSSProperties}
      >
        <CardContent className="items-start gap-4 flex flex-col p-6 relative h-full overflow-hidden">
          <div className="flex flex-col items-start justify-center relative self-stretch w-full flex-[0_0_auto] rounded-lg">
            <div className="relative self-stretch mt-[-1.00px] font-14-semibold font-[number:var(--14-semibold-font-weight)] text-white text-[length:var(--14-semibold-font-size)] tracking-[var(--14-semibold-letter-spacing)] leading-[var(--14-semibold-line-height)] [font-style:var(--14-semibold-font-style)]">
              Projections vs Actuals
            </div>
          </div>

          <div className="flex items-start gap-4 relative flex-1 self-stretch w-full grow">
            <div className="inline-flex flex-col items-end justify-between relative self-stretch flex-[0_0_auto]">
              {yAxisLabels.map((label, index) => (
                <div
                  key={index}
                  className="relative flex-1 self-stretch font-12-regular font-[number:var(--12-regular-font-weight)] text-[#ffffff66] text-[length:var(--12-regular-font-size)] text-right tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]"
                >
                  {label}
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start relative flex-1 self-stretch grow">
              <div className="flex flex-col items-start justify-between pt-4 pb-7 px-0 relative flex-1 self-stretch w-full grow">
                {Array.from({ length: 4 }).map((_, index) => (
                  <img
                    key={index}
                    className="relative self-stretch w-full h-px object-cover"
                    alt="Element"
                    src="https://c.animaapp.com/mfttkhc4ZcEaV6/img/1.svg"
                  />
                ))}
              </div>

              <div className="flex w-full items-center absolute left-0 bottom-0">
                {xAxisLabels.map((label, index) => (
                  <div
                    key={index}
                    className="relative flex items-center justify-center flex-1 mt-[-1.00px] font-12-regular font-[number:var(--12-regular-font-weight)] text-[#ffffff66] text-[length:var(--12-regular-font-size)] text-center tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]"
                  >
                    {label}
                  </div>
                ))}
              </div>

              <div className="flex w-full h-full items-end justify-between pt-0 pb-7 px-0 absolute top-0 left-0">
                {chartBars.map((bar, index) => (
                  <div
                    key={index}
                    className={`flex flex-col items-center justify-end ${bar.paddingTop} pb-0 px-4 relative flex-1 self-stretch grow group cursor-pointer`}
                  >
                    <div className="relative flex-1 self-stretch w-full grow">
                      <div className="absolute h-full top-0 left-[calc(50.00%_-_10px)] w-5 bg-[#a8c5da] rounded-[4px_4px_0px_0px] opacity-50 group-hover:opacity-70 transition-opacity" />
                      <div className="absolute h-[80.00%] top-[20.00%] left-[calc(50.00%_-_10px)] w-5 bg-[#a8c5da] group-hover:bg-[#58a6ff] transition-colors" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card
        className="min-w-[662px] h-[318px] flex-1 grow bg-[#ffffff0d] border-0 rounded-2xl overflow-hidden translate-y-[-1rem] animate-fade-in opacity-0"
        style={{ "--animation-delay": "500ms" } as React.CSSProperties}
      >
        <CardContent className="items-start gap-4 flex flex-col p-6 relative h-full overflow-hidden">
          <div className="inline-flex flex-wrap gap-4 items-center relative flex-[0_0_auto] rounded-lg">
            <div className="inline-flex flex-col items-start justify-center relative flex-[0_0_auto] rounded-lg">
              <div className="relative self-stretch mt-[-1.00px] font-14-semibold font-[number:var(--14-semibold-font-weight)] text-white text-[length:var(--14-semibold-font-size)] tracking-[var(--14-semibold-letter-spacing)] leading-[var(--14-semibold-line-height)] [font-style:var(--14-semibold-font-style)]">
                Revenue
              </div>
            </div>

            <div className="inline-flex flex-col items-start justify-center relative flex-[0_0_auto] rounded-lg">
              <div className="relative self-stretch mt-[-1.00px] font-14-regular font-[number:var(--14-regular-font-weight)] text-[#ffffff33] text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
                |
              </div>
            </div>

            <div className="inline-flex pl-1 pr-2 py-0.5 items-center relative flex-[0_0_auto] rounded-lg">
              <img
                className="relative w-4 h-4"
                alt="Dot"
                src="https://c.animaapp.com/mfttkhc4ZcEaV6/img/dot.svg"
              />

              <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-white text-xs tracking-[0] leading-3">
                <span className="leading-[18px]">Current Week&nbsp;&nbsp;</span>
                <span className="font-semibold leading-[18px]">$58,211</span>
              </div>
            </div>

            <div className="inline-flex pl-1 pr-2 py-0.5 items-center relative flex-[0_0_auto] rounded-lg">
              <img
                className="relative w-4 h-4"
                alt="Dot"
                src="https://c.animaapp.com/mfttkhc4ZcEaV6/img/dot.svg"
              />

              <div className="relative w-fit mt-[-1.00px] [font-family:'Inter',Helvetica] font-normal text-white text-xs tracking-[0] leading-3">
                <span className="leading-[18px]">
                  Previous Week&nbsp;&nbsp;
                </span>
                <span className="font-semibold leading-[18px]">$68,768</span>
              </div>
            </div>
          </div>

          <div className="flex items-start gap-4 relative flex-1 self-stretch w-full grow">
            <div className="inline-flex flex-col items-end justify-between relative self-stretch flex-[0_0_auto]">
              {yAxisLabels.map((label, index) => (
                <div
                  key={index}
                  className="relative flex-1 self-stretch font-12-regular font-[number:var(--12-regular-font-weight)] text-[#ffffff66] text-[length:var(--12-regular-font-size)] text-right tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]"
                >
                  {label}
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start relative flex-1 self-stretch grow">
              <div className="flex flex-col items-start justify-between pt-4 pb-7 px-0 relative flex-1 self-stretch w-full grow">
                {Array.from({ length: 4 }).map((_, index) => (
                  <img
                    key={index}
                    className="relative self-stretch w-full h-px object-cover"
                    alt="Element"
                    src="https://c.animaapp.com/mfttkhc4ZcEaV6/img/3-1.svg"
                  />
                ))}
              </div>

              <div className="flex w-full items-center absolute left-0 bottom-0">
                {xAxisLabels.map((label, index) => (
                  <div
                    key={index}
                    className="relative flex items-center justify-center flex-1 mt-[-1.00px] font-12-regular font-[number:var(--12-regular-font-weight)] text-[#ffffff66] text-[length:var(--12-regular-font-size)] text-center tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]"
                  >
                    {label}
                  </div>
                ))}
              </div>

              <div className="absolute w-full h-full top-0 left-0">
                <img
                  className="absolute w-[94.74%] h-[47.27%] top-[20.00%] left-[3.16%]"
                  alt="Frame"
                  src="https://c.animaapp.com/mfttkhc4ZcEaV6/img/frame.svg"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card
        className="min-w-[200px] max-w-[272px] flex-1 grow bg-[#ffffff0d] border-0 rounded-2xl overflow-hidden translate-y-[-1rem] animate-fade-in opacity-0"
        style={{ "--animation-delay": "600ms" } as React.CSSProperties}
      >
        <CardContent className="items-start gap-4 flex flex-col p-6 relative overflow-hidden">
          <div className="flex flex-col items-start justify-center relative self-stretch w-full flex-[0_0_auto] rounded-lg">
            <div className="relative self-stretch mt-[-1.00px] font-14-semibold font-[number:var(--14-semibold-font-weight)] text-white text-[length:var(--14-semibold-font-size)] tracking-[var(--14-semibold-letter-spacing)] leading-[var(--14-semibold-line-height)] [font-style:var(--14-semibold-font-style)]">
              Revenue by Location
            </div>
          </div>

          <div className="relative self-stretch w-full h-[82px]">
            <img
              className="absolute w-full h-full top-[-2.59%] left-[-2.68%]"
              alt="Map"
              src="https://c.animaapp.com/mfttkhc4ZcEaV6/img/map.svg"
            />

            <div className="absolute w-[5.26%] h-[9.76%] top-[31.71%] left-[10.53%] shadow-[0px_2px_2px_#0000001a]">
              <div className="relative w-[74.68%] h-[75.00%] top-[12.50%] left-[12.66%] bg-[#c6c7f8] rounded-[3.03px/3px] border border-solid border-white rotate-180" />
            </div>

            <div className="top-[37.80%] left-[24.34%] absolute w-[5.26%] h-[9.76%] shadow-[0px_2px_2px_#0000001a]">
              <div className="relative w-[74.68%] h-[75.00%] top-[12.50%] left-[12.66%] bg-[#c6c7f8] rounded-[3.03px/3px] border border-solid border-white rotate-180" />
            </div>

            <div className="top-[58.54%] left-[71.71%] absolute w-[5.26%] h-[9.76%] shadow-[0px_2px_2px_#0000001a]">
              <div className="relative w-[74.68%] h-[75.00%] top-[12.50%] left-[12.66%] bg-[#c6c7f8] rounded-[3.03px/3px] border border-solid border-white rotate-180" />
            </div>

            <div className="top-[75.61%] left-[82.89%] absolute w-[5.26%] h-[9.76%] shadow-[0px_2px_2px_#0000001a]">
              <div className="relative w-[74.68%] h-[75.00%] top-[12.50%] left-[12.66%] bg-[#c6c7f8] rounded-[3.03px/3px] border border-solid border-white rotate-180" />
            </div>
          </div>

          {locationData.map((location, index) => (
            <div
              key={index}
              className="flex-col h-[22px] items-start justify-center flex relative self-stretch w-full rounded-lg hover:bg-[#ffffff1a] transition-colors cursor-pointer p-1 -m-1"
            >
              <div className="flex flex-wrap h-5 items-center gap-[0px_0px] relative self-stretch w-full rounded-lg">
                <div className="relative flex-1 font-12-regular font-[number:var(--12-regular-font-weight)] text-white text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                  {location.name}
                </div>

                <div className="relative w-fit font-12-regular font-[number:var(--12-regular-font-weight)] text-white text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] whitespace-nowrap [font-style:var(--12-regular-font-style)]">
                  {location.value}
                </div>
              </div>

              <div
                className={`pl-0 ${location.paddingRight} py-0 flex items-start gap-2 relative flex-1 self-stretch w-full grow rounded-[80px] overflow-hidden bg-[linear-gradient(0deg,rgba(28,28,28,0.2)_0%,rgba(28,28,28,0.2)_100%),linear-gradient(0deg,rgba(28,28,28,0.4)_0%,rgba(28,28,28,0.4)_100%),linear-gradient(0deg,rgba(28,28,28,0.4)_0%,rgba(28,28,28,0.4)_100%),linear-gradient(0deg,rgba(168,197,218,1)_0%,rgba(168,197,218,1)_100%)]`}
              >
                <div className="relative flex-1 self-stretch grow bg-[#a8c5da] rounded-[80px] hover:bg-[#58a6ff] transition-colors" />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card
        className="min-w-[662px] flex-1 grow bg-[#ffffff0d] border-0 rounded-2xl overflow-hidden translate-y-[-1rem] animate-fade-in opacity-0"
        style={{ "--animation-delay": "700ms" } as React.CSSProperties}
      >
        <CardContent className="items-start gap-1 flex flex-col p-6 relative overflow-hidden">
          <div className="flex flex-col items-start justify-center relative self-stretch w-full flex-[0_0_auto] rounded-lg">
            <div className="relative self-stretch mt-[-1.00px] font-14-semibold font-[number:var(--14-semibold-font-weight)] text-white text-[length:var(--14-semibold-font-size)] tracking-[var(--14-semibold-letter-spacing)] leading-[var(--14-semibold-line-height)] [font-style:var(--14-semibold-font-style)]">
              Top Selling Products
            </div>
          </div>

          <div className="flex h-[264px] items-start relative self-stretch w-full">
            <div className="flex flex-col min-w-56 items-start relative flex-1 grow">
              <div className="flex flex-col h-10 items-start justify-center gap-1 pl-0 pr-3 py-2 relative self-stretch w-full border-b [border-bottom-style:solid] border-[#ffffff33]">
                <div className="relative self-stretch font-12-regular font-[number:var(--12-regular-font-weight)] text-[#ffffff66] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                  Name
                </div>
              </div>

              {productData.map((product, index) => (
                <div
                  key={index}
                  className="flex flex-col min-h-10 items-start justify-center pl-0 pr-3 py-2 relative self-stretch w-full flex-[0_0_auto] hover:bg-[#ffffff1a] transition-colors cursor-pointer"
                >
                  <div className="relative self-stretch font-12-regular font-[number:var(--12-regular-font-weight)] text-white text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                    {product.name}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start relative flex-1 grow">
              <div className="flex flex-col h-10 items-start justify-center gap-1 px-3 py-2 relative self-stretch w-full border-b [border-bottom-style:solid] border-[#ffffff33]">
                <div className="relative self-stretch font-12-regular font-[number:var(--12-regular-font-weight)] text-[#ffffff66] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                  Price
                </div>
              </div>

              {productData.map((product, index) => (
                <div
                  key={index}
                  className="flex flex-col min-h-10 items-start justify-center px-3 py-2 relative self-stretch w-full flex-[0_0_auto] hover:bg-[#ffffff1a] transition-colors cursor-pointer"
                >
                  <div className="relative self-stretch font-12-regular font-[number:var(--12-regular-font-weight)] text-white text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                    {product.price}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start relative flex-1 grow">
              <div className="flex flex-col h-10 items-start justify-center gap-1 px-3 py-2 relative self-stretch w-full border-b [border-bottom-style:solid] border-[#ffffff33]">
                <div className="relative self-stretch font-12-regular font-[number:var(--12-regular-font-weight)] text-[#ffffff66] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                  Quantity
                </div>
              </div>

              {productData.map((product, index) => (
                <div
                  key={index}
                  className="flex flex-col min-h-10 items-start justify-center px-3 py-2 relative self-stretch w-full flex-[0_0_auto] hover:bg-[#ffffff1a] transition-colors cursor-pointer"
                >
                  <div className="relative self-stretch font-12-regular font-[number:var(--12-regular-font-weight)] text-white text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                    {product.quantity}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-start relative flex-1 grow">
              <div className="flex flex-col h-10 items-start justify-center gap-1 px-3 py-2 relative self-stretch w-full border-b [border-bottom-style:solid] border-[#ffffff33]">
                <div className="relative self-stretch font-12-regular font-[number:var(--12-regular-font-weight)] text-[#ffffff66] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                  Amount
                </div>
              </div>

              {productData.map((product, index) => (
                <div
                  key={index}
                  className="flex flex-col min-h-10 items-start justify-center px-3 py-2 relative self-stretch w-full flex-[0_0_auto] hover:bg-[#ffffff1a] transition-colors cursor-pointer"
                >
                  <div className="relative self-stretch font-12-regular font-[number:var(--12-regular-font-weight)] text-white text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                    {product.amount}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card
        className="min-w-[200px] max-w-[272px] flex-1 grow bg-[#ffffff0d] border-0 rounded-2xl overflow-hidden translate-y-[-1rem] animate-fade-in opacity-0"
        style={{ "--animation-delay": "800ms" } as React.CSSProperties}
      >
        <CardContent className="items-center gap-4 flex flex-col p-6 relative overflow-hidden">
          <div className="relative self-stretch mt-[-1.00px] font-14-semibold font-[number:var(--14-semibold-font-weight)] text-white text-[length:var(--14-semibold-font-size)] tracking-[var(--14-semibold-letter-spacing)] leading-[var(--14-semibold-line-height)] [font-style:var(--14-semibold-font-style)]">
            Total Sales
          </div>

          <img
            className="relative w-[120px] h-[120px]"
            alt="Element"
            src="https://c.animaapp.com/mfttkhc4ZcEaV6/img/01.svg"
          />

          <div className="gap-3 self-stretch w-full flex-[0_0_auto] flex flex-col items-start relative rounded-2xl">
            {salesData.map((sale, index) => (
              <div
                key={index}
                className="flex-wrap items-center gap-12 flex-[0_0_auto] flex relative self-stretch w-full rounded-lg hover:bg-[#ffffff1a] transition-colors cursor-pointer p-1 -m-1"
              >
                <div className="flex items-center pl-1 pr-2 py-0.5 relative flex-1 grow rounded-lg">
                  <img
                    className="relative w-4 h-4"
                    alt="Dot"
                    src="https://c.animaapp.com/mfttkhc4ZcEaV6/img/dot.svg"
                  />

                  <div className="relative w-fit mt-[-1.00px] font-12-regular font-[number:var(--12-regular-font-weight)] text-white text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] whitespace-nowrap [font-style:var(--12-regular-font-style)]">
                    {sale.label}
                  </div>
                </div>

                <div className="flex flex-col items-start justify-center relative flex-1 grow rounded-lg">
                  <div className="relative self-stretch mt-[-1.00px] font-12-regular font-[number:var(--12-regular-font-weight)] text-white text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                    {sale.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
