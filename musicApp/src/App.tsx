import './App.css'
import {useState} from "react";

const tracks = [
    { id: 1, title: 'MusicFun soundtrack', url: 'https://musicfun.it-incubator.app/api/samurai-way-soundtrack.mp3',},
    { id: 2, title: 'MusicFun soundtrack instrumental', url: 'https://musicfun.it-incubator.app/api/samurai-way-soundtrack-instrumental.mp3',},
];

function App() {

    const [selectedTrackId , setSelectedTrackId] = useState(null);


  if (tracks === null){
      return <div>
          <h1>MusicFun</h1>
          <span>Loading....</span>
      </div>
  }

  if (tracks.length === 0){
      return <div>
          <h1>MusicFun</h1>
          <span>No Tracks</span>
      </div>
  }

  return (
    <div>
      <h1>MusicFun Player</h1>
        <button onClick={() => {
            setSelectedTrackId(null);
        }}>Reset selection</button>
      <ul>
          {tracks.map((track, id) => {
              return <li key={id} style={{
                  border: track.id === selectedTrackId ? '1px solid green' : 'none',
              }}>
                  <div onClick={() => {
                      setSelectedTrackId(track.id)
                  }}>
                      {track.title}
                  </div>
                  <audio src={track.url} controls></audio>
              </li>
          })}
      </ul>
    </div>
  )
}

export default App
