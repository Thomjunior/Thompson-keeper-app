import { createRoot } from 'react-dom/client'

import { BrowserRouter } from 'react-router-dom'
import Ap from './Ap'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Ap />
  </BrowserRouter>,
)
