import React, { useState } from 'react';

function Calculadora() {
  const [input, setInput] = useState('');
  const [resultado, setResultado] = useState('');

  const handleClick = (valor) => {
    setInput((prev) => prev + valor);
  };

  const calcular = () => {
    try {
      setResultado(eval(input)); // ⚠️ Apenas para fins educativos. Evite eval em produção!
    } catch {
      setResultado('Erro');
    }
  };

  const limpar = () => {
    setInput('');
    setResultado('');
  };

  return (
    <div style={{ maxWidth: 300, margin: 'auto', textAlign: 'center' }}>
      <h2>Calculadora</h2>
      <input type="text" value={input} readOnly style={{ width: '100%', fontSize: '1.5em' }} />
      <div style={{ margin: '10px 0' }}>
        <button onClick={limpar}>C</button>
        <button onClick={() => handleClick('+')}>+</button>
        <button onClick={() => handleClick('-')}>-</button>
        <button onClick={() => handleClick('')}></button>
        <button onClick={() => handleClick('/')}>/</button>
      </div>
      <div>
        {[1,2,3,4,5,6,7,8,9,0].map((num) => (
          <button key={num} onClick={() => handleClick(num.toString())}>
            {num}
          </button>
        ))}
        <button onClick={() => handleClick('.')}>.</button>
        <button onClick={calcular}>=</button>
      </div>
      <h3>Resultado: {resultado}</h3>
    </div>
  );
}

export default Calculadora;
