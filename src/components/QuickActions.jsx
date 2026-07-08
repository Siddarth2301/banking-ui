import { Button, Stack } from "@mui/material";
import { useNavigate } from "react-router-dom";

function QuickActions() {
  const navigate = useNavigate();

  return (
    <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
      <Button
        variant="contained"
        onClick={() => navigate("/transfer")}
      >
        Transfer Funds
      </Button>

      <Button
        variant="outlined"
        onClick={() => navigate("/transactions")}
      >
        Transactions
      </Button>

      <Button
        variant="outlined"
        onClick={() => navigate("/profile")}
      >
        Profile
      </Button>
    </Stack>
  );
}

export default QuickActions;