import { Card, CardContent, Typography } from "@mui/material";

function AccountCard({ accountType, balance }) {
  return (
    <Card
      sx={{
        mt: 3,
        borderRadius: 3,
        boxShadow: 3
      }}
    ></Card>
    // <Card>
    //   <CardContent>
    //     <Typography variant="h6">
    //       SAVINGS
    //     </Typography>

    //     <Typography variant="h4">
    //       ₹50,000
    //     </Typography>
    //   </CardContent>
    // </Card>
  );
}

export default AccountCard;