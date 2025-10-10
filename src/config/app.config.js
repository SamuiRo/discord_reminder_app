import "dotenv/config";
import config from "../../birthday.config.json" with { type: "json" };

export const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL
export const CHECK_ON_START = process.env.CHECK_ON_START ? process.env.CHECK_ON_START.toLowerCase() === 'true' : false
export const CRON_SCHEDULE = process.env.CRON_SCHEDULE
export const CONFIG = config