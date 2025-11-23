import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ConfigProvider } from "antd";
import { VideoProvider } from "./context/VideoContext";
import { NotificationProvider } from "./context/NotificationContext";
import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import EmailVerification from "./components/EmailVerification";
import Dashboard from "./components/Dashboard";
import HelpAndSupport from "./components/HelpAndSupport";
import Guide from "./components/Guide";
import Videos from "./components/Videos";
import Privacy from "./components/Privacy";
import Terms from "./components/Terms";
import PopularVideos from "./components/PopularVideos";
import VideoManagement from "./components/VideoManagement";

function App() {
  return (
    <ConfigProvider
      notification={{
        placement: 'topRight',
        top: 24,
        duration: 5,
        rtl: false,
      }}
    >
      <VideoProvider>
        <NotificationProvider>
          <Router>
            <Routes>
              <Route path="/" element={<RegisterForm />} />
              <Route path="/login" element={<LoginForm />} />
              <Route path="/verify-email" element={<EmailVerification />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/help" element={<HelpAndSupport />} />
              <Route path="/guide" element={<Guide />} />
              <Route path="/videos" element={<Videos />} />
              <Route path="/popular-videos" element={<PopularVideos />} />
              <Route path="/video-management" element={<VideoManagement />} />
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
            </Routes>
          </Router>
        </NotificationProvider>
      </VideoProvider>
    </ConfigProvider>
  );
}

export default App;
