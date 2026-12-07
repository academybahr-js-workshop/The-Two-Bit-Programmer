export const extractFormData = (formTarget) => {
  let newData = {};

  for (let i = 0; i < formTarget.length; i++) {
    const inputName = formTarget[i].getAttribute("name");
    const tagName =  formTarget[i].tagName;

    if (tagName != "BUTTON") {
      let inputValue;

      if (formTarget[i].getAttribute("type") == "file") {
        inputValue = formTarget[i].files[0]
      }else {
        inputValue = formTarget[i].value
      }

      newData = { ...newData, [inputName]: inputValue };
    }
  }

  return newData
};