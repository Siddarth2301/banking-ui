import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        primary: {
            main: "#2e7d32"
        },
        secondary: {
            main: "#1565c0"
        }
    }, typography: {
        h4: {
            fontWeight: 600
        },
        h5: {
            fontWeight: 500
        }
    }
});

export default theme;