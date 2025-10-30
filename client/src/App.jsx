import { useEffect, useState } from "react";
import io from "socket.io-client"

const socket = io.connect("http://localhost:3000")
export default function App() {
  const [msg , setMsg ] = useState("")
  const [serverMsg, setServerMsg] = useState("")
  const [room , setRoom] = useState("")

  const sendMessage = () => {
    socket.emit("send_message", {
      message: msg,
      room: room
    })
    setMsg("")
  }

  useEffect(()=>{
    socket.on("receive_message", (data) => {
      console.log("data   =>");
      console.log(data);
      
      setServerMsg(data)
    })
  })

  const joinRoom = ()  => {
    if (room !== ""){
      socket.emit("join_room", room)
    }
  }

  return (
    <div>
      <input onChange={(e)=>{setRoom(e.target.value)}} type="text" placeholder="Room code....." />
      <button onClick={joinRoom} >Join Room</button>

<br/>
      <input onChange={(e)=>{setMsg(e.target.value)}} type="text" placeholder="Message....."/>
      <button onClick={sendMessage}>Send Message</button>



      <h1>{serverMsg ? serverMsg.message : null}</h1>
    </div>
  )
}