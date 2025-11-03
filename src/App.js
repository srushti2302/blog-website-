import { Route, Routes } from 'react-router-dom';
import './App.css';
import TopBar from './components/topbar/TopBar';
import Home from './pages/home/Home';
import Login from './pages/login/Login';
import Register from './pages/Register/Register';
import Setting from './pages/settings/Setting';
import Single from './pages/single/Single';
import Write from './pages/write/Write';
import About from './pages/AboutMe.js/About';

function App() {
  const currentUser = true;
  return (
    <>
      <TopBar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/posts" element={<Home />} />
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login />}/>
        <Route path="/post" element={<Single />}/>
        <Route path="/write" element={currentUser ? <Write /> : <Login />} />
        <Route path="/settings" element={<Setting />}/>
        <Route path='/about' element={<About/>}/>
      </Routes>
    </>
  );
}

export default App;
