const { Client, LocalAuth } = require('whatsapp-web.js');
const qrcode = require('qrcode-terminal');

// Initialize the WhatsApp Client
const client = new Client({
  authStrategy: new LocalAuth()
});

client.on('qr', (qr) => {
  // Generate and display the QR code for authentication
  qrcode.generate(qr, { small: true });
});

client.on('ready', () => {
  console.log('Bot is ready!');
});

client.on('message', async (message) => {
  // Handle incoming messages
  console.log(`Received message: ${message.body}`);

  // Example: Responding to a message with buttons
  if (message.body.toLowerCase() === 'hi') {
    message.reply('Choose a category: \n1. Festival \n2. Wish \n3. Joke');
  }

  if (message.body.toLowerCase() === 'festival') {
    message.reply('Choose a festival: \n1. Diwali \n2. Holi');
  }
});

client.on('message', async (message) => {
    console.log(`Received message: ${message.body}`);
    
    if (message.body.toLowerCase() === 'hi') {
      message.reply('Choose a category: \n1. Festival \n2. Wish \n3. Joke');
    }
  
    if (message.body.toLowerCase() === 'festival') {
      message.reply('Choose a festival: \n1. Diwali \n2. Holi');
    }
  
    if (message.body.toLowerCase() === 'diwali') {
      message.reply('Great! Please type your name to include in the greeting.');
    }
  
    if (message.body.toLowerCase() !== 'festival' && message.body.toLowerCase() !== 'diwali') {
      // Generate the image when user submits name
      const imageURL = await generateImage('Diwali', message.body);
  
      message.reply(`Here’s your Diwali greeting: ${imageURL}`);  // Send back image URL or base64
    }
  });
  

client.initialize();
