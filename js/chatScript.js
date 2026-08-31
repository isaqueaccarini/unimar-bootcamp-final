function handleSubmit(event) {
    event.preventDefault();
    const input = document.getElementById('chat-input');
    const messages = document.getElementById('chat-messages');
    const userMessage = document.createElement('p');
    userMessage.classList.add('message', 'user-message');
    userMessage.textContent = input.value;
    messages.appendChild(userMessage);
    input.value = ''; 
    }
document.getElementById('chat-form').addEventListener('submit', handleSubmit);