import React, { useEffect, useMemo, useState } from 'react';
import { io, Socket } from 'socket.io-client';

function Chat(props) {

    const [to, setTo] = useState('')
    const [message, setMessage] = useState('')
    const [group, setGroup] = useState('')
    const [allMessage, setALLMessage] = useState([])

    const socket = useMemo(() => io("http://localhost:5000"), [])

    socket.on("connect", () => {
        console.log("socket id", socket?.id);

    })

    socket.on("message", (msg) => {
        console.log("socket", msg);

    })

    useEffect(() => {
        socket.on("reciver_msg", (msg) => {
            console.log("socket", msg);

            setALLMessage(prev => [...prev, msg])

        })
    }, [])

    const handleSubmit = () => {
        event.preventDefault()
        socket.emit("send_msg", { to, message })
    }


    const handleGroupChat = () => {
        event.preventDefault()
        socket.emit("join_group", (group))
    }

    return (
        <>
            {
                allMessage.map((v) => (
                    <p>{v}</p>
                ))
            }
            <form action="" onSubmit={handleSubmit}>
                <input type="text"
                    name='to'
                    placeholder='please enter reciever Id'
                    onChange={(e) => setTo(e.target.value)}
                />
                <br />
                <br />
                <input type="text"
                    name='to'
                    placeholder='please enter message'
                    onChange={(e) => setMessage(e.target.value)}
                />
                <br />
                <br />
                <button type='submit'>Submit</button>
            </form>
            <br />
            <br />
            <h2>Join Group</h2>

            <form action="" onSubmit={handleGroupChat}>
                <input type="text"
                    name='join_group'
                    placeholder='please enter group name'
                    onChange={(e) => setGroup(e.target.value)}
                />
                <br /><br />
                <input type="submit" />
            </form>

        </>
    );
}

export default Chat;