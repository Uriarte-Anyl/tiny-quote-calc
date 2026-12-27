import { Mail, Printer, Save } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Props = {
  quoteNumber: string;
  customerName: string;
  canSave: boolean;
  onCustomerNameChange: (name: string) => void;
  onSave: () => void;
};

export default function QuoteHeader(props: Props) {
  return (
    <section className="space-y-5 p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <h1 className="font-mono text-2xl font-semibold">
            {props.quoteNumber}
          </h1>
          <Badge variant="secondary">Draft</Badge>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" disabled>
            <Printer /> Print
          </Button>
          <Button variant="outline" size="sm" disabled>
            <Mail /> Send
          </Button>
          <Button size="sm" disabled={!props.canSave} onClick={props.onSave}>
            <Save /> Save quote
          </Button>
        </div>
      </div>

      <div className="grid gap-x-12 gap-y-3 text-sm md:grid-cols-2">
        <label className="grid grid-cols-[8rem_1fr] items-center">
          <span className="font-semibold">Customer</span>
          <Input
            placeholder="Enter customer name"
            value={props.customerName}
            onChange={(event) => props.onCustomerNameChange(event.target.value)}
          />
        </label>
        <div className="grid grid-cols-[8rem_1fr] items-center">
          <span className="font-semibold">Price list</span>
          <span>Default (USD)</span>
        </div>
        <div className="grid grid-cols-[8rem_1fr] items-center">
          <span className="font-semibold">Expiration</span>
          <span className="text-muted-foreground">Not available</span>
        </div>
        <div className="grid grid-cols-[8rem_1fr] items-center">
          <span className="font-semibold">Payment terms</span>
          <span className="text-muted-foreground">Not available</span>
        </div>
      </div>
    </section>
  );
}
