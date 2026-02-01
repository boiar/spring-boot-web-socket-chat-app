'use strict';

const usernamePage = document.querySelector('#username-page');
const chatPage = document.querySelector('#chat-page');
const usernameForm = document.querySelector('#usernameForm');
const messageForm = document.querySelector('#messageForm');
const messageInput = document.querySelector('#message');
const messageArea = document.querySelector('#messageArea');
const connectingElement = document.querySelector('.connecting');

let stompClient = null;
let username = null;

const colors = [
    '#2196F3', '#32c787', '#00BCD4', '#ff5652',
    '#ffc107', '#ff85af', '#FF9800', '#39bbb0'
];

function showElement(el) {
    el.classList.remove('hidden');
}

function hideElement(el) {
    el.classList.add('hidden');
}

function fadeIn(el, duration = 300) {
    el.style.opacity = 0;
    showElement(el);
    let last = +new Date(); // change from const -> let
    const tick = function() {
        el.style.opacity = +el.style.opacity + (new Date() - last) / duration;
        last = +new Date();

        if (+el.style.opacity < 1) {
            requestAnimationFrame(tick);
        } else {
            el.style.opacity = 1;
        }
    };
    tick();
}


function fadeOut(el, duration = 300) {
    el.style.opacity = 1;
    let last = +new Date(); // <-- change const -> let
    const tick = function() {
        el.style.opacity = +el.style.opacity - (new Date() - last) / duration;
        last = +new Date();

        if (+el.style.opacity > 0) {
            requestAnimationFrame(tick);
        } else {
            el.style.opacity = 0;
            hideElement(el);
        }
    };
    tick();
}



function connect(event) {
    event.preventDefault();

    username = document.querySelector('#name').value.trim();
    if (!username) return;

    // Hide username page with fade
    fadeOut(usernamePage);

    // Show chat page with fade
    fadeIn(chatPage);

    const socket = new SockJS('/ws');
    stompClient = Stomp.over(socket);

    stompClient.connect({}, onConnected, onError);
}

function onConnected() {
    // Subscribe to the Public Topic
    stompClient.subscribe('/topic/public', function(payload) {
        console.log('STOMP payload:', payload);
        onMessageReceived(payload);
    });

    // Tell your username to the server
    stompClient.send("/app/chat.add-user", {}, JSON.stringify({ sender: username, type: 'JOIN' }));

    hideElement(connectingElement);
}

function onError() {
    connectingElement.textContent = 'Could not connect to WebSocket server. Please refresh this page to try again!';
    connectingElement.style.color = 'red';
}

function sendMessage(event) {
    event.preventDefault();

    const messageContent = messageInput.value.trim();
    if (!messageContent || !stompClient) return;

    const chatMessage = {
        sender: username,
        content: messageContent,
        type: 'CHAT'
    };

    stompClient.send("/app/chat.send-message", {}, JSON.stringify(chatMessage));
    messageInput.value = '';
}

function onMessageReceived(payload) {
    console.log('Message received:', payload);
    const message = JSON.parse(payload.body);
    console.log('Parsed message:', message);
    const messageElement = document.createElement('li');

    if(message.type === 'JOIN') {
        messageElement.classList.add('event-message');
        message.content = message.sender + ' joined!';
    } else if (message.type === 'LEAVE') {
        messageElement.classList.add('event-message');
        message.content = message.sender + ' left!';
    } else {

        messageElement.classList.add('chat-message');

        // check if message is mine
        const isMyMessage = message.sender === username;
        messageElement.classList.add(isMyMessage ? 'my-message' : 'other-message');

        const usernameElement = document.createElement('strong');
        usernameElement.textContent = message.sender;
        messageElement.appendChild(usernameElement);
    }

    const textElement = document.createElement('p');
    textElement.textContent = message.content;
    messageElement.appendChild(textElement);

    messageArea.appendChild(messageElement);
    messageArea.scrollTop = messageArea.scrollHeight;
}

function getAvatarColor(messageSender) {
    let hash = 0;
    for (let i = 0; i < messageSender.length; i++) {
        hash = 31 * hash + messageSender.charCodeAt(i);
    }
    const index = Math.abs(hash % colors.length);
    return colors[index];
}
usernameForm.addEventListener('submit', connect, true);
messageForm.addEventListener('submit', sendMessage, true)
