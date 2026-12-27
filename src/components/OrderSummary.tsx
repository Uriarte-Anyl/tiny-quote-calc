import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { discountMinimumUnits, formatMoney } from "../utils/quoteCalculations";

type Props = {
  itemCount: number;
  subtotal: number;
  discount: number;
};

export default function OrderSummary({ itemCount, subtotal, discount }: Props) {
  // The progress bar accepts 0 to 100 only
  const progress = Math.min(100, (itemCount / discountMinimumUnits) * 100);

  let discountMessage = "10% discount applied";

  if (itemCount < discountMinimumUnits) {
    discountMessage =
      discountMinimumUnits - itemCount + " more units to get 10% off";
  }

  return (
    <section className="bg-card sticky bottom-0 z-10 flex flex-col justify-between gap-3 border-t px-6 py-3 shadow-xs md:flex-row">
      <div className="w-full max-w-xs space-y-3">
        <Badge variant="secondary">{itemCount} units</Badge>
        <Progress value={progress} />
        <p className="text-muted-foreground text-xs">{discountMessage}</p>
      </div>

      <div className="w-full max-w-xs space-y-2 text-sm">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="font-mono">{formatMoney(subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span>Discount</span>
          <span className="font-mono">{formatMoney(discount)}</span>
        </div>
        <div className="flex justify-between border-t pt-2 text-lg font-semibold">
          <span>Total</span>
          <span className="font-mono">{formatMoney(subtotal - discount)}</span>
        </div>
      </div>
    </section>
  );
}
