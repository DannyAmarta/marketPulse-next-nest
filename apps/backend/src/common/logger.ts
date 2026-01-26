export function logInfo(scope: string, msg: string, meta?: any) {
  console.log(`[INFO] [${scope}] ${msg}`, meta ?? '');
}

export function logWarn(scope: string, msg: string, meta?: any) {
  console.warn(`[WARN] [${scope}] ${msg}`, meta ?? '');
}

export function logError(scope: string, msg: string, meta?: any) {
  console.error(`[ERROR] [${scope}] ${msg}`, meta ?? '');
}
