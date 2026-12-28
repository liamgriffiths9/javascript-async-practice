class AsyncQueue {
  constructor() { this.tasks = []; this.running = false; }
  add(task) { this.tasks.push(task); this.run(); }
  async run() {
    if (this.running) return;
    this.running = true;
    while (this.tasks.length) await this.tasks.shift()();
    this.running = false;
  }
}
