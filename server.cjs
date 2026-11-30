'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const port = Number(process.env.PORT) || 3000;
const mime = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.jpg':'image/jpeg','.svg':'image/svg+xml'};
const publicFiles = new Set(['index.html','styles.css','app.js','products.js','assets/favicon.svg',...Array.from({length:15},(_,i)=>`assets/product-${String(i+1).padStart(2,'0')}.jpg`)]);
http.createServer((request, response) => {
  if(!['GET','HEAD'].includes(request.method)){response.writeHead(405,{'Allow':'GET, HEAD'});response.end();return;}
  let file;
  try { file = decodeURIComponent(new URL(request.url,'http://localhost').pathname).replace(/^\/+/, '') || 'index.html'; }
  catch { response.writeHead(400);response.end('Bad request');return; }
  if (!publicFiles.has(file)) {response.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});response.end('Không tìm thấy trang.');return;}
  fs.readFile(path.join(root,file),(error,data)=>{
    if(error){response.writeHead(404);response.end('File not found');return;}
    response.writeHead(200,{'Content-Type':mime[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':'no-cache','Content-Length':data.length});
    response.end(request.method==='HEAD'?undefined:data);
  });
}).listen(port,'127.0.0.1',()=>console.log(`PAPER SHOP: http://localhost:${port}`)).on('error',error=>{console.error(error.message);process.exitCode=1;});
