import React, { useState } from "react";
import MusicList from "./components/MusicList";
import Player from "./components/Player";
import "./App.css";

function App() {
  const [currentSong, setCurrentSong] = useState(null);

  return (
    <>
      <MusicList setCurrentSong={setCurrentSong} />
      <Player song={currentSong} />
    </>
  );
}

export default App;