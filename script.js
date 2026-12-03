// Contact form handling.
// Set FORM_ENDPOINT to a Formspree (or similar) URL to send submissions as JSON,
// for example "https://formspree.io/f/abcdwxyz". While it is empty, the form
// opens the visitor's email app with the message filled in.
var FORM_ENDPOINT = "";
var CONTACT_EMAIL = "hploffice365@gmail.com";

(function () {
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = document.getElementById("form-status");

  function say(text) { status.textContent = text; }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (form.elements["website"] && form.elements["website"].value) return; // honeypot

    var data = {
      name: form.elements["name"].value.trim(),
      email: form.elements["email"].value.trim(),
      company: form.elements["company"].value.trim(),
      topic: form.elements["topic"].value,
      message: form.elements["message"].value.trim()
    };

    if (!data.name || !data.email || !data.message) {
      say("Please fill in your name, email and message.");
      return;
    }

    if (FORM_ENDPOINT) {
      say("Sending...");
      fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", "Accept": "application/json" },
        body: JSON.stringify(data)
      }).then(function (res) {
        if (res.ok) {
          form.reset();
          say("Thanks, your message is on its way. We will reply by email.");
        } else {
          say("Something went wrong. Please email us at " + CONTACT_EMAIL + ".");
        }
      }).catch(function () {
        say("Could not send. Please email us at " + CONTACT_EMAIL + ".");
      });
      return;
    }

    var subject = "Website enquiry: " + data.topic;
    var body = "Name: " + data.name + "\nEmail: " + data.email + "\nCompany: " + data.company +
      "\nInterested in: " + data.topic + "\n\n" + data.message;
    window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);
    say("Your email app should open with the message ready to send. If it does not, write to " + CONTACT_EMAIL + ".");
  });
})();
