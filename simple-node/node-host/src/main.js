/**
 * 必须这样启动服务，直接把 main.js 内容改为 server.js 的话，启动会报如下错误：
 * Error: Cannot find module 'webpack/container/remote/node_remote/test'
 */

async function startServer(){
  await import('./server');
}

startServer().catch(console.error);
