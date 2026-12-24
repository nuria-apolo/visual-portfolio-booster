// One service worker and one subscription per browser, including outside /tarjeta/.
export function channel() {
  const apple =
    /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  if (apple && !navigator.standalone && !matchMedia("(display-mode: standalone)").matches)
    return "ios";
  if (!("serviceWorker" in navigator && "PushManager" in window && "Notification" in window))
    return "email";
  return Notification.permission === "denied" ? "blocked" : "push";
}

export async function preferences(subscription, action, prefs = {}) {
  const res = await fetch("/tarjeta/subscription", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ action, subscription, ...prefs }),
  });
  if (!res.ok) throw Error("No se pudieron guardar los avisos.");
  if (action === "read") return res.json();
}

export async function current() {
  const reg = await navigator.serviceWorker.getRegistration("/tarjeta/");
  if (!reg || new URL(reg.scope).pathname !== "/tarjeta/") return null;
  const subscription = await reg.pushManager.getSubscription();
  if (!subscription) return null;
  const saved = await preferences(subscription, "read");
  return saved ? { saved, subscription } : null;
}

export async function subscribe({ project = true } = {}) {
  // Request permission in the click handler, before any network calls.
  if (
    Notification.permission !== "granted" &&
    (await Notification.requestPermission()) !== "granted"
  )
    return null;
  const existing = await current();
  if (existing) return existing;
  const reg = await navigator.serviceWorker.register("/tarjeta/sw.js", { scope: "/tarjeta/" });
  // navigator.serviceWorker.ready would never resolve on a post outside the card's scope.
  if (!reg.active) {
    const sw = reg.installing || reg.waiting;
    if (!sw) throw Error("No se pudo iniciar el servicio.");
    await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(Error("Tiempo de espera agotado.")), 15000);
      function check() {
        if (sw.state !== "activated" && sw.state !== "redundant") return;
        clearTimeout(timer);
        sw.removeEventListener("statechange", check);
        if (sw.state === "activated") resolve();
        else reject(Error("No se pudo activar el servicio."));
      }
      sw.addEventListener("statechange", check);
      check();
    });
  }
  const res = await fetch("/tarjeta/push-key");
  if (!res.ok) throw Error("No se pudo iniciar el servicio.");
  const key = Uint8Array.from(atob((await res.text()).replace(/-/g, "+").replace(/_/g, "/")), (c) =>
    c.charCodeAt(0),
  );
  const subscription = await reg.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: key,
  });
  const saved = { article: true, project };
  await preferences(subscription, "save", saved);
  return { subscription, saved };
}
