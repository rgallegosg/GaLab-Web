import { navItems } from "../../data/navItems";
import { PageMetadata } from "../../hooks/usePageMetadata.jsx";

export default function HomePage() {
  const meta = navItems.find((item) => item.path === "/")?.meta;
  return (
    <>
      <PageMetadata meta={meta} />
      <h1>Home Page</h1>
    </>
  );
}
