// WHY: Keep configuration in one place so the endpoint can be updated easily for different deployments.
const CONFIG = {
  APPS_SCRIPT_ENDPOINT: 'https://your-apps-script-url/exec'
};

// WHY: Small module to initialize UI and handle signup flow; keeps global scope minimal and groups related logic.
const App = (function () {
  const form = () => document.getElementById('signup-form');

  // WHY: Validate email format quickly on the client to reduce bad submissions and improve UX; server must still re-validate.
  function isValidEmail(email) {
    return /\S+@\S+\.\S+/.test(email);
  }

  // WHY: Show a simple toast to the user to confirm actions without requiring extra UI elements; keeps feedback immediate.
  function showMessage(msg) {
    if (window.M && M.toast) M.toast({ html: msg });
    else alert(msg);
  }

  // WHY: Handle the submit lifecycle: validate, optimistically disable, post to Apps Script, then update UI accordingly.
  async function handleSubmit(e) {
    e.preventDefault();
    const f = form();
    if (!f) return;
    const name = (f.name.value || '').trim();
    const email = (f.email.value || '').trim();
    const plan = (f.plan.value || 'monthly');

    if (!name || !isValidEmail(email)) {
      showMessage('Please enter a valid name and email.');
      return;
    }

    const btn = f.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;

    try {
      const res = await fetch(CONFIG.APPS_SCRIPT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, plan, ts: new Date().toISOString() })
      });

      if (res.ok) {
        f.innerHTML = '<p>Thanks! Check your email for details.</p>';
      } else {
        throw new Error('Network response not ok');
      }
    } catch (err) {
      // WHY: Keep fallback clear and actionable so users know to retry or contact support.
      showMessage('Submission failed — please try again later.');
      if (btn) btn.disabled = false;
    }
  }

  // WHY: Initialize UI components from Materialize and attach event handlers; runs once on DOMContentLoaded.
  function init() {
    document.querySelectorAll('select').forEach(el => {
      if (window.M && M.FormSelect) M.FormSelect.init(el);
    });

    // WHY: If using a hamburger/sidenav, initialize it here. This is the place to call:
    // M.Sidenav.init(document.querySelectorAll('.sidenav'))

    const f = form();
    if (f) f.addEventListener('submit', handleSubmit);
  }

  return { init };
}());

document.addEventListener('DOMContentLoaded', App.init);
