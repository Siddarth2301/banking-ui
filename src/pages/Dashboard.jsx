import {
    Container,
    Typography,
    Card,
    CardContent,
    Button,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Paper
} from "@mui/material";

import AccountCard from "../components/AccountCard";
import QuickActions from "../components/QuickActions";
import RecentTransactions from "../components/TransactionTable";

import { useNavigate } from "react-router-dom";
 

function Dashboard() {
    const navigate = useNavigate();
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

    return (<Container>
  <Typography variant="h4">
    Welcome, Siddarth
  </Typography>

  <AccountCard />
  <QuickActions />
  <RecentTransactions />
</Container>);
}

export default Dashboard;