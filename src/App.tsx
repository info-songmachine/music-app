import { useState } from "react";
import LiveScreen from "./components/LiveScreen";

function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(32);

  return (
    <LiveScreen
      concert={{
        artist: "Billie Holiday",
        title: "Live at Smoke & Velvet",
        venue: "Stockholm Jazz Room",
        year: 1958,
        tracks: [
          { id: "1", title: "My Man" },
          { id: "2", title: "Lover Man" },
          { id: "3", title: "Strange Fruit" },
        ],
      }}
      track={{
        id: "2",
        title: "Lover Man",
      }}
      trackIndex={1}
      isPlaying={isPlaying}
      progress={progress}
      currentTime={76}
      duration={221}
      onTogglePlay={() => setIsPlaying((v) => !v)}
      onNext={() => setProgress((p) => Math.min(100, p + 10))}
      onPrev={() => setProgress((p) => Math.max(0, p - 10))}
      onConcertClick={() => alert("Konsertsida kommer sen")}
      onSeek={(percent) => setProgress(percent)}
    />
  );
}

export default App;