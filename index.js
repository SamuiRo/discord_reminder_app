import { schedule } from "node-cron";
import {
  CHECK_ON_START,
  CRON_SCHEDULE,
  CONFIG,
} from "./src/config/app.config.js";
import { checkBirthdays } from "./src/module/birthday_checker.js";
import { print } from "./src/shared/utils.js";

print("Reminder App started", "success");
print(`Tracking birthdays: ${CONFIG.birthdays.length}\n`, "info");

schedule(CRON_SCHEDULE, async () => {
  print(`Checking birthdays...`, "info");
  await checkBirthdays();
});

if (CHECK_ON_START === "true") {
  print("Processing birthdays on startup...\n", "info");
  await checkBirthdays();
}
