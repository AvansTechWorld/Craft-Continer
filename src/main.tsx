import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./styles.css";
import { ConvexProvider, ConvexReactClient } from "convex/react";

const url = (import.meta.env.VITE_CONVEX_URL as string | undefined) || "https://placeholder.convex.cloud";
const client = new ConvexReactClient(url);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <ConvexProvider client={client}><App /></ConvexProvider>
  </React.StrictMode>
);