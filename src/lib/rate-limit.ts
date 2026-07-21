import { Ratelimit } from "@upstash/ratelimit";
import { Redis } from "@upstash/redis";

function createLimiters() {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return null;

  const redis = new Redis({ url, token });

  return {
    perMinute: new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(8, "1 m"),
      prefix: "assistant:minute",
    }),
    perDay: new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(40, "1 d"),
      prefix: "assistant:day",
    }),
  };
}

const limiters = createLimiters();

export async function checkRateLimit(identifier: string): Promise<{ success: boolean }> {
  if (!limiters) return { success: true };

  const [minute, day] = await Promise.all([
    limiters.perMinute.limit(identifier),
    limiters.perDay.limit(identifier),
  ]);

  return { success: minute.success && day.success };
}
