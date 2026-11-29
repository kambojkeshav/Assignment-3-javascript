async function getUsers() {
  let message = document.getElementById("message");
  let userList = document.getElementById("userList");

  message.style.color = "black";
  message.textContent = "Loading users...";
  userList.innerHTML = "";

  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");
    let users = await response.json();

    message.textContent = "";

    users.forEach(function (user) {
      let card = document.createElement("div");
      card.style.border = "1px solid black";
      card.style.padding = "10px";
      card.style.margin = "10px";

      card.innerHTML =
        "<h3>" + user.name + "</h3>" +
        "<p>Email: " + user.email + "</p>" +
        "<p>Phone: " + user.phone + "</p>";

      userList.appendChild(card);
    });
  } catch (error) {
    message.style.color = "red";
    message.textContent = "Error: Could not load users.";
  }
}

document.getElementById("fetchBtn").addEventListener("click", getUsers);