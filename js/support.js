/**
 * Paste your live tip links. PayPal.Me is the fastest:
 *   paypal: "https://paypal.me/YourName"
 * Amount buttons append /5 /9 /19 on PayPal.Me automatically.
 * These are tips, not tax-deductible charitable donations.
 */
window.SUPPORT_CONFIG = {
  product: "this California CDL practice lab",
  paypal: "",
  venmo: "",
  cashapp: "",
  kofi: ""
};

(function () {
  const amounts = [
    { usd: 5, label: "$5", why: "Coffee" },
    { usd: 9, label: "$9", why: "A week online" },
    { usd: 19, label: "$19", why: "Both banks" }
  ];

  function firstBase() {
    const c = window.SUPPORT_CONFIG || {};
    return c.paypal || c.venmo || c.cashapp || c.kofi || "";
  }

  function hrefFor(amount) {
    const c = window.SUPPORT_CONFIG || {};
    if (c.paypal) {
      return c.paypal.replace(/\/$/, "") + "/" + amount;
    }
    if (c.kofi) return c.kofi;
    if (c.venmo) return c.venmo;
    if (c.cashapp) return c.cashapp;
    return "";
  }

  function extraLinks() {
    const c = window.SUPPORT_CONFIG || {};
    const labels = [];
    if (c.paypal) labels.push({ href: c.paypal, name: "PayPal" });
    if (c.venmo) labels.push({ href: c.venmo, name: "Venmo" });
    if (c.cashapp) labels.push({ href: c.cashapp, name: "Cash App" });
    if (c.kofi) labels.push({ href: c.kofi, name: "Ko-fi" });
    return labels;
  }

  function render(el, variant) {
    if (!el) return;
    const product = (window.SUPPORT_CONFIG && window.SUPPORT_CONFIG.product) || "this practice lab";
    const live = Boolean(firstBase());
    const extras = extraLinks();
    const amountHtml = amounts
      .map((row) => {
        const href = hrefFor(row.usd);
        if (href) {
          return (
            "<a class='tip-btn' href='" +
            href +
            "' target='_blank' rel='noopener'>" +
            row.label +
            " <span>" +
            row.why +
            "</span></a>"
          );
        }
        return "<span class='tip-btn disabled' title='Add a PayPal.Me, Venmo, Cash App, or Ko-fi link in js/support.js'>" + row.label + " <span>" + row.why + "</span></span>";
      })
      .join("");
    const other = extras.length
      ? "<p class='tip-other'>Or tip via " +
        extras
          .map((x) => "<a href='" + x.href + "' target='_blank' rel='noopener'>" + x.name + "</a>")
          .join(" · ") +
        ".</p>"
      : "<p class='tip-other'>Tip buttons turn on when a PayPal, Venmo, Cash App, or Ko-fi link is connected. The tests stay free either way.</p>";
    const lead =
      variant === "result"
        ? "If this mock helped, chip in so the next driver can study for free."
        : "The quizzes stay free. A tip keeps the servers and new questions coming.";
    el.innerHTML =
      "<p class='eyebrow'>Support</p>" +
      "<strong>Leave a tip for " +
      product +
      "</strong>" +
      "<p>" +
      lead +
      " This is a thank-you, not a tax-deductible donation, and not payment for a DMV test.</p>" +
      "<div class='support-amounts'>" +
      amountHtml +
      "</div>" +
      other +
      (live ? "" : "<p class='tip-other'>Until a tip link is connected, use the practice tests as-is — they are not gated.</p>");
  }

  window.renderSupport = render;
  render(document.getElementById("support-home"), "home");
  render(document.getElementById("support-result"), "result");
})();
