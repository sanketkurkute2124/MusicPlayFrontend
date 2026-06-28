import React, { useEffect, useRef, useState } from "react";

function Player({ song }) {
  const audioRef = useRef();
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (song && audioRef.current) {
      audioRef.current.pause();
      audioRef.current.load();
      audioRef.current.play().catch(() => {});
      setIsPlaying(true);
    }
  }, [song]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  return (
    <div className="player">
      {song ? (
        <>
          <h3>{song.title}</h3>
          <p>{song.artist}</p>

          <audio ref={audioRef} controls style={{ width: "100%" }}>
            <source src={song.url} />
          </audio>

          <button onClick={togglePlay}>
            {isPlaying ? "Pause ⏸️" : "Play ▶️"}
          </button>
        </>
      ) : (
        <p>Select a song</p>
      )}
    </div>
  );
}

export default Player;