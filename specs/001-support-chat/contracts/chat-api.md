# API Contracts: Tech Support Chatbot

## 1. POST /api/chat

Processes a chat message within the conversation context, runs naive keyword retrieval against the 6 built-in articles, and returns a grounded response from `gemma-4-31B-it`.

### Request

- **Method**: `POST`
- **Path**: `/api/chat`
- **Headers**: `Content-Type: application/json`

```json
{
  "messages": [
    {
      "role": "user",
      "content": "my printer is offline"
    }
  ]
}
```

### Response: Success (200 OK)

```json
{
  "reply": "1. Check that the printer power cord is firmly connected and the power light is on.\n2. Verify the printer is connected to the PBM office Wi-Fi network.\n3. Restart the print spooler service on your computer.\n4. Clear any stuck documents from the print queue.\n5. If still offline, reboot both your laptop and the printer.",
  "sources": [
    "Printer shows offline"
  ]
}
```

### Response: No Relevant Source / Unsure (200 OK)

```json
{
  "reply": "I'm not sure how to resolve this based on our available IT articles. Please click 'Talk to a human' so our Service Desk team can assist you directly.",
  "sources": []
}
```

### Response: Out of Scope Redirect (200 OK)

```json
{
  "reply": "I am PBM's IT support assistant and only assist with technical IT issues. For expense claims, please contact the Finance / Expense team at expenses@pbm.internal.",
  "sources": []
}
```

---

## 2. POST /api/escalate

Generates a simulated service desk incident ticket formatted as `INC-` followed by four random digits, signaling the end of the support flow.

### Request

- **Method**: `POST`
- **Path**: `/api/escalate`
- **Headers**: `Content-Type: application/json`

```json
{}
```

### Response: Success (200 OK)

```json
{
  "ticketId": "INC-4821",
  "message": "A service desk agent will contact you."
}
```
