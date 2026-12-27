import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { discountMinimum, formatPeso } from "../utils/quoteCalculations";

type Props = {
  lines: { id: number; name: string; quantity: number; amount: number }[];
  subtotal: number;
  discount: number;
  customerName: string;
  onCustomerNameChange: (name: string) => void;
  onSave: () => void;
};

export default function OrderSummary(props: Props) {
  // The progress bar accepts 0 to 100 only
  const progress = Math.min(100, (props.subtotal / discountMinimum) * 100);

  let discountMessage = "10% discount applied";

  if (props.subtotal < discountMinimum) {
    discountMessage =
      formatPeso(discountMinimum - props.subtotal) + " more to get 10% off";
  }

  return (
    <Card className="shadow-xs">
      <CardContent className="space-y-4">
        <h2 className="text-sm font-semibold">Order summary</h2>

        {props.lines.length === 0 && (
          <p className="text-muted-foreground text-sm">
            Enter a quantity to start.
          </p>
        )}

        {props.lines.map((line) => (
          <div key={line.id} className="flex justify-between text-sm">
            <span>
              {line.quantity} x {line.name}
            </span>
            <span className="font-mono">{formatPeso(line.amount)}</span>
          </div>
        ))}

        <Separator />
        <p className="text-muted-foreground text-xs">{discountMessage}</p>
        <Progress value={progress} />
        <p className="text-lg font-semibold">
          Total: {formatPeso(props.subtotal - props.discount)}
        </p>

        <Input
          placeholder="Customer name"
          aria-label="Customer name"
          value={props.customerName}
          onChange={(event) => props.onCustomerNameChange(event.target.value)}
        />
        <Button
          className="w-full"
          disabled={props.lines.length === 0}
          onClick={props.onSave}
        >
          <Save /> Save quote
        </Button>
      </CardContent>
    </Card>
  );
}
