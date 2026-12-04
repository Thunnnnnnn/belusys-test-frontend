"use client";

import { Menu } from "antd";
import type { MenuProps } from "antd";
import { useRouter, usePathname } from "next/navigation";
import { useState, useEffect } from "react";

type MenuItem = Required<MenuProps>["items"][number];

const items: MenuItem[] = [
  {
    key: "menu",
    label: "",
    type: "group",
    children: [
      { key: "classroom", label: "Classroom" },
      { key: "student", label: "Student" },
    ],
  },
];

export default function NavigationMenu() {
  const router = useRouter();
  const pathname = usePathname();
  const [selectedKeys, setSelectedKeys] = useState<string[]>([]);
  const onClick: MenuProps["onClick"] = (e) => {
    router.push(`/${e.key}`);
  };

  useEffect(() => {
    setSelectedKeys([pathname.split("/")[1]]);
  }, [pathname]);

  return (
    <div className="h-[calc(screen-88px)] bg-white pt-6">
      <span className="font-bold text-2xl p-6">Menu</span>
      <Menu
        onClick={onClick}
        style={{ width: 240 }}
        selectedKeys={selectedKeys}
        defaultOpenKeys={["sub1"]}
        mode="inline"
        items={items}
      />
    </div>
  );
}
