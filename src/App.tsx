import './App.css'
import { TypingEditor } from './components/TypingEditor/TypingEditor'
import data from './assets/data.json'

function App() {


  return (
    <section className="flex justify-center px-60 h-screen" style={{backgroundColor: "#121212"}}>
      <section className="h-full w-full py-40 px-5" style={{backgroundColor: "#262626"}}>

         <TypingEditor passage={data.easy[0].text} />
      </section>
    </section>
  )
}

export default App
