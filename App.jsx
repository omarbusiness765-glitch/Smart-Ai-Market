import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';

// Page Imports
import Home from './pages/Home';
import Marketplace from './pages/Marketplace';
import Freelancers from './pages/Freelancers';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Messages from './pages/Messages';

// Admin Imports
import AdminLayout from './components/admin/AdminLayout';
import AdminOverview from './pages/admin/Overview';
import AdminUsers from './pages/admin/Users';
import AdminOrders from './pages/admin/Orders';
import AdminProjects from './pages/admin/Projects';
import AdminMessages from './pages/admin/Messages';
import AdminReviews from './pages/admin/Reviews';
import AdminPayments from './pages/admin/Payments';
import AdminFreelancers from './pages/admin/Freelancers';

const App = () => {
    return (
        <AuthProvider>
            <Router>
                <Navbar />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/marketplace" element={<Marketplace />} />
                        <Route path="/freelancers" element={<Freelancers />} />

                        {/* Auth Routes */}
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />

                        {/* Protected Routes */}
                        <Route path="/dashboard" element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        } />
                        <Route path="/messages" element={
                            <ProtectedRoute>
                                <Messages />
                            </ProtectedRoute>
                        } />

                        {/* Admin Routes */}
                        <Route path="/admin" element={
                            <ProtectedRoute allowedRoles={['admin']}>
                                <AdminLayout />
                            </ProtectedRoute>
                        }>
                            <Route index element={<AdminOverview />} />
                            <Route path="users" element={<AdminUsers />} />
                            <Route path="freelancers" element={<AdminFreelancers />} />
                            <Route path="orders" element={<AdminOrders />} />
                            <Route path="projects" element={<AdminProjects />} />
                            <Route path="messages" element={<AdminMessages />} />
                            <Route path="reviews" element={<AdminReviews />} />
                            <Route path="payments" element={<AdminPayments />} />
                            <Route path="*" element={<div>Module under construction...</div>} />
                        </Route>
                    </Routes>
                </main>
            </Router>
        </AuthProvider>
    );
};

export default App;
