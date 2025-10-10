import { DISCORD_WEBHOOK_URL } from "../config/app.config.js";

import { print } from "../shared/utils.js";

export async function sendDiscordNotification(person, type, age) {
  const embed = createEmbed(person, type, age);

  try {
    const response = await fetch(DISCORD_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ embeds: [embed] }),
    });

    if (!response.ok) {
      throw new Error(`Discord API помилка: ${response.status}`);
    }

    print("Message sent successfully", "success");
  } catch (error) {
    print(`Sending Error: ${error.message}\n`, "error");
  }
}

function createEmbed(person, type, age) {
  const ageText = age ? ` виповнюється **${age} років**` : "";

  if (type === "today") {
    return {
      title: "🎉 День народження СЬОГОДНІ! 🎉",
      description: `**${person.name}**${ageText}!\n\nНе забудьте привітати! 🎂🎈`,
      color: 0xff6b9d, // Рожевий
      thumbnail: {
        url: "https://em-content.zobj.net/thumbs/120/twitter/348/birthday-cake_1f382.png",
      },
      timestamp: new Date().toISOString(),
      footer: { text: "🎂 Birthday Reminder" },
    };
  } else {
    return {
      title: "📅 Нагадування про день народження",
      description: `Через **7 днів** (${person.date}) у **${person.name}**${ageText}\n\nЧас підготувати подарунок! 🎁`,
      color: 0x5865f2, // Синій Discord
      thumbnail: {
        url: "https://em-content.zobj.net/thumbs/120/twitter/348/reminder-ribbon_1f397-fe0f.png",
      },
      timestamp: new Date().toISOString(),
      footer: { text: "🔔 Birthday Reminder" },
    };
  }
}
