import {
    Avatar,
    Box,
    Button,
    Chip,
    Divider,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableRow,
    Typography
} from "@mui/material";

function PersonalInfo() {
    const customer = {
  customerId: "CUST10001234",
  name: "Siddarth Janakiraman",
  email: "siddarth@email.com",
  mobile: "+91 9876543210"
};
    return (
        <Box>

            <Paper elevation={2} sx={{ p: 4, borderRadius: 3 }}>

                <TableContainer sx={{ mt: 2 }}>

                    <Table>

                        <TableBody>

                            <TableRow>
                                <TableCell sx={{ fontWeight: "bold", width: "35%" }}>
                                    Customer ID
                                </TableCell>

                                <TableCell>
                                    {customer.customerId}
                                </TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell sx={{ fontWeight: "bold" }}>
                                    Customer Name
                                </TableCell>

                                <TableCell>
                                    {customer.name}
                                </TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell sx={{ fontWeight: "bold" }}>
                                    Date of Birth
                                </TableCell>

                                <TableCell>
                                    10-Apr-1998
                                </TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell sx={{ fontWeight: "bold" }}>
                                    PAN Number
                                </TableCell>

                                <TableCell>
                                    ABCDE1234F
                                </TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell sx={{ fontWeight: "bold" }}>
                                    Aadhaar Number
                                </TableCell>

                                <TableCell>
                                    XXXX XXXX 4587
                                </TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell sx={{ fontWeight: "bold" }}>
                                    Registered Mobile
                                </TableCell>

                                <TableCell>
                                    {customer.mobile}
                                </TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell sx={{ fontWeight: "bold" }}>
                                    Email Address
                                </TableCell>

                                <TableCell>
                                    {customer.email}
                                </TableCell>
                            </TableRow>

                            <TableRow>
                                <TableCell sx={{ fontWeight: "bold" }}>
                                    Communication Address
                                </TableCell>

                                <TableCell>
                                    No.10, Anna Nagar, Chennai, Tamil Nadu - 600040
                                </TableCell>
                            </TableRow>

                        </TableBody>

                    </Table>

                </TableContainer>

                <Divider sx={{ my: 4 }} />

                <Typography variant="h6" gutterBottom>
                    KYC Status
                </Typography>

                <Stack
                    direction="row"
                    spacing={2}
                    flexWrap="wrap"
                >
                    <Chip label="PAN Verified" color="success" />
                    <Chip label="Aadhaar Linked" color="success" />
                    <Chip label="Mobile Verified" color="success" />
                    <Chip label="Email Verified" color="success" />
                </Stack>

                <Box
                    sx={{
                        mt: 4,
                        textAlign: "right"
                    }}
                >
                    <Button variant="contained">
                        Edit Profile
                    </Button>
                </Box>

            </Paper>

        </Box>
    );

}

export default PersonalInfo;