import React, { useEffect, useState } from "react";
import axios from "axios";

function MusicList({ setCurrentSong }) {
  const [songs, setSongs] = useState([]);

  useEffect(() => {
    axios
      .get("https://musicplay-jhpn.onrender.com/api/Songs")
      .then((res) => setSongs(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="music-list">
      {songs.map((song) => (
        <div
          key={song.id}
          className="song-card"
          onClick={() => setCurrentSong(song)}
        >
          <h3>{song.title}</h3>
          <p>{song.artist}</p>
        </div>
      ))}
    </div>
  );
}

export default MusicList;