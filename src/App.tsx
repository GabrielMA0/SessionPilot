import {
  Routes,
  Route
} from 'react-router-dom'

import {Home, BrowserNotDetected} from '@/pages'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route
        path="/browser-not-detected"
        element={<BrowserNotDetected />}
      />
    </Routes>
  )
}

export default App