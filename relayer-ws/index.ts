

import { WebSocketServer, WebSocket } from 'ws';

const wss = new WebSocketServer({ port: 8081 });

let socket:WebSocket[]=[]

console.log("hello")

wss.on('connection', function connection(ws) {
  ws.on('error', console.error);

  console.log("connection made")

  socket.push(ws)
  ws.on('message', function message(data) {
  
    console.log('received: %s', JSON.parse(data.toString()));

    socket.map(socket=>{
        socket.send(data.toString());
    })

  
    
  });

 
});