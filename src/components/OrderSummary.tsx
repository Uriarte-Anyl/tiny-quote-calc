import SaveOutlinedIcon from "@mui/icons-material/SaveOutlined";
import {
  Button,
  Card,
  CardContent,
  Divider,
  LinearProgress,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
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
    <Card>
      <CardContent>
        <Stack spacing={2}>
          <Typography variant="h6">Order summary</Typography>

          {props.lines.length === 0 && (
            <Typography color="text.secondary">
              Enter a quantity to start.
            </Typography>
          )}

          {props.lines.map((line) => (
            <Stack
              key={line.id}
              direction="row"
              sx={{ justifyContent: "space-between" }}
            >
              <Typography variant="body2">
                {line.quantity} x {line.name}
              </Typography>
              <Typography variant="body2">{formatPeso(line.amount)}</Typography>
            </Stack>
          ))}

          <Divider />
          <Typography variant="body2" color="text.secondary">
            {discountMessage}
          </Typography>
          <LinearProgress variant="determinate" value={progress} />
          <Typography variant="h5" sx={{ fontWeight: 700 }}>
            Total: {formatPeso(props.subtotal - props.discount)}
          </Typography>

          <TextField
            label="Customer name"
            size="small"
            value={props.customerName}
            onChange={(event) => props.onCustomerNameChange(event.target.value)}
          />
          <Button
            variant="contained"
            startIcon={<SaveOutlinedIcon />}
            disabled={props.lines.length === 0}
            onClick={props.onSave}
          >
            Save quote
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
