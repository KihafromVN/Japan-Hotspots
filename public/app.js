
document.addEventListener('DOMContentLoaded', () => {
    const hotspotsList = document.getElementById('hotspots-list');
    const chatHistory = document.getElementById('chat-history');
    const userInput = document.getElementById('user-input');
    const sendBtn = document.getElementById('send-btn');

    let hotspots = [];

    // Fetch hotspots and display them
    fetch('/api/hotspots')
        .then(response => response.json())
        .then(data => {
            hotspots = data.Japan_Top_10_Hotspots;
            displayHotspots();
        });

    function displayHotspots() {
        hotspotsList.innerHTML = '';
        hotspots.forEach(hotspot => {
            const hotspotElement = document.createElement('div');
            hotspotElement.classList.add('hotspot');
            hotspotElement.innerHTML = `
                <h2>${hotspot.name}</h2>
                <p><strong>Location:</strong> ${hotspot.location}</p>
                <p><strong>Type:</strong> ${hotspot.type}</p>
            `;
            hotspotsList.appendChild(hotspotElement);
        });
    }

    sendBtn.addEventListener('click', async () => {
        const userMessage = userInput.value;
        if (!userMessage) return;

        appendMessage('user', userMessage);
        userInput.value = '';

        const response = await fetch('/api/query', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ question: userMessage })
        });

        const data = await response.json();
        appendMessage('bot', data.answer);
    });

    function appendMessage(sender, message) {
        const messageElement = document.createElement('div');
        messageElement.classList.add(sender + '-message');
        
        const messageContent = document.createElement('div');
        messageContent.classList.add('message-content');
        messageContent.textContent = message;
        
        messageElement.appendChild(messageContent);
        chatHistory.appendChild(messageElement);
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }
});
