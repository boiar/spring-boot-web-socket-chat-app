package com.boiar.chat.request;

import com.boiar.chat.enums.MessageType;
import lombok.*;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ChatMessageRequest {

    private String content;
    private String sender;
    private MessageType type;

}
