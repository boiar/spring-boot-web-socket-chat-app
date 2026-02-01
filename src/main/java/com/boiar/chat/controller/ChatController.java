package com.boiar.chat.controller;

import com.boiar.chat.enums.MessageType;
import com.boiar.chat.request.ChatMessageRequest;
import com.boiar.chat.response.ChatMessageResponse;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessageHeaderAccessor;
import org.springframework.stereotype.Controller;

import java.time.Instant;

@Controller
public class ChatController {

    @MessageMapping("/chat.send-message")
    @SendTo("/topic/public")
    public ChatMessageResponse sendMessage(
            @Payload ChatMessageRequest chatMsgReq
    ){

        return ChatMessageResponse.builder()
                .sender(chatMsgReq.getSender())
                .type(MessageType.CHAT)
                .content(chatMsgReq.getContent())
                .build();
    }

    @MessageMapping("/chat.add-user")
    @SendTo("/topic/public")
    public ChatMessageResponse addUser(
            @Payload ChatMessageRequest chatMsgReq,
            SimpMessageHeaderAccessor headerAccessor
    ) {

        // add username in web session
        headerAccessor.getSessionAttributes().put("username", chatMsgReq.getSender());
        return ChatMessageResponse.builder()
                .sender(chatMsgReq.getSender())
                .type(MessageType.JOIN)
                .content(chatMsgReq.getSender() + " joined!")
                .build();


    }

}
