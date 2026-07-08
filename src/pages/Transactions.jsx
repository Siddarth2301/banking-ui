import {
  Container,
  Typography
} from "@mui/material";

function Transactions() {
  return (
    <Container>
      <Typography variant="h4" sx={{ mt: 3 }}>
        Transaction History
      </Typography>

      <ul>
        <li>Salary +45000</li>
        <li>Rent -12000</li>
        <li>Shopping -3000</li>
      </ul>
    </Container>
  );
}

export default Transactions;