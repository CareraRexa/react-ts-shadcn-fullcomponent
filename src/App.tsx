import { BrowserRouter as Router, Routes,Route } from 'react-router-dom';
import Onboarding from './Pages/Onboarding';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Onboarding/>} />
      </Routes>
    </Router>
  )
}

export default App