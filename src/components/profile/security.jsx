import {
    Box,
    Button,
    Card,
    CardContent,
    Chip,
    Divider,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableRow,
    TableHead
} from "@mui/material";

import { useState } from "react";
import ChangePasswordDialog
from "../dialogs/ChangePasswordDialog";
function Security() {

    const [openPasswordDialog, setOpenPasswordDialog] = useState(false);
    return (
        <Box>

            {/* Login Credentials */}

            <Card sx={{ mb: 3 }}>
                <CardContent>

                    <Typography variant="h6" gutterBottom>
                        Login Credentials
                    </Typography>

                    <Divider sx={{ mb: 2 }} />

                    <TableContainer>

                        <Table>

                            <TableHead>
                                <TableRow>
                                    <TableCell><b>Setting</b></TableCell>
                                    <TableCell><b>Value</b></TableCell>
                                    <TableCell align="center"><b>Action</b></TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>

                                <TableRow>
                                    <TableCell>Login Password</TableCell>
                                    <TableCell>************</TableCell>
                                    <TableCell align="center">
                                        <Button
                                            variant="contained"
                                            onClick={() => setOpenPasswordDialog(true)}
                                        >
                                            Change Password
                                        </Button>
                                    </TableCell>
                                </TableRow>

                                <TableRow>
                                    <TableCell>Transaction Password</TableCell>
                                    <TableCell>************</TableCell>
                                    <TableCell align="center">
                                        <Button variant="contained">
                                            Change Transaction Password
                                        </Button>
                                    </TableCell>
                                </TableRow>

                            </TableBody>

                        </Table>

                    </TableContainer>

                </CardContent>
            </Card>

            {/* Registered Devices */}

            <Card sx={{ mb: 3 }}>
                <CardContent>

                    <Typography variant="h6" gutterBottom>
                        Registered Devices
                    </Typography>

                    <Divider sx={{ mb: 2 }} />

                    <TableContainer>

                        <Table>

                            <TableHead>
                                <TableRow>
                                    <TableCell><b>Device</b></TableCell>
                                    <TableCell><b>Platform</b></TableCell>
                                    <TableCell><b>Status</b></TableCell>
                                    <TableCell align="center"><b>Action</b></TableCell>
                                </TableRow>
                            </TableHead>

                            <TableBody>

                                <TableRow>
                                    <TableCell>Chrome</TableCell>
                                    <TableCell>Ubuntu Linux</TableCell>
                                    <TableCell>
                                        <Chip label="Active" color="success" size="small" />
                                    </TableCell>
                                    <TableCell align="center">
                                        <Button variant="outlined">
                                            Remove
                                        </Button>
                                    </TableCell>
                                </TableRow>

                                <TableRow>
                                    <TableCell>Samsung Galaxy S24</TableCell>
                                    <TableCell>Android</TableCell>
                                    <TableCell>
                                        <Chip label="Active" color="success" size="small" />
                                    </TableCell>
                                    <TableCell align="center">
                                        <Button variant="outlined">
                                            Remove
                                        </Button>
                                    </TableCell>
                                </TableRow>

                            </TableBody>

                        </Table>

                    </TableContainer>

                </CardContent>
            </Card>

            {/* Recent Login Information */}

            <Card>
                <CardContent>

                    <Typography variant="h6" gutterBottom>
                        Recent Login Information
                    </Typography>

                    <Divider sx={{ mb: 2 }} />

                    <TableContainer>

                        <Table>

                            <TableBody>

                                <TableRow>
                                    <TableCell sx={{ fontWeight: "bold", width: "35%" }}>
                                        Last Successful Login
                                    </TableCell>
                                    <TableCell>
                                        08-Jul-2026 10:45 AM
                                    </TableCell>
                                </TableRow>

                                <TableRow>
                                    <TableCell sx={{ fontWeight: "bold" }}>
                                        Last Failed Login
                                    </TableCell>
                                    <TableCell>
                                        07-Jul-2026 09:12 PM
                                    </TableCell>
                                </TableRow>

                                <TableRow>
                                    <TableCell sx={{ fontWeight: "bold" }}>
                                        Current IP Address
                                    </TableCell>
                                    <TableCell>
                                        192.168.1.101
                                    </TableCell>
                                </TableRow>

                            </TableBody>

                        </Table>

                    </TableContainer>

                </CardContent>
            </Card>

            <ChangePasswordDialog
                open={openPasswordDialog}
                onClose={() => setOpenPasswordDialog(false)}
            />
            

        </Box>
    );
}

export default Security;