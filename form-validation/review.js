/* =========================================================================
   GIN446 – Web Programming · Chapter 7 - JavaScript Part 2
   Lab 06: Review Before You Submit

   Student name : Gebran
   Student ID   : 202500554

   Only HTML, CSS and JavaScript. Do not modify profile.html, style.css or
   confirmation.html: all your work is in this file.
   Test often: save, reload profile.html (F5), keep the console open (F12).
   ========================================================================= */

// The elements you need (already selected for you)
const form = document.getElementById("profile-form");
const panel = document.getElementById("review");
const list = document.getElementById("review-list");
const editBtn = document.getElementById("edit-btn");
const confirmBtn = document.getElementById("confirm-btn");


/* TASK 1 + TASK 2 – Intercept and validate the submission
   - Listen to the "submit" event of the form.
   - Cancel its default action, so the page stays here.
   - If the form is not valid: show the browser's warnings and stop.
   - If it is valid: showReview(collectData());                            */
form.addEventListener("submit", function (event) {
  event.preventDefault();               // stay on this page

  if (!form.reportValidity()) {         // invalid: warnings shown, stop here
    return;
  }

  showReview(collectData());            // valid: go to the review panel
});


/* TASK 3 – Collect every value
   Return an ARRAY of objects { label, value }, one per field, for example:
     [ { label: "Full name", value: "Lea Haddad" },
       { label: "Skills",    value: "programming, ai" }, ... ]
   Fields: fullname, email, studentId, age, major, graduation (radio),
           skills (checkboxes), software (multiple select), bio, consent.   */
function collectData() {
  const rows = [];

  // Helper: turn a list of elements into "a, b, c"
  const joinValues = (nodes) =>
    Array.from(nodes).map((n) => n.value).join(", ");

  rows.push({ label: "Full name",  value: form.elements.fullname.value });
  rows.push({ label: "Email",      value: form.elements.email.value });
  rows.push({ label: "Student ID", value: form.elements.studentId.value });
  rows.push({ label: "Age",        value: form.elements.age.value });
  rows.push({ label: "Major",      value: form.elements.major.value });

  // Radio: .value of the group is the selected one
  rows.push({ label: "Graduation", value: form.elements.graduation.value });

  // Checkboxes: only the checked ones
  const skills = form.querySelectorAll('input[name="skills"]:checked');
  rows.push({ label: "Skills", value: joinValues(skills) || "None" });

  // Multiple select
  const software = form.elements.software.selectedOptions;
  rows.push({ label: "Software", value: joinValues(software) || "None" });

  rows.push({ label: "Bio", value: form.elements.bio.value || "(empty)" });
  rows.push({ label: "Consent", value: form.elements.consent.checked ? "Yes" : "No" });

  return rows;
}


/* TASK 4 – Fill and open the review panel
   For each row: create a <dt> (label) and a <dd> (value) with createElement,
   fill them with textContent, append them to the list.
   Clear the list first. Then hide the form and open the panel (classList). */
function showReview(rows) {
  list.innerHTML = "";                       // clear old content

  rows.forEach(function (row) {
    const dt = document.createElement("dt");
    dt.textContent = row.label;

    const dd = document.createElement("dd");
    dd.textContent = row.value;

    list.appendChild(dt);
    list.appendChild(dd);
  });

  form.classList.add("hidden");     // hide the form
  panel.classList.add("open");      // show the panel
}


/* TASK 5 – Edit: close the panel and show the form again (no reload).      */
editBtn.addEventListener("click", function () {
  panel.classList.remove("open");     // close the panel
  form.classList.remove("hidden");    // show the form again
});


/* TASK 6 – Confirm & Submit: send the form to confirmation.html,
   WITHOUT firing the "submit" event again (no loop).                       */
confirmBtn.addEventListener("click", function () {
  form.submit();
});