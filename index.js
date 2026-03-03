const signupButton = document.getElementById("signup");
const resultSpan = document.getElementById("result");

signupButton.addEventListener("click", (e) => {
  e.preventDefault();
  const form = document.getElementById("form");

  const formData = {};

  for (let i = 0; i < form.elements.length; i++) {
    let element = form.elements[i];
    
    if (element.name === "gender") {
      if (element.checked) {
        formData.gender = element.value;
      }
    } else if (element.name === "hobby") {
      if (!formData.hobbies) formData.hobbies = [];
      if (element.checked) {
        formData.hobbies.push(element.value);
      }
    } else if (element.name && element.value) {
      formData[element.name] = element.value;
    }
  }

  if (formData.hobbies && formData.hobbies.length > 0) {
    resultSpan.textContent = formData.hobbies.join(", ");
  } else {
    resultSpan.textContent = "None selected";
  }

  console.log("Form Data Collected:", formData);
});
