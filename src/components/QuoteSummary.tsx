import SaveIcon from "@mui/icons-material/Save";
import {
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { formatPeso } from "../utils/quoteCalculations";

type Props = {
  subtotal: number;
  discount: number;
  customerName: string;
  onCustomerNameChange: (name: string) => void;
  onSave: () => void;
};

export default function QuoteSummary(props: Props) {
  const total = props.subtotal - props.discount;

  return (
    <Card variant="outlined">
      <CardContent>
        <Stack spacing={1}>
          <Typography>Subtotal: {formatPeso(props.subtotal)}</Typography>
          <Typography>Discount: {formatPeso(props.discount)}</Typography>
          <Typography variant="h5">Total: {formatPeso(total)}</Typography>
          <TextField
            label="Customer name"
            value={props.customerName}
            onChange={(event) => props.onCustomerNameChange(event.target.value)}
          />
          <Button
            variant="contained"
            startIcon={<SaveIcon />}
            disabled={props.subtotal === 0}
            onClick={props.onSave}
          >
            Save quote
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}
