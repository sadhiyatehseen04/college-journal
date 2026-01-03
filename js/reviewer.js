const user = JSON.parse(localStorage.getItem("loggedInUser"));
const userInfo = document.getElementById("userInfo");

if (user && userInfo) {
  userInfo.textContent = `${user.name} (${user.role})`;
}

document.addEventListener("DOMContentLoaded", () => {
  const journalsKey = "journals";
  let journals = JSON.parse(localStorage.getItem(journalsKey)) || [];
  const cardsContainer = document.querySelector(".journal-cards");

  function renderCards() {
    cardsContainer.innerHTML = "";
    journals.forEach(j => {
      if (j.status === "Posted") {
        const card = document.createElement("div");
        card.classList.add("journal-card");
        card.innerHTML = `
          <h3>${j.title}</h3>
          <p>By ${j.author} | Published: ${j.date}</p>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit...</p>
          <div class="card-actions">
            <button class="secondary-btn read-btn">Read</button>
            <button class="secondary-btn like-btn">Like</button>
            <button class="secondary-btn comment-btn">Comment</button>
            <button class="secondary-btn share-btn">Share</button>
          </div>
        `;
        cardsContainer.appendChild(card);

        card.querySelector(".read-btn").addEventListener("click", () => alert(`Reading: ${j.title}`));
        card.querySelector(".like-btn").addEventListener("click", () => alert(`Liked: ${j.title}`));
        card.querySelector(".comment-btn").addEventListener("click", () => alert(`Commented on: ${j.title}`));
        card.querySelector(".share-btn").addEventListener("click", () => alert(`Shared: ${j.title}`));
      }
    });
  }

  renderCards();
});
