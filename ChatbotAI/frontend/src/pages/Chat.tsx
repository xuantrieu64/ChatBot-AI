import { Avatar, Box, Button, IconButton, Typography } from '@mui/material'
import { useAuth } from '../context/AuthContext'
import ChatItem from '../chat/ChatItem';
import { BsSend } from "react-icons/bs";
import { useRef, useState } from 'react';
import { sendChatRequest } from '../helpers/api-communicator';

type Message = {
  role: "user" | "assistant";
  content: string;
}

const Chat = () => {

  const inputRef = useRef<HTMLInputElement>(null);
  const auth = useAuth();
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const handleSubmit = async () => {
    const content = inputRef.current?.value as string;
    if (inputRef && inputRef.current) {
      inputRef.current.value = "";
    }
    const newMessage: Message = { role: "user", content };
    setChatMessages((prev) => [...prev, newMessage])
    const chatData = await sendChatRequest(content);
    setChatMessages([...chatData.chats]);
  };

  
  return (
    <>
      <Box className='flex flex-1 w-full h-full mt-3 gap-3'>
        <Box className='hidden md:flex flex-[0.2] flex-col'>
          <Box className='flex w-full h-[60vh] bg-[#111d27] rounded-lg flex-col mx-3'>
            <Avatar className='mx-auto my-2 bg-white text-black font-extrabold uppercase'>
              {auth?.user?.name[0]}
              {auth?.user?.name.split(" ")[1]}
            </Avatar>
            <Typography className='mx-auto!'>
              You are taking to a ChatBot
            </Typography>
            <Typography className='mx-auto! my-4 p-3'>
              Ask me anything...
              Nếu bạn thấy code quá dài khi viết nhiều hiệu ứng hover, hãy cân nhắc tách chúng ra thành các dòng trong editor để dễ quản lý, hoặc sử dụng tính năng "Multi-line" nếu dùng Tailwind trong các file .css với @apply.
            </Typography>
            <Button className='my-auto! text-white! font-extrabold! rounded-lg! mx-auto! bg-red-400! hover:bg-red-700!'>CLEAR CONVERSATION</Button>
          </Box>
        </Box>

        <Box className='flex flex-1 md:flex md:flex-[0.8] flex-col px-3'>
          <Typography className='text-3xl! text-white! mb-2!'>
            Model - GPT 5.5
          </Typography>
          <Box className='w-full h-[60vh] bg-[#004654] rounded-lg mx-auto flex flex-col overflow-scroll overflow-x-hidden overflow-y-auto scroll-smooth'>
            {
              chatMessages.map((chat, index) => (
                <ChatItem key={index} role={chat.role} content={chat.content} />
              ))
            }
          </Box>
          <div className="w-full p-2 rounded-lg bg-[#177c61] flex m-auto">
            <input ref={inputRef}
              type="text"
              className='w-full bg-transparent p-1.5 border-none
            outline-none text-white text-1.5xl' />
            <IconButton onClick={handleSubmit} className='ms-auto text-white'><BsSend /></IconButton>

          </div>
        </Box>
      </Box>
    </>
  )
}

export default Chat