import { useState } from "react";

import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    Divider,
    IconButton,
    InputAdornment,
    Typography
} from "@mui/material";

import {
    Visibility,
    VisibilityOff
} from "@mui/icons-material";
import OtpVerificationDialog from "./OtpVerificationDialog";

function ChangePasswordDialog({
    open,
    onClose
}) {
    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [openOtpDialog, setOpenOtpDialog] = useState(false);
    const [mobileNumber] = useState("+91 XXXXXXX210");
    const [otpVerified, setOtpVerified] = useState(false);

    return (

        <Dialog
            open={open}
            onClose={onClose}
            fullWidth
            maxWidth="sm"
        >
            <DialogTitle>
                Change Login Password
            </DialogTitle>

            <DialogContent>

                <TextField
                    fullWidth
                    type="password"
                    label="Current Password"
                    margin="normal"
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                />

                <TextField
                    fullWidth
                    type="password"
                    label="New Password"
                    margin="normal"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                />

                <TextField
                    fullWidth
                    type="password"
                    label="Confirm Password"
                    margin="normal"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <Divider sx={{ my: 3 }} />

                <Typography variant="subtitle1" fontWeight="bold">
                    OTP Verification
                </Typography>

                <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 2 }}
                >
                    Registered Mobile Number
                </Typography>

                <Typography sx={{ mb: 2 }}>
                    {mobileNumber}
                </Typography>

                <Button
                    variant="outlined"
                    onClick={() => setOpenOtpDialog(true)}
                >
                    Send OTP
                </Button>

                {otpVerified && (
                    <Typography
                        color="success.main"
                        sx={{ mt: 2 }}
                    >
                        ✓ OTP Verified
                    </Typography>
                )}

            </DialogContent>

            <DialogActions>

                <Button onClick={onClose}>
                    Cancel
                </Button>

                <Button
                    variant="contained"
                    disabled={!otpVerified}
                >
                    Update Password
                </Button>

            </DialogActions>

            <OtpVerificationDialog
                open={openOtpDialog}
                mobileNumber={mobileNumber}
                onClose={() => setOpenOtpDialog(false)}
                onVerified={() => {

                    setOtpVerified(true);
                    setOpenOtpDialog(false);

                }}
            />

        </Dialog>

    );

}

export default ChangePasswordDialog;