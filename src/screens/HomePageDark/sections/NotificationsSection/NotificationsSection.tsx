import React from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "../../../../components/ui/avatar";
import { Card, CardContent } from "../../../../components/ui/card";

export const NotificationsSection = (): JSX.Element => {
  const notifications = [
    {
      icon: "https://c.animaapp.com/mfttkhc4ZcEaV6/img/bugbeetle.svg",
      iconBg: "bg-[#e3f5ff]",
      message: "You have a bug that needs to be fixed.",
      time: "Just now",
    },
    {
      icon: "https://c.animaapp.com/mfttkhc4ZcEaV6/img/user.svg",
      iconBg: "bg-[#e5ecf6]",
      message: "New user registered",
      time: "59 minutes ago",
    },
    {
      icon: "https://c.animaapp.com/mfttkhc4ZcEaV6/img/bugbeetle.svg",
      iconBg: "bg-[#e3f5ff]",
      message: "You have a bug that needs to be fixed.",
      time: "12 hours ago",
    },
    {
      icon: "https://c.animaapp.com/mfttkhc4ZcEaV6/img/broadcast.svg",
      iconBg: "bg-[#e5ecf6]",
      message: "Andi Lane subscribed to you",
      time: "Today, 11:59 AM",
    },
  ];

  const activities = [
    {
      avatar: "https://c.animaapp.com/mfttkhc4ZcEaV6/img/3d05.png",
      message: "You have a bug that needs to be fixed.",
      time: "Just now",
    },
    {
      avatar: "https://c.animaapp.com/mfttkhc4ZcEaV6/img/female05.png",
      message: "Released a new version",
      time: "59 minutes ago",
    },
    {
      avatar: "https://c.animaapp.com/mfttkhc4ZcEaV6/img/3d08.png",
      message: "Submitted a bug",
      time: "12 hours ago",
    },
    {
      avatar: "https://c.animaapp.com/mfttkhc4ZcEaV6/img/male07.png",
      message: "Modified A data in Page X",
      time: "Today, 11:59 AM",
    },
    {
      avatar: "https://c.animaapp.com/mfttkhc4ZcEaV6/img/male11.png",
      message: "Deleted a page in Project X",
      time: "Feb 2, 2023",
    },
  ];

  const contacts = [
    {
      avatar: "https://c.animaapp.com/mfttkhc4ZcEaV6/img/female15.png",
      name: "Natali Craig",
    },
    {
      avatar: "https://c.animaapp.com/mfttkhc4ZcEaV6/img/male08.png",
      name: "Drew Cano",
    },
    {
      avatar: "https://c.animaapp.com/mfttkhc4ZcEaV6/img/male06.png",
      name: "Orlando Diggs",
    },
    {
      avatar: "https://c.animaapp.com/mfttkhc4ZcEaV6/img/female08.png",
      name: "Andi Lane",
    },
    {
      avatar: "https://c.animaapp.com/mfttkhc4ZcEaV6/img/female09.png",
      name: "Kate Morrison",
    },
    {
      avatar: "https://c.animaapp.com/mfttkhc4ZcEaV6/img/3d03.png",
      name: "Koray Okumus",
    },
  ];

  return (
    <aside className="flex flex-col w-[280px] h-full items-start gap-5 p-5 border-l border-[#ffffff1a] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
      <section className="flex flex-col items-start gap-2 w-full">
        <header className="flex flex-col items-start justify-center px-1 py-2 w-full rounded-lg">
          <h2 className="font-14-semibold font-[number:var(--14-semibold-font-weight)] text-white text-[length:var(--14-semibold-font-size)] tracking-[var(--14-semibold-letter-spacing)] leading-[var(--14-semibold-line-height)] [font-style:var(--14-semibold-font-style)]">
            Notifications
          </h2>
        </header>

        {notifications.map((notification, index) => (
          <Card
            key={`notification-${index}`}
            className="w-[232px] p-1 border-none shadow-none bg-transparent rounded-lg translate-y-[-1rem] animate-fade-in opacity-0"
            style={
              {
                "--animation-delay": `${600 + index * 100}ms`,
              } as React.CSSProperties
            }
          >
            <CardContent className="flex items-start gap-2 p-0">
              <div
                className={`p-1 ${notification.iconBg} inline-flex items-center justify-center rounded-lg`}
              >
                <img
                  className="relative w-4 h-4"
                  alt="Notification icon"
                  src={notification.icon}
                />
              </div>

              <div className="flex flex-col items-start justify-center flex-1 rounded-lg">
                <p className="font-14-regular font-[number:var(--14-regular-font-weight)] text-white text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
                  {notification.message}
                </p>

                <time className="font-12-regular font-[number:var(--12-regular-font-weight)] text-[#ffffff66] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                  {notification.time}
                </time>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="flex flex-col items-start gap-2 w-full relative">
        <header className="flex flex-col items-start justify-center px-1 py-2 w-full rounded-lg">
          <h2 className="font-14-semibold font-[number:var(--14-semibold-font-weight)] text-white text-[length:var(--14-semibold-font-size)] tracking-[var(--14-semibold-letter-spacing)] leading-[var(--14-semibold-line-height)] [font-style:var(--14-semibold-font-style)]">
            Activities
          </h2>
        </header>

        {activities.map((activity, index) => (
          <Card
            key={`activity-${index}`}
            className="w-[232px] p-1 border-none shadow-none bg-transparent rounded-lg translate-y-[-1rem] animate-fade-in opacity-0"
            style={
              {
                "--animation-delay": `${1000 + index * 100}ms`,
              } as React.CSSProperties
            }
          >
            <CardContent className="flex items-start gap-2 p-0">
              <Avatar className="w-6 h-6">
                <AvatarImage src={activity.avatar} alt="User avatar" />
                <AvatarFallback className="w-6 h-6 text-xs">U</AvatarFallback>
              </Avatar>

              <div className="flex flex-col items-start justify-center flex-1 rounded-lg">
                <p className="font-14-regular font-[number:var(--14-regular-font-weight)] text-white text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
                  {activity.message}
                </p>

                <time className="font-12-regular font-[number:var(--12-regular-font-weight)] text-[#ffffff66] text-[length:var(--12-regular-font-size)] tracking-[var(--12-regular-letter-spacing)] leading-[var(--12-regular-line-height)] [font-style:var(--12-regular-font-style)]">
                  {activity.time}
                </time>
              </div>
            </CardContent>
          </Card>
        ))}

        <div className="flex flex-col w-px h-44 items-center gap-10 absolute top-20 left-4">
          <div className="flex-1 w-full bg-[#ffffff1a]" />
          <div className="flex-1 w-full bg-[#ffffff1a]" />
          <div className="flex-1 w-full bg-[#ffffff1a]" />
          <div className="flex-1 w-full bg-[#ffffff1a]" />
        </div>
      </section>

      <section className="flex flex-col items-start gap-2 w-full">
        <header className="flex flex-col items-start justify-center px-1 py-2 w-full rounded-lg">
          <h2 className="font-14-semibold font-[number:var(--14-semibold-font-weight)] text-white text-[length:var(--14-semibold-font-size)] tracking-[var(--14-semibold-letter-spacing)] leading-[var(--14-semibold-line-height)] [font-style:var(--14-semibold-font-style)]">
            Contacts
          </h2>
        </header>

        {contacts.map((contact, index) => (
          <Card
            key={`contact-${index}`}
            className="w-full p-1 border-none shadow-none bg-transparent rounded-lg cursor-pointer hover:bg-[#ffffff1a] transition-colors translate-y-[-1rem] animate-fade-in opacity-0"
            style={
              {
                "--animation-delay": `${1500 + index * 100}ms`,
              } as React.CSSProperties
            }
          >
            <CardContent className="flex items-center gap-2 p-0">
              <Avatar className="w-6 h-6">
                <AvatarImage
                  src={contact.avatar}
                  alt={`${contact.name} avatar`}
                />
                <AvatarFallback className="w-6 h-6 text-xs">
                  {contact.name.charAt(0)}
                </AvatarFallback>
              </Avatar>

              <div className="flex flex-col items-start justify-center">
                <p className="font-14-regular font-[number:var(--14-regular-font-weight)] text-white text-[length:var(--14-regular-font-size)] tracking-[var(--14-regular-letter-spacing)] leading-[var(--14-regular-line-height)] [font-style:var(--14-regular-font-style)]">
                  {contact.name}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </section>
    </aside>
  );
};
