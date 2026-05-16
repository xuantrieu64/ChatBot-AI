import { Avatar, Box, Typography } from '@mui/material';
import { useAuth } from '../context/AuthContext';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { coldarkDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

function extraCodeFromString(message: string) {
    if (message.includes("```")) {
        const blocks = message.split("```");
        return blocks;
    }
}

function isCodeBlock(str: string) {
    if (str.includes("=") || str.includes(";") || str.includes("[") ||
        str.includes("]") || str.includes("{") || str.includes("}") ||
        str.includes("#") || str.includes("//")) {
        return true;
    }
    return false;
}
const ChatItem = ({ role, content }: { role: "user" | "assistant"; content: string; }) => {
    const messageBlocks = extraCodeFromString(content);
    const auth = useAuth();
    return (
        role === "assistant" ? (
            <Box className='flex p-2 bg-black my-2 gap-2 rounded-lg'>
                <Avatar className='ml-0'>
                    <img src="openai.png" alt="openai" />
                </Avatar>
                <Box>
                    {!messageBlocks && (<Typography className='text-2xl!'>{content}</Typography>)}
                    {messageBlocks && messageBlocks.length && messageBlocks.map((block, index) => isCodeBlock(block) ? (
                        <SyntaxHighlighter
                            key={index}
                            style={coldarkDark}
                            language="javascript"
                            customStyle={{
                                width: "100%",
                                maxWidth: "100%",
                                overflowX: "auto",
                                whiteSpace: "pre-wrap",
                                wordBreak: "break-word",
                                borderRadius: "12px",
                                padding: "16px",
                                boxSizing: "border-box",
                            }}
                        >
                            {block}
                        </SyntaxHighlighter>
                    ) : (
                        <Typography key={index} className='text-2xl!'>{block}</Typography>
                    )
                    )}
                </Box>
            </Box>
        ) : (
            <Box className='flex p-2 bg-[#004654] gap-2 rounded-lg my-2'>
                <Avatar className='ml-0 bg-black text-white'>
                    {auth?.user?.name[0]}
                    {auth?.user?.name.split(" ")[1]}
                </Avatar>
                <Box>
                    <Typography className='text-2xl!'>{content}</Typography>
                </Box>
            </Box>
        )
    );
}

export default ChatItem