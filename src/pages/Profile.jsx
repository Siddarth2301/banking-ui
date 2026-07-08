import { useState } from "react";

import {
  Container,
  Typography,
  Card,
  CardContent,
  Tabs,
  Tab,
  Box
} from "@mui/material";

import PersonalInfo from "../components/profile/personalInfo";
import Security from "../components/profile/security";
import Preferences from "../components/profile/preferences";
import Activity from "../components/profile/activity";

function Profile() {
  const [tab, setTab] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTab(newValue);
  };

  return (
    <Container maxWidth="lg" sx={{ mt: 3, mb: 4 }}>
      <Typography
        variant="h4"
        fontWeight="bold"
        gutterBottom
      >
        My Profile
      </Typography>

      <Typography
        variant="body1"
        color="text.secondary"
        sx={{ mb: 3 }}
      >
        View and manage your personal information, security settings and preferences.
      </Typography>

      <Card elevation={3}>
        <CardContent>

          <Tabs
            value={tab}
            onChange={handleTabChange}
            variant="scrollable"
            scrollButtons="auto"
          >
            <Tab label="Personal Information" />
            <Tab label="Security" />
            <Tab label="Preferences" />
            <Tab label="Activity" />
          </Tabs>

          <Box sx={{ mt: 3 }}>
            {tab === 0 && <PersonalInfo />}
            {tab === 1 && <Security />}
            {tab === 2 && <Preferences />}
            {tab === 3 && <Activity />}
          </Box>

        </CardContent>
      </Card>
    </Container>
  );
}

export default Profile;