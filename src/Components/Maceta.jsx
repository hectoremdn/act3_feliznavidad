const ALTO = 2;
const ANCHO = 5;

function Maceta() {
  return (
    <>
      {Array.from({ length: ALTO }, (_, fila) => (
        <div className="fila" key={fila}>
          {Array.from({ length: ANCHO }, (_, col) => (
            <div className="cuadrado maceta" key={col} />
          ))}
        </div>
      ))}
    </>
  );
}

export default Maceta;
