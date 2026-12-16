import fs from 'node:fs';
import path from 'node:path';

const STORE_FILE = path.join('/tmp', 'winkbox-prepaid-ips.json');
const memoryIps = new Set<string>();

function loadFromDisk(): Set<string> {
  try {
    if (fs.existsSync(STORE_FILE)) {
      const raw = fs.readFileSync(STORE_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        for (const ip of parsed) {
          if (typeof ip === 'string') memoryIps.add(ip);
        }
      }
    }
  } catch {
    // Ignore read errors and fall back to in-memory set
  }
  return memoryIps;
}

function saveToDisk(ips: Set<string>): void {
  try {
    fs.writeFileSync(STORE_FILE, JSON.stringify(Array.from(ips)), 'utf8');
  } catch {
    // Ignore write errors in read-only environments
  }
}

export function getClientIp(reqHeaders: Headers): string {
  const forwarded = reqHeaders.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }

  const cfIp = reqHeaders.get('cf-connecting-ip')?.trim();
  if (cfIp) return cfIp;

  const realIp = reqHeaders.get('x-real-ip')?.trim();
  if (realIp) return realIp;

  return 'local-dev';
}

export function recordPrepaidIp(ip: string): void {
  const ips = loadFromDisk();
  if (!ips.has(ip)) {
    ips.add(ip);
    saveToDisk(ips);
  }
}

export function isPrepaidIpUnlocked(ip: string): boolean {
  const ips = loadFromDisk();
  return ips.has(ip);
}
