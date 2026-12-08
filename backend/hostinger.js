// Hostinger entry point. Keeps startup asynchronous without top-level await,
// which is required by Hostinger's LiteSpeed Node.js loader.
import { startServer } from './server.js';

try {
  startServer();
} catch (err) {
  console.error('Failed to start G6 Creations API:', err);
  process.exit(1);
}
