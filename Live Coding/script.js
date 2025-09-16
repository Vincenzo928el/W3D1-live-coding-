  const openSearch = document.getElementById("openSearch");
  const closeSearch = document.getElementById("closeSearch");
  const searchBar = document.getElementById("searchBar");
  const searchInput = document.getElementById("searchInput");

  openSearch.addEventListener("click", function(e) {
    e.preventDefault();
    searchBar.classList.remove("d-none");
    searchInput.focus();
  });

  closeSearch.addEventListener("click", function() {
    searchBar.classList.add("d-none");
  });

