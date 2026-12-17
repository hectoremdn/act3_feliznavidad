const ALTO = 5;
const ANCHO = 3;

function Tronco() {
  return (
    <>
      {Array.from({ length: ALTO }, (_, fila) => (
        <div className="fila" key={fila}>
          {Array.from({ length: ANCHO }, (_, col) => (
            <div className="cuadrado tronco" key={col} />
          ))}
        </div>
      ))}
    </>
  );
}

export default Tronco;
