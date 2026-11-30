import "./index.css";

import { MotionConfig } from "framer-motion";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import SmoothScrolling from "@/components/SmoothScrolling";

import App from "./App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <SmoothScrolling />
    {/* "user": skip transform/layout animations when the OS asks for reduced motion */}
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>,
);
