import { useState, useEffect } from 'react';
import './App.css';
import Copa from './Components/Copa';
import Tronco from './Components/Tronco';
import Maceta from './Components/Maceta';
import Boton from './Components/Boton';

function App() {
  const [magia, setMagia] = useState(false);

  useEffect(() => {
    document.title = 'FELIZ NAVIDAD!!';
  }, []);

  return (
    <div className="app">
      <h1 className={magia ? 'titulo' : 'titulo oculto'}>¡FELIZ NAVIDAD 2026!</h1>
      <div className="arbol">
        <Copa magia={magia} />
        <Tronco />
        <Maceta />
      </div>
      <Boton onClick={() => setMagia(!magia)} />
    </div>
  );
}

export default App;
