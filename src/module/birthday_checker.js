import { CONFIG } from "../config/app.config.js";
import { sendDiscordNotification } from "../service/discord_notifier.service.js";
import { print } from "../shared/utils.js";

export async function checkBirthdays() {
  const today = new Date();
  const todayDay = today.getDate();
  const todayMonth = today.getMonth() + 1;

  const in7Days = new Date(today);
  in7Days.setDate(today.getDate() + CONFIG.notifications.daysBeforeWarning);
  const in7DaysDay = in7Days.getDate();
  const in7DaysMonth = in7Days.getMonth() + 1;

  for (const person of CONFIG.birthdays) {
    const [day, month] = person.date.split(".").map(Number);

    // Перевірка чи сьогодні день народження
    if (day === todayDay && month === todayMonth) {
      await notifyBirthday(person, "today");
    }

    // Перевірка чи через 7 днів день народження
    if (day === in7DaysDay && month === in7DaysMonth) {
      await notifyBirthday(person, "upcoming");
    }
  }
}

async function notifyBirthday(person, type) {
  const age = calculateAge(person);

  if (type === "today") {
    print(
      `Today is ${person.name}'s birthday! ${age ? ` (${age} years old)` : ""}`,
      "info"
    );

    await sendDiscordNotification(person, "today", age);
  } else if (type === "upcoming") {
    print(
      `In 7 days is ${person.name}'s birthday! ${
        age ? ` (${age} years old)` : ""
      }`,
      "info"
    );
    await sendDiscordNotification(person, "upcoming", age);
  }
}

function calculateAge(person) {
  if (!person.year || !CONFIG.notifications.enableYearOld) return null;

  const today = new Date();
  const [day, month] = person.date.split(".").map(Number);
  const birthDate = new Date(person.year, month - 1, day);

  let age = today.getFullYear() - birthDate.getFullYear();

  // Перевірка чи вже минув день народження цього року
  const hasHadBirthdayThisYear =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() &&
      today.getDate() >= birthDate.getDate());

  if (!hasHadBirthdayThisYear) {
    age--;
  }

  return age;
}
