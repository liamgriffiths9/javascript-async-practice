async function firstResponse(urls) {
  return Promise.race(urls.map((u) => fetch(u)));
}
