import {
    AppBar,
    Toolbar,
    Typography,
    Drawer,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Box
} from "@mui/material";

import DashboardIcon from "@mui/icons-material/Dashboard";
import AccountBalanceIcon from "@mui/icons-material/AccountBalance";
import CreditCardIcon from "@mui/icons-material/CreditCard";
import SwapHorizIcon from "@mui/icons-material/SwapHoriz";
import PeopleIcon from "@mui/icons-material/People";
import QrCodeIcon from "@mui/icons-material/QrCode";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SettingsIcon from "@mui/icons-material/Settings";

import { useNavigate } from "react-router-dom";

const drawerWidth = 240;

function Layout({ children }) {
    const navigate = useNavigate();

    return (
        <Box sx={{ display: "flex" }}>
            <AppBar
                position="fixed"
                sx={{
                    zIndex: (theme) => theme.zIndex.drawer + 1
                }}
            >
                <Toolbar>
                    <Typography variant="h6">
                        Net Banking
                    </Typography>
                </Toolbar>
            </AppBar>

            <Drawer
                variant="permanent"
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    "& .MuiDrawer-paper": {
                        width: drawerWidth,
                        boxSizing: "border-box"
                    }
                }}
            >
                <Toolbar />

                <List>
                    <ListItemButton onClick={() => navigate("/dashboard")}>
                        <ListItemText primary="Dashboard" />
                    </ListItemButton>

                    <ListItemButton onClick={() => navigate("/account-details")}>
                        <ListItemText primary="Account Details" />
                    </ListItemButton>

                    <ListItemButton onClick={() => navigate("/cards")}>
                        <ListItemText primary="Cards" />
                    </ListItemButton>

                    <ListItemButton onClick={() => navigate("/transfer")}>
                        <ListItemIcon>
                            <SwapHorizIcon />
                        </ListItemIcon>
                        <ListItemText primary="Transfer" />
                    </ListItemButton>
                    <ListItemButton onClick={() => navigate("/payer")}>
                        <ListItemText primary="Payee" />
                    </ListItemButton>

                    <ListItemButton onClick={() => navigate("/upi")}>
                        <ListItemText primary="UPI" />
                    </ListItemButton>

                    <ListItemButton onClick={() => navigate("/upi-lite")}>
                        <ListItemText primary="UPI Lite" />
                    </ListItemButton>

                    <ListItemButton onClick={() => navigate("/profile")}>
                        <ListItemText primary="Profile" />
                    </ListItemButton>

                    <ListItemButton onClick={() => navigate("/settings")}>
                        <ListItemText primary="Settings" />
                    </ListItemButton>
                </List>
            </Drawer>

            <Box
                component="main"
                sx={{
                    flexGrow: 1,
                    p: 3
                }}
            >
                <Toolbar />
                {children}
            </Box>
        </Box>
    );
}

export default Layout;