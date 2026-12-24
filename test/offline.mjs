// Preloaded in every offline test process, including CLI children.
import net from 'node:net';
const connect = net.Socket.prototype.connect;
net.Socket.prototype.connect = function (...args) {
  const first = Array.isArray(args[0]) ? args[0][0] : args[0];
  const host = typeof first === 'object' ? first.host : args[1];
  if (host && !['127.0.0.1', '::1'].includes(host))
    throw new Error('External TCP disabled in offline tests.');
  return connect.apply(this, args);
};
