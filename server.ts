{
  "entities": {
    "Product": {
      "title": "Product",
      "description": "A multi-vendor aggregated product in the inventory.",
      "type": "object",
      "properties": {
        "id": { "type": "string" },
        "name": { "type": "string" },
        "color": { "type": "string" },
        "category": { "type": "string" },
        "rich_description": { "type": "string" },
        "key_benefits": { "type": "array" },
        "platforms": { "type": "array" },
        "image_url": { "type": "string" }
      },
      "required": ["id", "name", "color", "category", "rich_description", "key_benefits", "platforms", "image_url"]
    },
    "Conversation": {
      "title": "Conversation",
      "description": "A chat session with messages.",
      "type": "object",
      "properties": {
        "session_id": { "type": "string" },
        "user_id": { "type": "string" },
        "timestamp": { "type": "string" },
        "messages": { "type": "array" }
      },
      "required": ["session_id", "user_id", "timestamp", "messages"]
    }
  },
  "firestore": {
    "inventory/{productId}": {
      "schema": "Product",
      "description": "The product catalog."
    },
    "conversations/{sessionId}": {
      "schema": "Conversation",
      "description": "The chat sessions."
    }
  }
}
