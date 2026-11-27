const { sumar, construirSaludo } = require('./index');

test('suma dos números correctamente', () => {
  expect(sumar(2, 3)).toBe(5);
});

test('construye el mensaje de saludo esperado', () => {
  expect(construirSaludo('Estudiante')).toBe('Hola, Estudiante. Pipeline CI activo.');
});