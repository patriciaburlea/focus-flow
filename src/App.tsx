import { useEffect, useState } from "react";
import "./App.css";
import Timer from "./components/timer/Timer";
import TrackedList from "./components/tracked-list/TrackedList";
import { ActiveWindow } from "./types/ActiveWindow";

function App() {
  const [windowActivities, setWindowActivities] = useState<ActiveWindow[]>([]);

  useEffect(() => {
    const handler = (msg: ActiveWindow) => {
      setWindowActivities((prev) => {
        const exists = prev.find((w) => w.id === msg.id);
        return exists
          ? [msg, ...prev.filter((w) => w.id !== msg.id)]
          : [msg, ...prev];
      });
    };

    window.electronAPI.onMessage(handler);

    return () => {
      window.electronAPI.removeMessageListener(handler);
    };
  }, []);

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
