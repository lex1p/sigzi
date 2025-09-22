import { Route, BrowserRouter as Router, Routes } from "react-router-dom"
import MainUi from "./components/MainUi"

function App() {


  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<MainUi />}/>
        </Routes>
      </Router>
    </>
  )
}

export default App
