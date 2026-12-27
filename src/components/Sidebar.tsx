import { FilePlus2, FolderOpen } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export type Page = "newQuote" | "savedQuotes";

type Props = {
  page: Page;
  savedCount: number;
  onPageChange: (page: Page) => void;
};

export default function Sidebar({ page, savedCount, onPageChange }: Props) {
  const baseStyle =
    "flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm";
  const activeStyle = baseStyle + " bg-white/10 font-semibold";
  const inactiveStyle = baseStyle + " opacity-70 hover:bg-white/5";

  return (
    <nav className="bg-secondary text-secondary-foreground p-5 md:w-60 md:shrink-0">
      <p className="mb-8 text-base font-semibold">QuoteDesk</p>

      <div className="space-y-1">
        <button
          className={page === "newQuote" ? activeStyle : inactiveStyle}
          onClick={() => onPageChange("newQuote")}
        >
          <FilePlus2 size={16} /> New quote
        </button>
        <button
          className={page === "savedQuotes" ? activeStyle : inactiveStyle}
          onClick={() => onPageChange("savedQuotes")}
        >
          <FolderOpen size={16} /> Saved quotes
          <Badge className="ml-auto">{savedCount}</Badge>
        </button>
      </div>
    </nav>
  );
}
