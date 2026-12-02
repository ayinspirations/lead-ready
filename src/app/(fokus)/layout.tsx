import { DataProvider } from "@/components/data";

export default function FocusLayout({ children }: { children: React.ReactNode }) {
  return <DataProvider>{children}</DataProvider>;
}
