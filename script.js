const userInput = document.getElementById('user-input');
const sendButton = document.getElementById('send-button');
const chatContainer = document.querySelector('.chat-container');

// Mengirim pesan saat tombol diklik atau 'Enter' ditekan
sendButton.addEventListener('click', sendMessage);
userInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        sendMessage();
    }
});

function sendMessage() {
    const userMessage = userInput.value.trim();
    if (userMessage === '') return;

    // Tampilkan pesan pengguna di chat
    addMessageToChat(userMessage, 'sent');
    userInput.value = '';

    // Hubungi API AI di sini
    // Anda perlu mengganti ini dengan kode untuk memanggil API AI
    // Misalnya, menggunakan fetch() untuk mengirim pesan ke Gemini API
    // Contoh kode (perlu disesuaikan):
    // fetch('URL_API_GEMINI', {
    //     method: 'POST',
    //     headers: { 'Content-Type': 'application/json' },
    //     body: JSON.stringify({ prompt: userMessage })
    // })
    // .then(response => response.json())
    // .then(data => {
    //     addMessageToChat(data.text, 'received');
    // })
    // .catch(error => {
    //     console.error('Error:', error);
    //     addMessageToChat('Maaf, terjadi kesalahan.', 'received');
    // });

    // Contoh sederhana tanpa API (hanya untuk demo)
    setTimeout(() => {
        const aiResponse = "Ini adalah jawaban dari MT AI. Mohon maaf, saya belum terhubung dengan AI sungguhan.";
        addMessageToChat(aiResponse, 'received');
    }, 1000);
}

function addMessageToChat(text, type) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message', type);
    messageDiv.textContent = text;
    chatContainer.appendChild(messageDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight; // Scroll ke bawah
}