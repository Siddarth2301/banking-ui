import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  TextField,
  MenuItem,
  Button,
  RadioGroup,
  FormControlLabel,
  Radio,
  FormLabel,
  FormControl,
  Stack,
  Checkbox,
  Autocomplete,
  Dialog,
  openOtpDialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from "@mui/material";

import { useState } from "react";



function Transfer() {
  const [transferType, setTransferType] = useState("sameBank");
  const [openOtpDialog, setOpenOtpDialog] = useState(false);
  const [errors, setErrors] = useState({});
  const [fromAccount, setFromAccount] = useState("");
  const [paymentMode, setPaymentMode] = useState("");

  const [formData, setFormData] = useState({
    fromAccount: "",
    paymentMode: "",
    beneficiary: "",
    bankName: "",
    ifscCode: "",
    accountNumber: "",
    accountHolderName: "",
    mobileNumber: "",
    email: "",
    amount: "",
    remarks: "",
    bank: ""
  });

  const [mobileNumber, setMobileNumber] =
    useState("9876543210");

  const [generatedOtp, setGeneratedOtp] =
    useState("");

  const ifscCodes = [
    {
      ifsc: "SBIN0001234",
      bank: "State Bank of India",
      branch: "Chennai Main"
    },
    {
      ifsc: "HDFC0005678",
      bank: "HDFC Bank",
      branch: "T Nagar"
    }
  ];

  const handleVerify = () => {
    const otp = Math.floor(
      100000 + Math.random() * 900000
    );

    setGeneratedOtp(otp);

    alert(
      `SMS Sent To ${mobileNumber}

You have initiated a fund transfer from your Savings XXXX1234 through net banking.

If it's you, your OTP is ${otp}`
    );
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    setErrors({
      ...errors,
      [name]: validateField(name, value, transferType)
    });
  };

  const validateField = (name, value, transferType) => {
    switch (name) {

      case "fromAccount":
        return value ? "" : "Please select an account";

      case "paymentMode":
        return value ? "" : "Please select payment mode";

      case "beneficiary":

        if (
          transferType === "sameBank" &&
          !value
        ) {
          return "Please select beneficiary";
        }

        return "";

      case "amount":
        if (!value) {
          return "Amount is required";
        }

        if (Number(value) <= 0) {
          return "Amount must be greater than zero";
        }

        return "";

      case "accountNumber":
        if (!value) {
          return "Account Number is required";
        }

        if (!/^\d{10,18}$/.test(value)) {
          return "Account Number must be 10-18 digits";
        }

        return "";

      case "mobileNumber":
        if (!value) {
          return "Mobile Number is required";
        }

        if (!/^[6-9]\d{9}$/.test(value)) {
          return "Invalid Mobile Number";
        }

        return "";

      case "email":
        if (!value) {
          return "";
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
          return "Invalid Email Address";
        }

        return "";

      case "ifscCode":
        if (transferType === "otherBank" && !value) {
          return "IFSC Code is required";
        }

        if (!/^[A-Z]{4}0[A-Z0-9]{6}$/.test(value)) {
          return "Invalid IFSC Code";
        }

        return "";

      default:
        return "";
    }
  };


  // const validateForm = () => {
  //   const newErrors = {};

  //   Object.keys(formData).forEach((field) => {


  //     const error = validateField(
  //       field,
  //       formData[field],
  //       transferType
  //     );

  //     if (error) {
  //       newErrors[field] = error;
  //     }
  //   });

  //   setErrors(newErrors);

  //   return Object.keys(newErrors).length === 0;
  // };

  const validateForm = () => {
  const newErrors = {};

  const commonFields = [
    "fromAccount",
    "paymentMode",
    "amount"
  ];

  commonFields.forEach((field) => {
    const error = validateField(
      field,
      formData[field],
      transferType
    );

    if (error) {
      newErrors[field] = error;
    }
  });

  if (transferType === "sameBank") {

    const error = validateField(
      "beneficiary",
      formData.beneficiary,
      transferType
    );

    if (error) {
      newErrors.beneficiary = error;
    }

  } else {

    const otherBankFields = [
      "bank",
      "ifscCode",
      "accountNumber",
      "accountHolderName",
      "mobileNumber",
      "email"
    ];

    otherBankFields.forEach((field) => {

      const error = validateField(
        field,
        formData[field],
        transferType
      );

      if (error) {
        newErrors[field] = error;
      }
    });
  }

  setErrors(newErrors);

  return Object.keys(newErrors).length === 0;
};

  return (
    <Container maxWidth="lg">
      <Typography variant="h4" sx={{ mb: 3 }}>
        Fund Transfer
      </Typography>

      <Card>
        <CardContent>

          <Typography variant="h6" sx={{ mb: 2 }}>
            Transfer Details
          </Typography>

          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                select
                fullWidth
                name="fromAccount"
                label="From Account"
                value={formData.fromAccount}
                onChange={handleChange}
                error={!!errors.fromAccount}
                helperText={errors.fromAccount}
              >
                <MenuItem value="savings">
                  Savings - XXXX1234
                </MenuItem>
              </TextField>

              <Typography sx={{ mt: 2 }}>
                Available Balance: ₹50,000
              </Typography>

              <Button
                variant="text"
                size="small"
              >
                View Limits
              </Button>
            </Grid>

            <Grid item xs={12} md={6}>
              <TextField
                select
                fullWidth
                name="paymentMode"
                label="Payment Mode"
                onChange={handleChange}
                error={!!errors.paymentMode}
                helperText={errors.paymentMode}
              >
                <MenuItem value="NEFT">NEFT</MenuItem>
                <MenuItem value="RTGS">RTGS</MenuItem>
                <MenuItem value="IMPS">IMPS</MenuItem>
              </TextField>
            </Grid>
          </Grid>

          <FormControl sx={{ mt: 3 }}>
            <FormLabel>Transfer Type</FormLabel>

            <RadioGroup
              row
              value={transferType}
              onChange={(e) => setTransferType(e.target.value)}
            >
              <FormControlLabel
                value="sameBank"
                control={<Radio />}
                label="Same Bank"
              />

              {transferType === "sameBank" && (
                <Card sx={{ mt: 3 }}>
                  <CardContent>
                    <Typography variant="h6">
                      Existing Beneficiary Details
                    </Typography>
                    <TextField
                      select
                      fullWidth
                      name="beneficiary"
                      label="Beneficiary"
                      onChange={handleChange}
                      error={!!errors.beneficiary}
                      helperText={errors.beneficiary}
                    >
                      <MenuItem value="bene1">John Doe XXXXX3432</MenuItem>
                      <MenuItem value="bene2">Jane Smith XXXXXX1232</MenuItem>

                    </TextField>
                  </CardContent>
                </Card>
              )}

              <FormControlLabel
                value="otherBank"
                control={<Radio />}
                label="Other Bank"
              />

              {transferType === "otherBank" && (
                <Card sx={{ mt: 3 }}>
                  <CardContent>

                    <Typography variant="h6" sx={{ mb: 2 }}>
                      Other Bank Beneficiary Details
                    </Typography>

                    <Grid container spacing={3}>

                      <Grid item xs={12} md={6}>
                        <TextField
                          select
                          name="bank"
                          fullWidth
                          label="Select Bank"
                          onChange={handleChange}
                          error={!!errors.bank}
                          helperText={errors.bank}
                        >
                          <MenuItem value="sbi">
                            State Bank of India
                          </MenuItem>

                          <MenuItem value="hdfc">
                            HDFC Bank
                          </MenuItem>

                          <MenuItem value="icici">
                            ICICI Bank
                          </MenuItem>
                        </TextField>
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <Autocomplete
                          options={ifscCodes}
                          getOptionLabel={(option) =>
                            `${option.ifsc} - ${option.branch}`
                          }
                          onChange={(event, value) => {

                            setFormData({
                              ...formData,
                              ifscCode: value?.ifsc || ""
                            });

                            setErrors({
                              ...errors,
                              ifscCode: validateField(
                                "ifscCode",
                                value?.ifsc || "",
                                transferType
                              )
                            });
                          }}
                          renderInput={(params) => (
                            <TextField
                              {...params}
                              label="IFSC Code"
                              error={!!errors.ifscCode}
                              helperText={errors.ifscCode}
                            />
                          )}
                        />
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          name="accountNumber"
                          label="Account Number"
                          onChange={handleChange}
                          error={!!errors.accountNumber}
                          helperText={errors.accountNumber}
                        />
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          name="accountHolderName"
                          label="Account Holder Name"
                          onChange={handleChange}
                          error={!!errors.accountHolderName}
                          helperText={errors.accountHolderName}
                        />
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          name="mobileNumber"
                          label="Contact Number"
                          onChange={handleChange}
                          error={!!errors.mobileNumber}
                          helperText={errors.mobileNumber}
                        />
                      </Grid>

                      <Grid item xs={12} md={6}>
                        <TextField
                          name="email"
                          fullWidth
                          label="Email Address"
                          onChange={handleChange}
                          error={!!errors.email}
                          helperText={errors.email}
                        />
                      </Grid>
                    </Grid>

                    <FormControlLabel
                      control={<Checkbox />}
                      label="Save this account as beneficiary"
                    />

                  </CardContent>
                </Card>
              )}
            </RadioGroup>
          </FormControl>
          <Typography variant="h6" sx={{ mt: 4, mb: 2 }}>
            Transaction Details
          </Typography>

          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                name="amount"
                fullWidth
                type="number"
                label="Amount"
                value={formData.amount}
                onChange={handleChange}
                error={!!errors.amount}
                helperText={errors.amount}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Remarks"
              />
            </Grid>
          </Grid>

          <Stack
            direction="row"
            spacing={2}
            sx={{ mt: 4 }}
          >
            <Button variant="outlined">
              Cancel
            </Button>

            <Button
              variant="contained"
              onClick={() => {
                if (!validateForm()) {
                  return;
                }
                setOpenOtpDialog(true)
              }
              }
            >
              Proceed
            </Button>
          </Stack>

        </CardContent>
      </Card>
      <Dialog
        open={openOtpDialog}
        onClose={() => setOpenOtpDialog(false)}
      >
        <DialogTitle>
          Mobile Verification
        </DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            label="Mobile Number"
            value={mobileNumber}
            onChange={(e) =>
              setMobileNumber(e.target.value)
            }
            sx={{ mt: 1 }}
          />
        </DialogContent>

        <DialogActions>
          <Button
            onClick={() => setOpenOtpDialog(false)}
          >
            Cancel
          </Button>

          <Button
            variant="contained"
            onClick={handleVerify}
          >
            Verify
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

export default Transfer;