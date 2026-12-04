import { Button, Card, Space, Tag } from "antd";
import Link from "next/link";

const features = [
  {
    number: "01",
    title: "Next.js App Router",
    description:
      "โครงสร้างแบบ app directory พร้อม Server Components, routing และ metadata",
  },
  {
    number: "02",
    title: "Ant Design",
    description:
      "พร้อมใช้ components, design tokens และระบบจัดการธีมของ Ant Design",
  },
  {
    number: "03",
    title: "TypeScript",
    description:
      "เปิดใช้ strict type checking เพื่อช่วยให้พัฒนาและดูแลโค้ดได้มั่นใจขึ้น",
  },
];

export default function Home() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <Link className="brand" href="/" aria-label="Belusys home">
          <span className="brand-mark">B</span>
          <span>belusys</span>
        </Link>
        <Tag color="blue">STARTER</Tag>
      </header>

      <section className="hero">
        <p className="eyebrow">YOUR NEXT PROJECT STARTS HERE</p>
        <h1>
          Built to move
          <br />
          <span>your ideas forward.</span>
        </h1>
        <p className="hero-copy">
          โปรเจกต์พร้อมเริ่มต้นด้วย Next.js, TypeScript และ Ant Design
          จัดโครงสร้างพื้นฐานไว้ให้แล้ว เพื่อให้คุณเริ่มสร้างสิ่งใหม่ได้ทันที
        </p>
        <Space size="middle" wrap>
          <Button
            type="primary"
            size="large"
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noreferrer"
          >
            Next.js docs
          </Button>
          <Button
            size="large"
            href="https://ant.design/components/overview"
            target="_blank"
            rel="noreferrer"
          >
            Ant Design docs
          </Button>
        </Space>
      </section>

      <section className="feature-grid" aria-label="Project features">
        {features.map((feature) => (
          <Card className="feature-card" key={feature.number} bordered={false}>
            <p className="feature-number">{feature.number}</p>
            <h2>{feature.title}</h2>
            <p className="feature-description">{feature.description}</p>
          </Card>
        ))}
      </section>

      <footer className="footer">
        <span>Made for what comes next.</span>
        <span>Next.js · Ant Design · TypeScript</span>
      </footer>
    </main>
  );
}
