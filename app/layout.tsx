import type { Metadata } from "next";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import NavigationMenu from "./navigation-menu";
import "./globals.css";
import Link from "next/link";
import { Tag } from "antd";

export const metadata: Metadata = {
  title: "Belusys",
  description: "Test app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body className="h-screen w-screen">
        <AntdRegistry>
          <header className="topbar">
            <Link className="brand" href="/" aria-label="Belusys home">
              <span className="brand-mark">B</span>
              <span>belusys</span>
            </Link>
            <Tag color="blue">STARTER</Tag>
          </header>
          <div className="flex h-[calc(100vh-88px)]">
            <NavigationMenu />
            <div className="overflow-auto">
              {children}
            </div>
          </div>
        </AntdRegistry>
      </body>
    </html>
  );
}
