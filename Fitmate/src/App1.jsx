// All Component are develop here
import Navbar from "./component/Navbar";
import HomePage from './component/Home';
import { Routes, Route } from "react-router-dom";
import Recomendation from "./component/Recomendation";
import Account from "./component/Account";
function App1() {
  return (
    <>
      <Navbar />


      <Routes>
        <Route path="/" element={<HomePage />} />
        {/* ...other routes */}
        <Route path="/exercise-Recommendation" element={<Recomendation />} />
        {/* ...other routes */}
        <Route path="/exercise-Account" element={<Account />} />

      </Routes>
    </>
  )
}

export default App1;