import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from "@mui/material";

function RecentTransactions() {
  const transactions = [
    {
      id: 1,
      description: "Salary Credit",
      amount: "+45,000"
    },
    {
      id: 2,
      description: "Rent Payment",
      amount: "-12,000"
    },
    {
      id: 3,
      description: "Shopping",
      amount: "-3,000"
    }
  ];

  return (
    <TableContainer component={Paper} sx={{ mt: 2 }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Description</TableCell>
            <TableCell>Amount</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {transactions.map((txn) => (
            <TableRow key={txn.id}>
              <TableCell>{txn.description}</TableCell>
              <TableCell>{txn.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export default RecentTransactions;