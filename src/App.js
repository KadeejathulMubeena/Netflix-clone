import './App.css';
import Banner from './Components/Banner/Banner';
import Navbar from './Components/Navbar/Navbar';
import RowPost from './Components/RowPost/RowPost';
import { ActionMovies,originals,ComedyMovies,HorrorMovies,RomanceMovies,Documentaries } from './urls';


function App() {
  return (
    <div className="App">
      <Navbar />
      <Banner />
      <RowPost url={originals} title="Netflix Originals"/>
      <RowPost url={ActionMovies} title="Action Movies" isSmall/>
      <RowPost url={ComedyMovies} title="Comedy Movies" isSmall/>
      <RowPost url={HorrorMovies} title="Horror Movies" isSmall/>
      <RowPost url={RomanceMovies} title="Romance Movies" isSmall/>
      <RowPost url={Documentaries} title="Documentaries" isSmall/>

    </div>
  );
}

export default App;
