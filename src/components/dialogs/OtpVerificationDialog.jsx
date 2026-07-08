import { useEffect, useState } from "react";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Typography,
  Divider,
  Alert
} from "@mui/material";

function OtpVerificationDialog({
  open,
  onClose,
  mobileNumber,
  onVerified
}) {

  const [generatedOtp, setGeneratedOtp] = useState("");
  const [enteredOtp, setEnteredOtp] = useState("");
  const [countdown, setCountdown] = useState(30);
  const [error, setError] = useState("");

  useEffect(() => {

    if (open) {

      const otp = Math.floor(
        100000 + Math.random() * 900000
      ).toString();

      setGeneratedOtp(otp);
      setEnteredOtp("");
      setCountdown(30);
      setError("");

    }

  }, [open]);

  useEffect(() => {

    if (!open || countdown <= 0)
      return;

    const timer = setInterval(() => {
      setCountdown((previous) => previous - 1);
    }, 1000);

    return () => clearInterval(timer);

  }, [open, countdown]);

  const handleVerify = () => {

    if (enteredOtp !== generatedOtp) {
      setError("Invalid OTP");
      return;
    }

    onVerified();

  };

  const resendOtp = () => {

    const otp = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    setGeneratedOtp(otp);
    setEnteredOtp("");
    setCountdown(30);
    setError("");

  };

  return (

    <Dialog
      open={open}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
    >

      <DialogTitle>
        OTP Verification
      </DialogTitle>

      <DialogContent>

        <Typography sx={{ mt: 1 }}>
          OTP will be sent to
        </Typography>

        <Typography
          fontWeight="bold"
          sx={{ mb: 2 }}
        >
          {mobileNumber}
        </Typography>

        <Divider sx={{ mb: 2 }} />

        <Alert severity="info">

          <Typography variant="body2">

            A password change request has been initiated.

            <br />

            <br />

            <b>Your OTP is {generatedOtp}</b>

          </Typography>

        </Alert>

        <TextField
          fullWidth
          sx={{ mt: 3 }}
          label="Enter OTP"
          value={enteredOtp}
          onChange={(e) => {
            setEnteredOtp(e.target.value);
            setError("");
          }}
        />

        {error && (

          <Typography
            color="error"
            sx={{ mt: 1 }}
          >
            {error}
          </Typography>

        )}

        <Button
          sx={{ mt: 2 }}
          disabled={countdown > 0}
          onClick={resendOtp}
        >
          {
            countdown > 0
              ? `Resend OTP in ${countdown}s`
              : "Resend OTP"
          }
        </Button>

      </DialogContent>

      <DialogActions>

        <Button onClick={onClose}>
          Cancel
        </Button>

        <Button
          variant="contained"
          onClick={handleVerify}
        >
          Verify OTP
        </Button>

      </DialogActions>

    </Dialog>

  );

}

export default OtpVerificationDialog;