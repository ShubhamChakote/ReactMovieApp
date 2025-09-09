import './css/App.css'
import MovieCard from './components/MovieCard'
import NavBar from './components/NavBar'
import Favorite from './pages/Favorites'
import Home from './pages/home'
import { Routes, Route } from 'react-router-dom'

function App() {
  

  return (
    <div>
      <div>
        <NavBar/>
      </div>
      <main className='main-content'>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/favorites' element={<Favorite/>}/>
        </Routes>
      </main>
    </div>
  )
}

export default App
