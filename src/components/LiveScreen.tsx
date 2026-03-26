type Concert = {
  artist: string;
  title: string;
  venue: string;
  year: number;
  tracks: { id: string; title: string }[];
};

type Track = {
  id: string;
  title: string;
};

interface LiveScreenProps {
  concert: Concert;
  track: Track;
  trackIndex: number;
  isPlaying: boolean;
  progress: number;
  currentTime: number;
  duration: number;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrev: () => void;
  onConcertClick: () => void;
  onSeek?: (percent: number) => void;
}

function formatTime(seconds: number) {
  const safeSeconds = Math.max(0, Math.floor(seconds));
  const mins = Math.floor(safeSeconds / 60);
  const secs = safeSeconds % 60;
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

const LiveScreen = ({
  concert,
  track,
  trackIndex,
  isPlaying,
  progress,
  currentTime,
  duration,
  onTogglePlay,
  onNext,
  onPrev,
  onConcertClick,
  onSeek,
}: LiveScreenProps) => {
  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        minHeight: "100vh",
        overflow: "hidden",
        background:
          "radial-gradient(circle at 50% 30%, rgba(110, 10, 22, 0.28), transparent 60%), radial-gradient(ellipse at 50% 45%, rgba(80, 0, 10, 0.35), transparent 72%), #050506",
        color: "#f3e7dc",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
        padding: "64px 24px 32px",
        boxSizing: "border-box",
        fontFamily: 'Georgia, serif',
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse at 50% 38%, rgba(120, 10, 20, 0.16) 0%, rgba(70, 0, 10, 0.10) 38%, transparent 72%)",
          filter: "blur(24px)",
          opacity: 0.95,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 24,
          left: 20,
          right: 20,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 12,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          opacity: 0.9,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span
            style={{
              width: 8,
              height: 8,
              borderRadius: 999,
              background: "#b43a32",
              display: "inline-block",
            }}
          />
          <span>Live</span>
        </div>

        <div>
          {trackIndex + 1} / {concert.tracks.length}
        </div>
      </div>

      <div
        style={{
          position: "relative",
          zIndex: 1,
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          maxWidth: 320,
          width: "100%",
          transform: "translateY(20px)",
        }}
      >
        <p
          style={{
            fontSize: 11,
            letterSpacing: "0.38em",
            textTransform: "uppercase",
            marginBottom: 24,
            color: "#c6a15b",
            opacity: 0.8,
          }}
        >
          SongMachine Presents
        </p>

        <h1
          style={{
            fontSize: 58,
            lineHeight: 0.95,
            letterSpacing: "-0.02em",
            margin: 0,
            color: "#f3e7dc",
            textShadow: "0 1px 8px rgba(255,120,80,0.08)",
            fontWeight: 400,
          }}
        >
          {track.title}
        </h1>

        <p
          style={{
            fontSize: 24,
            color: "#e7d6cc",
            opacity: 0.9,
            marginTop: 28,
            marginBottom: 28,
            textShadow: "0 1px 6px rgba(255,120,80,0.06)",
          }}
        >
          {concert.artist}
        </p>

        <button
          onClick={onConcertClick}
          style={{
            background: "transparent",
            border: "none",
            color: "inherit",
            cursor: "pointer",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span
            style={{
              fontSize: 11,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#b8955a",
            }}
          >
            {concert.title}
          </span>

          <span
            style={{
              fontSize: 18,
              color: "#d7c0b1",
              opacity: 0.75,
              textShadow: "0 1px 4px rgba(255,120,80,0.05)",
            }}
          >
            {concert.venue} · {concert.year}
          </span>
        </button>
      </div>

      <div
        style={{
          width: "100%",
          maxWidth: 320,
          position: "relative",
          zIndex: 1,
          marginTop: 20,
        }}
      >
        <div
          onClick={(e) => {
            if (!onSeek) return;
            const rect = (e.currentTarget as HTMLDivElement).getBoundingClientRect();
            const percent = ((e.clientX - rect.left) / rect.width) * 100;
            onSeek(Math.max(0, Math.min(100, percent)));
          }}
          style={{ cursor: onSeek ? "pointer" : "default" }}
        >
          <div
            style={{
              width: "100%",
              height: 2,
              borderRadius: 999,
              overflow: "hidden",
              background: "#3a1618",
            }}
          >
            <div
              style={{
                width: `${progress}%`,
                height: "100%",
                background: "#b58a52",
              }}
            />
          </div>

          <div
            style={{
              marginTop: 8,
              display: "flex",
              justifyContent: "space-between",
              fontSize: 11,
              color: "#bfa79a",
              opacity: 0.75,
            }}
          >
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 32,
            marginTop: 28,
          }}
        >
          <button
            onClick={onPrev}
            style={{
              background: "transparent",
              border: "none",
              color: "#8f7a73",
              fontSize: 24,
              cursor: "pointer",
            }}
          >
            ⏮
          </button>

          <button
            onClick={onTogglePlay}
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              border: "none",
              cursor: "pointer",
              color: "white",
              fontSize: 20,
              background: "linear-gradient(to bottom, #7a0f19, #c1272d)",
              boxShadow: "0 0 18px rgba(120,18,28,0.22), 0 0 40px rgba(60,0,10,0.22)",
            }}
          >
            {isPlaying ? "❚❚" : "▶"}
          </button>

          <button
            onClick={onNext}
            style={{
              background: "transparent",
              border: "none",
              color: "#8f7a73",
              fontSize: 24,
              cursor: "pointer",
            }}
          >
            ⏭
          </button>
        </div>
      </div>
    </div>
  );
};

export default LiveScreen;