(() => {
  const notices = {
    created: "Your post is live. Thanks for sharing!",
    edited: "Your post has been updated.",
    deleted: "Your post has been deleted.",
  };

  const url = new URL(window.location.href);
  const notice = url.searchParams.get("notice");
  const message = notices[notice];

  if (!message) {
    return;
  }

  url.searchParams.delete("notice");
  window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);

  const region = document.createElement("div");
  region.className = "toast-region";
  region.setAttribute("aria-live", "polite");
  region.setAttribute("aria-atomic", "true");

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.setAttribute("role", "status");

  const icon = document.createElement("span");
  icon.className = "toast__icon";
  icon.setAttribute("aria-hidden", "true");
  icon.textContent = "✓";

  const text = document.createElement("span");
  text.className = "toast__message";
  text.textContent = message;

  const close = document.createElement("button");
  close.className = "toast__close";
  close.type = "button";
  close.setAttribute("aria-label", "Dismiss notification");
  close.textContent = "×";

  toast.append(icon, text, close);
  region.append(toast);
  document.body.append(region);

  let timeout;
  const dismiss = () => {
    window.clearTimeout(timeout);
    toast.classList.add("is-leaving");
    toast.addEventListener("animationend", () => region.remove(), { once: true });
  };

  close.addEventListener("click", dismiss);
  timeout = window.setTimeout(dismiss, 4500);
})();
