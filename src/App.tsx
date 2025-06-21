
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import { AdminProtectedRoute } from "@/components/admin/AdminProtectedRoute";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import SubmitApp from "./pages/SubmitApp";
import AppListing from "./pages/AppListing";
import AppIframe from "./pages/AppIframe";
import Profile from "./pages/Profile";
import Badges from "./pages/Badges";
import Messages from "./pages/Messages";
import Notifications from "./pages/Notifications";
import PostDetails from "./pages/PostDetails";
import AdminDashboard from "./pages/AdminDashboard";
import AppInvestigation from "./pages/AppInvestigation";
import NotFound from "./pages/NotFound";
import Categories from "./pages/Categories";
import Category from "./pages/Category";
import Trending from "./pages/Trending";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <AuthProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/auth" element={<Auth />} />
            <Route path="/submit-app" element={<SubmitApp />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/category/:category" element={<Category />} />
            <Route path="/trending" element={<Trending />} />
            <Route path="/app/:slug" element={<AppIframe />} />
            <Route path="/app/:slug/details" element={<AppListing />} />
            <Route path="/post/:slug" element={<PostDetails />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/profile/:userId" element={<Profile />} />
            <Route path="/badges" element={<Badges />} />
            <Route path="/messages" element={<Messages />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route 
              path="/dashboard" 
              element={
                <AdminProtectedRoute>
                  <AdminDashboard />
                </AdminProtectedRoute>
              } 
            />
            <Route 
              path="/admin/investigate/:appId" 
              element={
                <AdminProtectedRoute>
                  <AppInvestigation />
                </AdminProtectedRoute>
              } 
            />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
