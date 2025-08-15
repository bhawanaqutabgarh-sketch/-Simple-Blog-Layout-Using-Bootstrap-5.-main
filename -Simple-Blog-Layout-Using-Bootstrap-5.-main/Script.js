document.addEventListener("DOMContentLoaded", () => {
  const blogContainer = document.getElementById("blogContainer");
  const loadMoreBtn = document.getElementById("loadMore");

  const extraPosts = [
    {
      title: "Wonders of the Ocean",
      text: "Dive into the mysteries of the ocean, where life thrives in ways we've barely begun to understand.",
      img: "https://picsum.photos/400/250?random=4"
    },
    {
      title: "The Art of Minimalism",
      text: "Learn how to declutter your space and mind for a more peaceful life.",
      img: "https://picsum.photos/400/250?random=5"
    },
    {
      title: "Tech Innovations 2025",
      text: "From AI breakthroughs to quantum computing — the future is here.",
      img: "https://picsum.photos/400/250?random=6"
    }
  ];

  let loaded = false;

  loadMoreBtn.addEventListener("click", () => {
    if (!loaded) {
      extraPosts.forEach(post => {
        const col = document.createElement("div");
        col.className = "col-md-6 col-lg-4";
        col.innerHTML = `
          <div class="card shadow-sm h-100">
            <img src="${post.img}" class="card-img-top" alt="Post Image">
            <div class="card-body d-flex flex-column">
              <h5 class="card-title fw-bold">${post.title}</h5>
              <p class="card-text flex-grow-1">${post.text}</p>
              <a href="#" class="btn btn-primary mt-auto">Read More</a>
            </div>
          </div>
        `;
        blogContainer.appendChild(col);
      });
      loaded = true;
      loadMoreBtn.style.display = "none";
    }
  });
});

