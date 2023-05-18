import { CronJob } from "cron";
export declare const cronJob: (job: Function, minute: string) => CronJob;
