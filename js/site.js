const welcomeDialog = document.querySelector("#welcome-dialog");
const closeWelcomeButton = document.querySelector("[data-close-welcome]");

if (welcomeDialog instanceof HTMLDialogElement) {
  welcomeDialog.showModal();
  closeWelcomeButton?.addEventListener("click", () => welcomeDialog.close());
}

const promptForm = document.querySelector("#photo-prompt-form");
const promptOutput = document.querySelector("#prompt-output");

function createPhotoPrompt(subject) {
  const cleanSubject = subject.trim().replace(/\s+/g, " ");

  if (!cleanSubject) {
    return "Add a subject or feeling to get your photo idea.";
  }

  const ideas = [
    `Look for an unexpected reflection around ${cleanSubject}.`,
    `Wait for side light to bring out the details in ${cleanSubject}.`,
    `Try framing ${cleanSubject} with something in the foreground.`
  ];
  const ideaIndex = (cleanSubject.length + new Date().getDay()) % ideas.length;

  return ideas[ideaIndex];
}

promptForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!(promptForm instanceof HTMLFormElement) || !(promptOutput instanceof HTMLElement)) {
    return;
  }

  const formData = new FormData(promptForm);
  const subject = String(formData.get("subject") ?? "");
  promptOutput.textContent = createPhotoPrompt(subject);
});

const copyrightYear = document.querySelector("#copyright-year");
if (copyrightYear) {
  copyrightYear.textContent = String(new Date().getFullYear());
}
