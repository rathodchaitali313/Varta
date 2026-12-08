// Runs the Vite dev server and the local API server together for development.
import { spawn } from 'node:child_process';

const children = [];

const vite = spawn('npx', ['vite', '--port', '5173'], { stdio: 'inherit' });
children.push(vite);

const api = spawn('npx', ['tsx', 'scripts/dev-api-server.ts'], { stdio: 'inherit' });
children.push(api);

const stop = () => {
  for (const child of children) child.kill();
  process.exit(0);
};

process.on('SIGINT', stop);
process.on('SIGTERM', stop);

for (const child of children) {
  child.on('exit', (code) => {
    if (code !== 0 && code !== null) {
      stop();
    }
  });
}
