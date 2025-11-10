"use strict";

module.exports.operaciones = async (event) => {
  const body = JSON.parse(event.body || '{}');
  const { operacion, a, b } = body;

  let resultado;

  switch (operacion) {
    case 'suma':
      resultado = a + b;
      break;
    case 'resta':
      resultado = a - b;
      break;
    case 'multiplicacion':
      resultado = a * b;
      break;
    case 'division':
      if (b === 0) {
        return {
          statusCode: 400,
          body: JSON.stringify({ error: "División por cero no permitida" }),
        };
      }
      resultado = a / b;
      break;
    default:
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Operación no válida. Usa suma, resta, multiplicacion o division." }),
      };
  }

  return {
    statusCode: 200,
    body: JSON.stringify({ resultado }),
  };
};
