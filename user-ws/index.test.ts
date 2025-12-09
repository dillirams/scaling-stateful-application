
import { resolve } from 'bun';
import {test, describe, expect} from 'bun:test'



const BACKEND_URL="ws://localhost:8080"

describe("chat application", ()=>{
    test("message  sent from one room reaches another participant of same room", async()=>{

        const ws1 = new WebSocket(BACKEND_URL);
        const ws2 = new WebSocket(BACKEND_URL);

        await new Promise<void>((resolve, reject)=>{

            let count=0;

                ws1.onopen=()=>{
                    count=count+1
                ws1.send(JSON.stringify({
                    type:"join",
                    roomId:"room123"
                }))

                if(count==2)resolve();
            }
           ws2.onopen=()=>{
            count=count+1
            ws2.send(JSON.stringify({
                 type:"join",
                roomId:"room123"
            }))
            if(count==2){
                resolve()
            }
        }
        })

        
        await new Promise <void>((resolve)=>{
            ws1.onmessage=(obj)=>{
                console.log(obj.data);
                const parsedMessage=JSON.parse(obj.data);
                expect(parsedMessage.type=="chat")
                expect(parsedMessage.message="hi there");
                resolve()
            }

            ws2.send(JSON.stringify({
                type:"chat",
                roomId:"room123",
                message:"hi there"
            }))
        })


    

        

    })
})