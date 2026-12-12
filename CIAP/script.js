const openFormTriggers = [
  document.getElementById("openFormBtnHero"),
  document.getElementById("openFormBtnNav"),
  document.getElementById("openFormBtnFooter"),
].filter(Boolean);

const closeFormBtn = document.getElementById("closeFormBtn");
const formSection = document.getElementById("donationFormSection");
const donationForm = document.getElementById("foodDonationForm");
const successBanner = document.getElementById("formSuccessBanner");
const pledgesList = document.getElementById("pledgesList");
const pledgeCounter = document.getElementById("pledgeCounter");

let totalPledges = pledgesList ? pledgesList.children.length : 0;

function updatePledgeCounter() {
  if (!pledgeCounter) return;
  pledgeCounter.textContent = `${totalPledges} active ${
    totalPledges === 1 ? "pledge" : "pledges"
  }`;
}

function openDonationForm() {
  if (!formSection) return;
  formSection.classList.remove("hidden");

  const preparedInput = document.getElementById("preparedTime");
  if (preparedInput && !preparedInput.value) {
    preparedInput.value = getLocalDateTimeValue();
  }

  formSection.scrollIntoView({ behavior: "smooth", block: "start" });

  const firstInput = document.getElementById("donorName");
  if (firstInput) {
    setTimeout(() => firstInput.focus(), 250);
  }
}

function closeDonationForm() {
  if (!formSection) return;
  formSection.classList.add("hidden");
}

function getLocalDateTimeValue() {
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 16);
}

function setFieldError(fieldName, message) {
  const errorEl = document.querySelector(`.error-msg[data-for="${fieldName}"]`);
  const inputEl = document.getElementById(fieldName);

  if (errorEl) {
    errorEl.textContent = message;
  }
  if (inputEl && inputEl.type !== "checkbox") {
    inputEl.classList.toggle("invalid", Boolean(message));
  }
}

function clearAllErrors() {
  const errorElements = document.querySelectorAll(".error-msg");
  errorElements.forEach((el) => {
    el.textContent = "";
  });

  const invalidInputs = donationForm.querySelectorAll(".invalid");
  invalidInputs.forEach((el) => el.classList.remove("invalid"));

  if (successBanner) {
    successBanner.classList.add("hidden");
    successBanner.textContent = "";
  }
}

function validateDonationForm(data) {
  let isValid = true;

  if (!data.donorName.trim()) {
    setFieldError("donorName", "Please enter your name or organization.");
    isValid = false;
  }

  const digitsOnlyPhone = data.phoneNumber.replace(/\D/g, "");
  if (digitsOnlyPhone.length < 7) {
    setFieldError("phoneNumber", "Please enter a valid contact phone number.");
    isValid = false;
  }

  if (!data.foodCategory) {
    setFieldError("foodCategory", "Please choose a food category.");
    isValid = false;
  }

  const servingsNum = Number(data.servingsCount);
  if (!Number.isFinite(servingsNum) || servingsNum < 1) {
    setFieldError("servingsCount", "Enter at least 1 serving or unit.");
    isValid = false;
  }

  if (!data.preparedTime) {
    setFieldError("preparedTime", "Please specify when the food was prepared.");
    isValid = false;
  }

  if (!data.pickupWindow) {
    setFieldError("pickupWindow", "Please enter a pickup deadline time.");
    isValid = false;
  }

  if (!data.pickupLocation.trim()) {
    setFieldError("pickupLocation", "Please provide a pickup address or landmark.");
    isValid = false;
  }

  if (!data.safetyConfirm) {
    setFieldError("safetyConfirm", "Please confirm food safety before submitting.");
    isValid = false;
  }

  return isValid;
}

function createPledgeCard(data) {
  const article = document.createElement("article");
  article.className = "pledge-card";

  const topRow = document.createElement("div");
  topRow.className = "pledge-top";

  const tag = document.createElement("span");
  tag.className = "pledge-tag";
  tag.textContent = data.foodCategory;

  const servings = document.createElement("span");
  servings.className = "pledge-servings";
  servings.textContent = `${data.servingsCount} servings`;

  topRow.append(tag, servings);

  const title = document.createElement("h3");
  title.textContent = data.donorName.trim();

  const meta = document.createElement("p");
  meta.className = "pledge-meta";
  meta.append(
    document.createTextNode("Pickup until "),
    createStrongText(data.pickupWindow),
    document.createTextNode(` • ${data.pickupLocation.trim()}`)
  );

  const notes = document.createElement("p");
  notes.className = "pledge-notes";
  notes.textContent =
    data.notes.trim() || "No extra storage or allergen notes provided.";

  article.append(topRow, title, meta, notes);
  return article;
}

function createStrongText(text) {
  const strong = document.createElement("strong");
  strong.textContent = text;
  return strong;
}

openFormTriggers.forEach((btn) => {
  btn.addEventListener("click", openDonationForm);
});

if (closeFormBtn) {
  closeFormBtn.addEventListener("click", closeDonationForm);
}

if (donationForm) {
  donationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearAllErrors();

    const formData = {
      donorName: document.getElementById("donorName").value,
      phoneNumber: document.getElementById("phoneNumber").value,
      foodCategory: document.getElementById("foodCategory").value,
      servingsCount: document.getElementById("servingsCount").value,
      preparedTime: document.getElementById("preparedTime").value,
      pickupWindow: document.getElementById("pickupWindow").value,
      pickupLocation: document.getElementById("pickupLocation").value,
      notes: document.getElementById("notes").value,
      safetyConfirm: document.getElementById("safetyConfirm").checked,
    };

    if (!validateDonationForm(formData)) {
      const firstError = donationForm.querySelector(".invalid, .error-msg:not(:empty)");
      if (firstError) {
        firstError.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    if (pledgesList) {
      const newCard = createPledgeCard(formData);
      pledgesList.prepend(newCard);
      totalPledges += 1;
      updatePledgeCounter();
    }

    if (successBanner) {
      successBanner.textContent = `Thank you, ${formData.donorName.trim()}! Your pledge (${formData.servingsCount} servings of ${formData.foodCategory}) has been added to Recent Pledges.`;
      successBanner.classList.remove("hidden");
    }

    donationForm.reset();
    const preparedInput = document.getElementById("preparedTime");
    if (preparedInput) {
      preparedInput.value = getLocalDateTimeValue();
    }
  });

  donationForm.addEventListener("reset", () => {
    setTimeout(clearAllErrors, 0);
  });
}

document.addEventListener("keydown", (event) => {
  if (
    event.key === "Escape" &&
    formSection &&
    !formSection.classList.contains("hidden")
  ) {
    closeDonationForm();
  }
});

updatePledgeCounter();