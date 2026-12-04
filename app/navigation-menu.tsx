"use client";

import { AppstoreOutlined, MailOutlined, SettingOutlined } from "@ant-design/icons";
import { Menu } from "antd";
import type { MenuProps } from "antd";

type MenuItem = Required<MenuProps>["items"][number];

const items: MenuItem[] = [
  {
    key: "menu",
    label: "",
    type: "group",
    children: [
      { key: "student", label: "Student" },
      { key: "classroom", label: "Classroom" },
    ],
  },
];

export default function NavigationMenu() {
  const onClick: MenuProps["onClick"] = (e) => {
    console.log("click ", e);
  };

  return (
    <div className="h-[calc(screen-88px)] bg-white pt-6">
      <span className="font-bold text-2xl p-6">Menu</span>
      <Menu
        onClick={onClick}
        style={{ width: 240 }}
        defaultSelectedKeys={["1"]}
        defaultOpenKeys={["sub1"]}
        mode="inline"
        items={items}
      />
    </div>
  );
}
