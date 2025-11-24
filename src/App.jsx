import './App.css';
import String from './Components/String';
import { Routes, Route } from 'react-router-dom';
import Boolean from './components/Boolean';
import Numbers from './components/Numbers';
import NavBar from './components/Navbar';

const App = () => {
  const moviename = "Geetha Govindam";
  const year = 2018;

  return (
    <>
      <header>
        <div className="title">
          <h1 className='titlename'>{moviename} {year}</h1>
        </div>
      </header>

      <NavBar/>

     
      <main style={{ marginTop: "20px" }}>
        <Routes>
          <Route path='/' element={<String />} />
          <Route path='/boolean' element={<Boolean/>} />
          <Route path='/numbers' element={<Numbers/>} />
        </Routes>
      </main>
    </>
  );
};

export default App;