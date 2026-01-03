const user = JSON.parse(localStorage.getItem("loggedInUser"));
const userInfo = document.getElementById("userInfo");

if (user && userInfo) {
  userInfo.textContent = `${user.name} (${user.role})`;
}

document.addEventListener("DOMContentLoaded", () => {
  const journalsKey = "journals";
  let journals = JSON.parse(localStorage.getItem(journalsKey)) || [];
  const tableBody = document.querySelector(".journal-table tbody");

  function renderTable() {
    tableBody.innerHTML = "";
    journals.forEach(j => {
      if (j.role === "publisher") {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${j.title}</td>
          <td>${j.date}</td>
          <td><span class="status ${j.status.toLowerCase()}">${j.status}</span></td>
          <td>
            ${j.status === "Draft" ? `<button class="secondary-btn edit-btn">Edit</button>
            <button class="secondary-btn send-btn">Send to Admin</button>` : `<button class="secondary-btn">View</button>`}
          </td>
        `;
        tableBody.appendChild(tr);

        const sendBtn = tr.querySelector(".send-btn");
        if (sendBtn) {
          sendBtn.addEventListener("click", () => {
            j.status = "Sent";
            localStorage.setItem(journalsKey, JSON.stringify(journals));
            renderTable();
          });
        }
      }
    });
  }

  renderTable();

  const createBtn = document.querySelector(".primary-btn");
  createBtn.addEventListener("click", () => {
    const title = prompt("Enter Journal Title:");
    if (!title) return alert("Title is required!");
    const newJournal = {
      id: Date.now(),
      title: title,
      author: "Publisher Name",
      date: new Date().toISOString().split("T")[0],
      status: "Draft",
      role: "publisher"
    };
    journals.push(newJournal);
    localStorage.setItem(journalsKey, JSON.stringify(journals));
    renderTable();
  });
});
