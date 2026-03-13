import './App.css'

function App() {
  // const [count, setCount] = useState(0)

  const tracks = [
    { id: 1, title: 'MusicFun soundtrack', url: 'https://musicfun.it-incubator.app/api/samurai-way-soundtrack.mp3',},
    { id: 2, title: 'MusicFun soundtrack instrumental', url: 'https://musicfun.it-incubator.app/api/samurai-way-soundtrack-instrumental.mp3',},
  ];

  // const newLiReactElements = tracks.map((track) => {
  //     return <li>
  //         <div>
  //             {track.title}
  //         </div>
  //         <audio src={track.url} controls></audio>
  //     </li>
  // })

  return (
    <div>
      <h1>MusicFun Player</h1>
      <ul>
          {tracks.map((track, id) => {
              return <li key={id}>
                  <div>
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
