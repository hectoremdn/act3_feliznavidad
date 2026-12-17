const ALTO = 7;

const anchoFila = (fila) => 2 * Math.ceil(fila / 2) + 1;

const LUCES = [
  [0],
  [0],
  [2],
  [1, 3],
  [0, 4],
  [2, 5],
  [0, 3, 6],
];

function Copa({ magia }) {
  return (
    <>
      {Array.from({ length: ALTO }, (_, fila) => (
        <div className="fila" key={fila}>
          {Array.from({ length: anchoFila(fila) }, (_, col) => (
            <div
              key={col}
              className={magia && LUCES[fila].includes(col) ? 'cuadrado luz' : 'cuadrado copa'}
            />
          ))}
        </div>
      ))}
    </>
  );
}

export default Copa;
