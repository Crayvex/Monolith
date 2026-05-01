import { Route, Routes } from "react-router-dom"
import Landing from "./Pages/Landing"
import Login from "./Pages/Login"

const App = () => {
  return (
    <main>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </main>
  )
}

export default App