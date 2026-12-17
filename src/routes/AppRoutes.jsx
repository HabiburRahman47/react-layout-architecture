import { Routes, Route } from "react-router-dom";

import RequireAuth from "./RequireAuth";

import PublicLayout from "../layouts/PublicLayout";
import PrivateLayout from "../layouts/PrivateLayout";

import Home from "../pages/public/Home";
import About from "../pages/public/About";
import Login from "../pages/public/Login";

import Dashboard from "../pages/private/Dashboard";
import Tasks from "../pages/private/Tasks";
import Profile from "../pages/private/Profile";
import Billing from "../pages/private/Billing";

function AppRoutes() {
    return (
        <Routes>

            {/* Public Routes */}
            <Route element={<PublicLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/login" element={<Login />} />
            </Route>

            {/* Private Routes */}
            <Route element={<RequireAuth />}>
                <Route element={<PrivateLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/tasks" element={<Tasks />} />
                    <Route path="/profile" element={<Profile />} />
                    <Route path="/billing" element={<Billing />} />
                </Route>
            </Route>

            {/* <Route element={<PrivateLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/tasks" element={<Tasks />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/billing" element={<Billing />} />
            </Route> */}

        </Routes>
    );
}

export default AppRoutes;