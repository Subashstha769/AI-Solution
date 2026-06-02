export const generateAIResponse = async (message) => {
  // Simulate network delay to make the bot feel real
  const delay = ms => new Promise(res => setTimeout(res, ms));
  await delay(1000 + Math.random() * 1000);

  const lowerMsg = message.toLowerCase();

  // Keyword matching logic
  if (lowerMsg.includes('hello') || lowerMsg.includes('hi ') || lowerMsg === 'hi') {
    return "Hello there! I'm the AI-Solution virtual assistant. How can I assist you with your digital employee experience or software prototyping today?";
  }
  
  if (lowerMsg.includes('prototype') || lowerMsg.includes('prototyping') || lowerMsg.includes('affordable')) {
    return "At AI-Solution, we specialize in providing AI-based, affordable rapid prototyping solutions. We help speed up your design, engineering, and innovation processes. Would you like to speak to our staff to organize a prototyping session?";
  }

  if (lowerMsg.includes('employee') || lowerMsg.includes('experience') || lowerMsg.includes('digital') || lowerMsg.includes('work')) {
    return "Our mission is to innovate and deliver the future of the digital employee experience. We leverage AI to quickly resolve issues that impact daily workflows, supporting your people at work so they can focus on what matters most.";
  }

  if (lowerMsg.includes('contact') || lowerMsg.includes('reach out') || lowerMsg.includes('email') || lowerMsg.includes('call')) {
    return "You can easily reach our Sunderland HQ! Head over to our Contact Us page to submit your specific job requirements, or give us a call at +44 191 123 4567. We don't require any accounts or passwords to get in touch.";
  }

  if (lowerMsg.includes('service') || lowerMsg.includes('what do you do') || lowerMsg.includes('help')) {
    return "We are an AI start-up based in Sunderland. We offer intelligent virtual assistants (like me!) and rapid software solutions to boost your digital employee experience and eliminate workflow barriers. Check out our Services page for details.";
  }

  if (lowerMsg.includes('admin') || lowerMsg.includes('login') || lowerMsg.includes('password')) {
    return "Our admin area is securely password-protected for authorized staff to review customer inquiries and track demand. As a customer, you never need a password to contact us or use our public services!";
  }

  if (lowerMsg.includes('thank')) {
    return "You're very welcome! If you have any more questions about our services, feel free to ask. Also, don't forget you can always head over to our Contact Us page to submit any specific queries or job requirements directly to our team.";
  }

  if (lowerMsg.includes('about the website') || lowerMsg.includes('about this website') || lowerMsg.includes('what is this website') || lowerMsg.includes('tell me about')) {
    return "This website serves as the digital hub for AI-Solution! Here, you can learn about our software solutions, view customer feedback and past industry projects, read our articles, and check out promotional event galleries. You can also easily reach out to our team via the Contact Us page.";
  }

  // Fallback response
  return "That's an interesting point! As AI-Solution's virtual assistant, I'm here to help you learn about our rapid software solutions and digital employee experience tools. If you have specific job requirements or detailed queries, please feel free to submit them through our Contact Us page!";
};
