import { WebSocketServer , WebSocket as WebSocketwsType} from 'ws';

const wss = new WebSocketServer({ port: 8080 });


interface RoomSocket{
    ws:WebSocketwsType[]
}


let allSocket: Record<string,RoomSocket>={

}

const BACKEND_URL="ws://localhost:8081"

const relayerSocket= new WebSocket(BACKEND_URL)

wss.on('connection', function connection(ws) {
  ws.on('error', console.error);

  ws.on('message', function message(data) {
   
    const receivedMessage= JSON.parse(data.toString())
    console.log(receivedMessage.type)

    console.log(receivedMessage)

    const roomId=receivedMessage.roomId
    if(receivedMessage.type==="join"){
        
        if(!allSocket[roomId]){
           allSocket[roomId]={
                ws:[]
           }
        }

        allSocket[roomId].ws.push(ws)
    
    }



   if(receivedMessage.type==="chat"){

   
    relayerSocket.send(JSON.stringify(receivedMessage))
     console.log('message received from cleint and forwarding to relayer');
   }

    

  });



});

relayerSocket.onmessage=({data})=>{
  const receivedMessage=JSON.parse(data);

  console.log("the received message is"+ receivedMessage.type)

   if(receivedMessage.type==="chat"){
    console.log("message received from relayer ")
        const roomId=receivedMessage.roomId;
        allSocket[roomId]?.ws.map(e=>e.send(JSON.stringify({
            type:"chat",
            roomId:receivedMessage.roomId,
            message:receivedMessage.message
        })))

   }
}

