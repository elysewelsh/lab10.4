import './App.css'
import { Link, Route, Routes } from 'react-router-dom'
import Posts from './lib/Posts'
import Blogs from './pages/Blogs'
import BlogDetails from './pages/BlogDetails'
import Admin from './pages/Admin'
import Login from './pages/Login'
import Home from './pages/Home'
import NavBar from './components/NavBar'
import { useState, createContext } from 'react'

// Create a context (AuthContext) to manage the authentication state.
// The context should provide:
// isAuthenticated: A boolean indicating the user’s login status.
// login(): A function to simulate logging in (sets isAuthenticated to true).
// logout(): A function to simulate logging out (sets isAuthenticated to false).

export const AuthContext = createContext();

function App() {

    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const login = () => setIsAuthenticated(true)

    const logout = () => setIsAuthenticated(false)


  return (
    <AuthContext.Provider value={{isAuthenticated, login, logout}}>
     <nav>
        <NavBar/>
        <Link to="/">Home</Link>
      </nav>

      {/* This is a dynamic route that should render a single blog post. It must use the slug 
      from the URL to find and display the correct post’s title and content from your mock data.
If a post with the given slug cannot be found, it should display a “Post not found” message. */}
<Routes>
        <Route path="/" element={<Home />} />
        <Route path="/blog" element={<Blogs />} />
        <Route path="/blog/:slug" element={<BlogDetails />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      </AuthContext.Provider>
  )
}

export default App
