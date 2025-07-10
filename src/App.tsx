
import React from 'react';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HelmetProvider } from 'react-helmet-async';
import { AuthProvider } from "@/contexts/AuthContext";
import { NotificationProvider } from "@/contexts/NotificationContext";
import { FlagBlockProvider } from "@/contexts/FlagBlockContext";
import Index from "./pages/Index";
import Category from "./pages/Category";
import Categories from "./pages/Categories";
import Trending from "./pages/Trending";
import AppListing from "./pages/AppListing";
import SubmitApp from "./pages/SubmitApp";
import Auth from "./pages/Auth";
import Profile from "./pages/Profile";
import Notifications from "./pages/Notifications";
import Messages from "./pages/Messages";
import Badges from "./pages/Badges";
import BlockedUsers from "./pages/BlockedUsers";
import AdminDashboard from "./pages/AdminDashboard";
import AppModeration from "./pages/moderation/AppModeration";
import AppDetailsPage from "./pages/moderation/AppDetails";
import FlaggedApps from "./pages/moderation/FlaggedApps";
import CommentModeration from "./pages/moderation/CommentModeration";
import ReviewModeration from "./pages/moderation/ReviewModeration";
import PostDetails from "./pages/PostDetails";
import AppIframe from "./pages/AppIframe";
import AppInvestigation from "./pages/AppInvestigation";
import NotFound from "./pages/NotFound";
import { AdminProtectedRoute } from "./components/admin/AdminProtectedRoute";

const queryClient = new QueryClient();

function App() {
  return (
    <HelmetProvider>
      <TooltipProvider>
        <QueryClientProvider client={queryClient}>
          <AuthProvider>
            <FlagBlockProvider>
              <NotificationProvider>
                <BrowserRouter>
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="/category/:category" element={<Category />} />
                  <Route path="/categories" element={<Categories />} />
                  <Route path="/trending" element={<Trending />} />
                  <Route path="/app/:slug" element={<AppListing />} />
                  <Route path="/submit-app" element={<SubmitApp />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/profile/:userId?" element={<Profile />} />
                  <Route path="/notifications" element={<Notifications />} />
                  <Route path="/messages" element={<Messages />} />
                  <Route path="/badges" element={<Badges />} />
                  <Route path="/blocked-users" element={<BlockedUsers />} />
                  <Route path="/dashboard" element={
                    <AdminProtectedRoute>
                      <AdminDashboard />
                    </AdminProtectedRoute>
                  } />
                  <Route path="/moderation/apps" element={
                    <AdminProtectedRoute>
                      <AppModeration />
                    </AdminProtectedRoute>
                  } />
                  <Route path="/moderation/apps/:appId" element={
                    <AdminProtectedRoute>
                      <AppDetailsPage />
                    </AdminProtectedRoute>
                  } />
                  <Route path="/moderation/flagged-apps" element={
                    <AdminProtectedRoute>
                      <FlaggedApps />
                    </AdminProtectedRoute>
                  } />
                  <Route path="/moderation/comments" element={
                    <AdminProtectedRoute>
                      <CommentModeration />
                    </AdminProtectedRoute>
                  } />
                  <Route path="/moderation/reviews" element={
                    <AdminProtectedRoute>
                      <ReviewModeration />
                    </AdminProtectedRoute>
                  } />
                  <Route path="/post/:slug" element={<PostDetails />} />
                  <Route path="/app/:slug/iframe" element={<AppIframe />} />
                  <Route path="/app/:slug/investigation" element={<AppInvestigation />} />
                  <Route path="*" element={<NotFound />} />
                  </Routes>
                </BrowserRouter>
                <Toaster />
                <Sonner />
              </NotificationProvider>
            </FlagBlockProvider>
          </AuthProvider>
        </QueryClientProvider>
      </TooltipProvider>
    </HelmetProvider>
  );
}

export default App;
