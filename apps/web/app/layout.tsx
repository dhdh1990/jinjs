import "./style.css";
export const metadata = { title: "今日の仕事 | jinjs" };
export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="ja"><body>{children}</body></html>;
}
