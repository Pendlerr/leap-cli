import { pathToFileURL } from 'node:url';

export function isLeapYear(year) {
  if (year % 400 === 0) return true;
  if (year % 100 === 0) return false;
  if (year % 4 === 0) return true;
  return false;
}

function main() {
  const arg = process.argv[2];

  if (arg === undefined || !/^\d+$/.test(arg)) {
    console.error('错误：年份必须是整数');
    process.exit(1);
  }

  console.log(isLeapYear(Number(arg)) ? '闰年' : '平年');
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  main();
}
