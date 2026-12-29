/**
 * El proyecto usa siempre el puerto de angular.json. Si está ocupado, `ng serve` ofrecería
 * otro al azar; aquí se avisa antes, porque casi siempre es que el proyecto ya está abierto.
 */
import { readFileSync } from 'node:fs';
import { createServer } from 'node:net';

const { projects } = JSON.parse(readFileSync(new URL('../angular.json', import.meta.url), 'utf8'));
const { port } = projects.SantaMariaLaura.architect.serve.options;

const prueba = createServer();
prueba.once('error', (error) => {
  if (error.code !== 'EADDRINUSE') throw error;
  console.error(
    `\nEl puerto ${port} ya está en uso: lo más probable es que el proyecto ya esté abierto.\n` +
      `Míralo en http://localhost:${port}/ o cierra la otra terminal con Ctrl+C y repite.\n`,
  );
  process.exitCode = 1;
});
prueba.listen(port, 'localhost', () => prueba.close());
