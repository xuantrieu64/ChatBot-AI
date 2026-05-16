import { NextFunction, Request, Response } from "express";
import User from "../models/User.js";
import { configureOpenRouter } from "../config/openrouter-config.js";
import OpenAI from "openai";

export const generateChatCompletion = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    const { message } = req.body;

    try {
        const user = await User.findById(res.locals.jwtData.id);

        if (!user) {
            return res.status(401).json({
                message: "User not registered or Token malfunctioned",
            });
        }

        // Convert chats to OpenAI format
        const chats: OpenAI.Chat.ChatCompletionMessageParam[] =
            user.chats.map((chat) => ({
                role:
                    chat.role === "assistant"
                        ? "assistant"
                        : "user",

                content: chat.content,
            }));

        // Add latest user message
        chats.push({
            role: "user",
            content: message,
        });

        // Save user message
        user.chats.push({
            role: "user",
            content: message,
        });

        // OpenRouter client
        const openrouter = configureOpenRouter();

        // AI response
        const completion =
            await openrouter.chat.completions.create({
                model: "openai/gpt-oss-120b:free",

                messages: chats,
            });

        const assistantMessage =
            completion.choices[0].message.content;

        // Save assistant response
        user.chats.push({
            role: "assistant",
            content: assistantMessage || "No response",
        });

        await user.save();

        return res.status(200).json({
            chats: user.chats,
        });
    } catch (error) {
        console.log(error);

        return res.status(500).json({
            message: "Something went wrong",
        });
    }
};