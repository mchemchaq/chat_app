import React from 'react'

const ChatMessage = () => {
  return (
    <div className={`flex ${
        isSystemMessage
         ? "justify-center"
         : isOwnMessage
         ? "justify-end" 
         : "justify-start"} mb-3`}>
      
    </div>
  )
}

export default ChatMessage
