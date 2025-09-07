import React, { useState } from "react";
import logo from "./logo.svg";
import "./App.css";
import Timer from "./components/timer/Timer";
import { WindowActivity } from "./types/WindowActivity";
import TrackedList from "./components/tracked-list/TrackedList";

function App() {
  const [windowActivities] = useState<WindowActivity[]>([
    {
      id: "1",
      name: "VS Code",
      timeSpent: 3420,
      isActive: true,
      lastActive: "Active now",
    },
    {
      id: "2",
      name: "Chrome",
      timeSpent: 1800,
      isActive: false,
      lastActive: "2 min ago",
    },
    {
      id: "3",
      name: "Figma",
      timeSpent: 2100,
      isActive: false,
      lastActive: "5 min ago",
    },
    {
      id: "4",
      name: "Slack",
      timeSpent: 900,
      isActive: false,
      lastActive: "12 min ago",
    },
    {
      id: "5",
      name: "Terminal",
      timeSpent: 1200,
      isActive: false,
      lastActive: "8 min ago",
    },
  ]);

  return (
    <div className="container">
      <div className="mainSection">
        <Timer />
      </div>
      <div className="secondarySection">
        <TrackedList activities={windowActivities} />
      </div>
    </div>
  );
}

export default App;
