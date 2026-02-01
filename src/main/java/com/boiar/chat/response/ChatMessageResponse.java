package com.boiar.chat.response;

import com.boiar.chat.enums.MessageType;
import lombok.*;

import java.time.LocalTime;
import java.time.format.DateTimeFormatter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ChatMessageResponse {

    private String content;
    private String sender;
    private MessageType type;
    @Builder.Default
    private String time = LocalTime.now().format(DateTimeFormatter.ofPattern("HH:mm:ss"));


}
