(() => {
  const patterns = {
    name: String.raw`[\p{L}][\p{L}\p{M} .'\-]{1,79}`,
    email: String.raw`[^@\s]+@[^@\s]+\.[^@\s]{2,}`,
    phone: String.raw`(?:\+91[\s\-]?)?[6-9][0-9]{9}`,
    address: String.raw`[\p{L}\p{M}0-9\s,.'/#&():\-]{10,250}`,
    message: String.raw`[\s\S]{10,1000}`,
    location: String.raw`[\p{L}][\p{L}\p{M} .'\-]{1,59}`,
    pin: String.raw`[0-9]{6}`,
    newPassword: String.raw`(?=.*\p{L})(?=.*[0-9])[\s\S]{8,64}`,
    password: String.raw`[\s\S]{8,128}`
  };
  const configure = (element, pattern, message, maxLength, minLength) => {
    element.pattern = pattern;
    element.title = message;
    if (maxLength) element.maxLength = maxLength;
    if (minLength) element.minLength = minLength;
  };
  const configureTextarea = (element, pattern, message, maxLength, minLength) => {
    const matcher = new RegExp(`^(?:${pattern})$`, "u");
    element.title = message;
    const validate = () => {
      element.setCustomValidity(!element.value && element.required || matcher.test(element.value) ? "" : message);
    };
    if (maxLength) element.maxLength = maxLength;
    if (minLength) element.minLength = minLength;
    element.addEventListener("input", validate);
    element.addEventListener("change", validate);
    validate();
  };

  document.querySelectorAll('input[type="email"]').forEach(input => {
    input.required = true;
    configure(input, patterns.email, "Enter a valid email address, for example name@example.com.", 254, 6);
  });
  document.querySelectorAll('input[name="name"]').forEach(input => {
    input.required = true;
    configure(input, patterns.name, "Enter a name using letters, spaces, apostrophes or hyphens (2–80 characters).", 80, 2);
  });
  document.querySelectorAll('input[type="tel"], input[name="phone"]').forEach(input => {
    input.required = true;
    input.inputMode = "tel";
    configure(input, patterns.phone, "Enter a 10-digit Indian mobile number, optionally prefixed with +91.", 14, 10);
  });
  document.querySelectorAll('textarea[name="address"]').forEach(input => {
    input.required = true;
    configureTextarea(input, patterns.address, "Enter a 10-250 character delivery address using letters, numbers and common address punctuation.", 250, 10);
  });
  document.querySelectorAll('textarea[name="message"]').forEach(input => {
    input.required = true;
    configureTextarea(input, patterns.message, "Enter a message between 10 and 1,000 characters.", 1000, 10);
  });
  document.querySelectorAll('input[name="city"], input[name="state"]').forEach(input => {
    input.required = true;
    configure(input, patterns.location, "Use a location name with letters, spaces, apostrophes or hyphens (2–60 characters).", 60, 2);
  });
  document.querySelectorAll('input[name="pincode"]').forEach(input => {
    input.required = true;
    input.inputMode = "numeric";
    configure(input, patterns.pin, "Enter a 6-digit PIN code.", 6, 6);
  });
  document.querySelectorAll('input[type="password"]').forEach(input => {
    input.required = true;
    if (input.autocomplete === "new-password") {
      configure(input, patterns.newPassword, "Use 8–64 characters, including at least one letter and one number.", 64, 8);
    } else {
      configure(input, patterns.password, "Enter a password between 8 and 128 characters.", 128, 8);
    }
  });
  document.querySelectorAll('select[required]').forEach(select => {
    select.required = true;
  });

  let feedbackId = 0;
  const getErrorMessage = field => {
    const validity = field.validity;
    if (validity.valueMissing) return field.type === "email" ? "Please enter your email address." : "This field is required.";
    if (field.type === "email" && (validity.typeMismatch || validity.patternMismatch)) {
      return "Enter a valid email address, such as name@example.com.";
    }
    if (validity.patternMismatch || validity.tooShort || validity.tooLong || validity.customError) {
      return field.title || field.validationMessage;
    }
    return field.validationMessage || "Please check this field.";
  };
  const addFeedback = (field, target) => {
    const error = document.createElement("small");
    const fieldId = field.id || `validation-field-${++feedbackId}`;
    field.id = fieldId;
    error.id = `${fieldId}-error`;
    error.className = "field-error";
    error.setAttribute("aria-live", "polite");
    error.setAttribute("aria-atomic", "true");
    error.hidden = true;
    if (target === field) {
      field.insertAdjacentElement("afterend", error);
    } else {
      target.append(error);
    }

    const descriptions = (field.getAttribute("aria-describedby") || "").split(/\s+/).filter(Boolean);
    descriptions.push(error.id);
    field.setAttribute("aria-describedby", descriptions.join(" "));

    let touched = false;
    const update = force => {
      const visible = !field.validity.valid && (touched || force);
      error.hidden = !visible;
      error.textContent = visible ? getErrorMessage(field) : "";
      field.classList.toggle("field-invalid", visible);
      if (target !== field) target.classList.toggle("field-invalid", visible);
      if (visible) field.setAttribute("aria-invalid", "true");
      else field.removeAttribute("aria-invalid");
    };
    const showAfterInteraction = () => {
      touched = true;
      update(false);
    };
    field.addEventListener("input", showAfterInteraction);
    field.addEventListener("change", showAfterInteraction);
    field.addEventListener("blur", showAfterInteraction);
    field.addEventListener("invalid", () => {
      touched = true;
      update(true);
    });
    update(false);
  };

  document.querySelectorAll("form").forEach(form => {
    const fields = form.querySelectorAll('input[required]:not([type="checkbox"]):not([type="radio"]), textarea[required], select[required]');
    const requiredRadios = form.querySelectorAll('input[type="radio"][required]');
    if (!fields.length && !requiredRadios.length) return;

    form.noValidate = true;
    fields.forEach(field => addFeedback(field, field));

    const radioGroups = new Map();
    requiredRadios.forEach(radio => {
      if (!radioGroups.has(radio.name)) radioGroups.set(radio.name, radio);
    });
    radioGroups.forEach(radio => addFeedback(radio, radio.closest("fieldset") || radio.parentElement));

    form.addEventListener("submit", event => {
      if (!form.checkValidity()) {
        event.preventDefault();
        const firstInvalid = Array.from(form.elements).find(field => field.willValidate && !field.validity.valid);
        if (firstInvalid) firstInvalid.focus();
      }
    });
  });
})();
