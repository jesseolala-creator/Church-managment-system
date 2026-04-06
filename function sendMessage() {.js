function sendMessage() {
  const input = document.getElementById("userInput").value;
  const response = document.getElementById("response");

  if (input === "") {
    response.innerText = "Andika kitu kwanza!";
    return;
  }

  // Hapa unaweza ku-connect AI API baadaye
  response.innerText = "Umeandika: " + input;
}