/* booking.js — handles booking & intake form submission.
 * Submits to Formspree via fetch (AJAX) so we can show a bilingual
 * in-page success message instead of redirecting. Replace the form's
 * `action` with your real Formspree endpoint (https://formspree.io/f/xxxx).
 */

function wireForm(formId, successId) {
  const form = document.getElementById(formId);
  const success = document.getElementById(successId);
  if (!form || !success) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const endpoint = form.getAttribute("action") || "";

    // Demo fallback: if no real endpoint is set, just show success.
    if (endpoint.includes("yourFormId")) {
      showSuccess();
      return;
    }

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" }
      });
      if (res.ok) {
        showSuccess();
      } else {
        alert("Submission failed / 提交失败. Please try again.");
      }
    } catch (err) {
      alert("Network error / 网络错误. Please try again.");
    }
  });

  function showSuccess() {
    form.reset();
    form.style.display = "none";
    success.classList.add("show");
    success.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  wireForm("bookingForm", "successMsg");
  wireForm("intakeForm", "successMsg");
});
