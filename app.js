const express = require("express");
const axios = require("axios");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

const TOKEN = "EAAVlYwQoDloBP8a2wfgw6hpdQfOBrZAC9EC4AB5LZA92pXj3D2VfxnZCEkaMWznpxQ5gxLRJjZAZBcvN543u0pPGs9P81Jmd2QZBnfDSnLUgri6CHfqwRNZABGqfzf7zw0HNIFMxtJ12ZAGX7ITwCc56aKe02aRZA03mlhsFURIi4Bklo0wIKnleNoNC92Ng3fMo17N8BcEkSJ77CM0OAHL3Yqan7ieLfMrEqbZBD3";
const PHONE_NUMBER_ID = "911697588686605";

async function sendMessage(to, text) {
  await axios.post(
    `https://graph.facebook.com/v20.0/${PHONE_NUMBER_ID}/messages`,
    {
      messaging_product: "whatsapp",
      to,
      text: { body: text }
    },
    {
      headers: { Authorization: `Bearer ${TOKEN}` }
    }
  );
}

// MAIN CHATBOT LOGIC
app.post("/webhook", async (req, res) => {
  const data = req.body;

  if (data.entry && data.entry[0].changes) {
    const msg = data.entry[0].changes[0].value.messages?.[0];

    if (msg && msg.from && msg.text) {
      const userMsg = msg.text.body.trim();
      const user = msg.from;

      switch (userMsg) {
        case "1":
          sendMessage(user, "📦 Product Info:\n- CRM Solutions\n- Websites\n- WhatsApp API\nReply 0 for Main Menu.");
          break;

        case "2":
          sendMessage(user, "👨‍💼 Support Team Assigned.\nReply 0 for Main Menu.");
          break;

        case "3":
          sendMessage(user, "💰 Pricing:\nCRM ₹999/month\nWebsite ₹10,000+\nReply 0 for Main Menu.");
          break;

        case "4":
          sendMessage(user, "📍 Our Location:\nIndore, Madhya Pradesh.\nReply 0 for Main Menu.");
          break;

        case "5":
          sendMessage(user, "❌ You have unsubscribed from notifications.");
          break;

        case "0":
          sendMessage(user, "Main Menu:\n1️⃣ Product Info\n2️⃣ Support\n3️⃣ Pricing\n4️⃣ Location\n5️⃣ Stop");
          break;

        default:
          sendMessage(
            user,
            "Welcome 👋\nChoose an option:\n1️⃣ Product Info\n2️⃣ Support\n3️⃣ Pricing\n4️⃣ Location\n5️⃣ Stop"
          );
      }
    }
  }

  res.sendStatus(200);
});

// WEBHOOK VERIFY (Required by Meta)
app.get("/webhook", (req, res) => {
  if (req.query["hub.verify_token"] === "VERIFY_TOKEN") {
    res.send(req.query["hub.challenge"]);
  } else {
    res.send("Error: Invalid token");
  }
});

app.listen(3000, () => console.log("WhatsApp Bot Running on 3000"));
