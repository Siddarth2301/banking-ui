import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Transfer from "./pages/Transfer";
import Transactions from "./pages/Transactions";
import Profile from "./pages/Profile";

import AccountDetails from "./pages/AccountDetails";
import Cards from "./pages/Cards";
import Payer from "./pages/payer";
import UPI from "./pages/UPI";
import UPILite from "./pages/UPILite";
import Settings from "./pages/Settings";
import Layout from "./components/Layout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/account-details" element={<AccountDetails />} />
        <Route path="/" element={<Login />} />
        <Route
          path="/dashboard"
          element={
            <Layout>
              <Dashboard />
            </Layout>
          }
        />
        <Route
          path="/transfer"
          element={
            <Layout>
              <Transfer />
            </Layout>
          }
        />
        <Route
          path="/transactions"
          element={
            <Layout>
              <Transactions />
            </Layout>
          }
        />
        <Route
          path="/profile"
          element={
            <Layout>
              <Profile />
            </Layout>
          }
        />
        <Route
          path="/cards"
          element={
            <Layout>
              <Cards />
            </Layout>
          }
        />
        <Route
          path="/payer"
          element={
            <Layout>
              <Payer />
            </Layout>
          }
        /><Route
          path="/upi"
          element={
            <Layout>
              <UPI />
            </Layout>
          }
        />
        <Route
          path="/upi-lite"
          element={
            <Layout>
              <UPILite />
            </Layout>
          }
        />
        <Route
          path="/settings"
          element={
            <Layout>
              <Settings />
            </Layout>
          }
        />
        <Route path="/login" element={<Login />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;