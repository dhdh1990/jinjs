export const tasks = ["メールを確認する", "今日の予定を整理する", "日報を作成する"];

export function toggle(done: string[], task: string) {
  return done.includes(task) ? done.filter(item => item !== task) : [...done, task];
}
