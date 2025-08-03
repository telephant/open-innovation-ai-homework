# Mock AI Responses

## General Responses
```typescript
const generalResponses = [
  "I understand your question. Let me help you with that...",
  "That's an interesting point. Here's what I think...",
  "Based on what you've shared, I would suggest...",
  "Let me break this down for you step by step...",
  "Great question! Here's my perspective on this..."
]
```

## Document-Related Responses
```typescript
const documentResponses = [
  "I've analyzed the PDF you uploaded. Here are the key points...",
  "Looking at page {X} of your document, I can see that...",
  "The document mentions several important aspects...",
  "Based on the content in your PDF, the main theme appears to be...",
  "I found relevant information in section {Y} of your document..."
]
```

## Context-Aware Patterns
- Reference previous messages: "As we discussed earlier..."
- Build on context: "Following up on your previous question..."
- Acknowledge uploads: "Regarding the file you just uploaded..."