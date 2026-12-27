const results = await Promise.allSettled([
  fetch("/api/a"),
  fetch("/api/b")
]);
results.forEach((r) => console.log(r.status));
