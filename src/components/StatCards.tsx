import { Card, CardContent } from "@/components/ui/card";
import { formatPeso } from "../utils/quoteCalculations";

type Props = {
  itemCount: number;
  subtotal: number;
  discount: number;
};

export default function StatCards({ itemCount, subtotal, discount }: Props) {
  const stats = [
    { label: "Items", value: String(itemCount) },
    { label: "Subtotal", value: formatPeso(subtotal) },
    { label: "Discount", value: formatPeso(discount) },
    { label: "Total", value: formatPeso(subtotal - discount) },
  ];

  return (
    <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="shadow-xs">
          <CardContent>
            <p className="text-muted-foreground text-xs">{stat.label}</p>
            <p className="mt-2 font-mono text-lg font-semibold">{stat.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
