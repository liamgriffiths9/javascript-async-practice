const p = new Promise((resolve) => setTimeout(() => resolve("done"), 1000));
p.then(console.log);
