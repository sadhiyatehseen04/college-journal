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
      if (j.status === "Sent" || j.status === "Posted") {
        const tr = document.createElement("tr");
        tr.innerHTML = `
          <td>${j.title}</td>
          <td>${j.author}</td>
          <td>${j.date}</td>
          <td><span class="status ${j.status.toLowerCase()}">${j.status}</span></td>
          <td>
            ${j.status === "Sent" ? `<button class="secondary-btn review-btn">Review</button>
            <button class="secondary-btn post-btn">Post</button>` : `<button class="secondary-btn">View</button>`}
          </td>
        `;
        tableBody.appendChild(tr);

        const postBtn = tr.querySelector(".post-btn");
        if (postBtn) {
          postBtn.addEventListener("click", () => {
            j.status = "Posted";
            localStorage.setItem(journalsKey, JSON.stringify(journals));
            renderTable();
            alert(`Journal "${j.title}" has been posted!`);
          });
        }

        const reviewBtn = tr.querySelector(".review-btn");
        if (reviewBtn) {
          reviewBtn.addEventListener("click", () => {
            alert(`Reviewing journal: ${j.title}`);
          });
        }
      }
    });
  }

  renderTable();
});
