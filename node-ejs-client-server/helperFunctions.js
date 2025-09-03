function sanitiseInput(input) {
  if (typeof input !== "string") return "";

  return input
    .replace(/[<>'"]/g, "")
    .replace(/script/gi, "")
    .slice(0, 500)
    .trim();
}

function normaliseMessages(messages){
  return messages.map(msg => ({
    ...msg,
    isUser: msg.sender === 'Bruger',
    senderType: msg.sender === 'Bruger' ? 'user' : 'bot',
    displayName: msg.sender === 'Bruger' ? 'You' : 'Chatbot'
  }));
}

export { sanitiseInput, normaliseMessages };