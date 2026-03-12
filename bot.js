const { Client, GatewayIntentBits } = require("discord.js");
const { joinVoiceChannel, getVoiceConnection } = require("@discordjs/voice");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildVoiceStates
  ]
});

client.once("ready", () => {
  console.log(`Bot Online sebagai ${client.user.tag}`);
});

client.on("messageCreate", async (message) => {

  if (message.author.bot) return;

  // command ping
  if (message.content === "!ping") {
    message.reply("Pong 🏓 Bot aktif!");
  }

  // command join voice
  if (message.content === "!join") {

    const channel = message.member.voice.channel;

    if (!channel) {
      return message.reply("Masuk voice channel dulu.");
    }

    joinVoiceChannel({
      channelId: channel.id,
      guildId: message.guild.id,
      adapterCreator: message.guild.voiceAdapterCreator
    });

    message.reply("Bot masuk voice.");
  }

  // command leave voice
  if (message.content === "!leave") {

    const connection = getVoiceConnection(message.guild.id);

    if (!connection) {
      return message.reply("Bot tidak di voice.");
    }

    connection.destroy();

    message.reply("Bot keluar voice.");
  }

});

client.login("MTQ2MzM4MTA2NDQzNjQxNjU0Mw.GPC15B.ECvHAPJK_Fpu30JaQBUhzt0LZLOMtt284X_ONY");