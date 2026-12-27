import {
  BarChart3,
  Calendar,
  FilePlus2,
  FolderOpen,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export type Page = "newQuote" | "savedQuotes";

type Props = {
  page: Page;
  onPageChange: (page: Page) => void;
};

export default function Sidebar({ page, onPageChange }: Props) {
  const [isOpen, setIsOpen] = useState(true);

  const menuItems = [
    { label: "New quote", icon: FilePlus2, page: "newQuote" as const },
    { label: "Saved quotes", icon: FolderOpen, page: "savedQuotes" as const },
    // Items without a page are greyed out, visual only
    { label: "Customers", icon: Users },
    { label: "Reports", icon: BarChart3 },
    { label: "Calendar", icon: Calendar },
    { label: "Settings", icon: Settings },
  ];

  let navStyle = "flex gap-2 p-3 transition-all ";

  if (isOpen) {
    navStyle = navStyle + "flex-col md:w-52";
  } else {
    navStyle = navStyle + "items-center md:w-14 md:flex-col";
  }

  return (
    <nav className={navStyle}>
      <div className="flex items-center justify-between gap-2 md:mb-4">
        {isOpen && <span className="px-2 text-sm font-semibold">QD</span>}
        <Button
          variant="ghost"
          size="icon"
          aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <PanelLeftClose /> : <PanelLeftOpen />}
        </Button>
      </div>

      {menuItems.map((item) => {
        const Icon = item.icon;

        return (
          <Button
            key={item.label}
            variant={item.page === page ? "secondary" : "ghost"}
            size={isOpen ? "default" : "icon"}
            className={isOpen ? "justify-start" : ""}
            title={item.label}
            aria-label={item.label}
            disabled={!item.page}
            onClick={() => {
              if (item.page) {
                onPageChange(item.page);
              }
            }}
          >
            <Icon />
            {isOpen && item.label}
          </Button>
        );
      })}
    </nav>
  );
}
