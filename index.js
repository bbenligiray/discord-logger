require('dotenv').config();
const fs = require('fs');
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildModeration,
    // GatewayIntentBits.GuildExpressions,
    // GatewayIntentBits.GuildIntegrations,
    // GatewayIntentBits.GuildWebhooks,
    // GatewayIntentBits.GuildInvites,
    // GatewayIntentBits.GuildVoiceStates,
    // GatewayIntentBits.GuildPresences,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.GuildMessageReactions,
    // GatewayIntentBits.GuildMessageTyping,
    // GatewayIntentBits.DirectMessages,
    // GatewayIntentBits.DirectMessageReactions,
    // GatewayIntentBits.DirectMessageTyping,
    GatewayIntentBits.MessageContent,
    // GatewayIntentBits.GuildScheduledEvents,
    // GatewayIntentBits.AutoModerationConfiguration,
    // GatewayIntentBits.AutoModerationExecution,
    // GatewayIntentBits.GuildMessagePolls,
    // GatewayIntentBits.DirectMessagePolls,
  ],
});

client.on('raw', async (event) => {
  if (process.env.EVENT_OUTPUT_PATH) {
    const timestamp = Date.now();
    const eventType = event.t;
    const id = event.d && event.d.id ? event.d.id : 'no-id';
    const fileName = `${timestamp}-${eventType}-${id}.json`;
    const filePath = `${process.env.EVENT_OUTPUT_PATH}/${fileName}`;

    fs.mkdirSync(process.env.EVENT_OUTPUT_PATH, { recursive: true });
    fs.writeFileSync(filePath, JSON.stringify(event, null, 2));
  }
});

client.login(process.env.DISCORD_TOKEN);
