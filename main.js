let bookmarks = [];
let submitBtn = document.getElementById('submitBtn');
let errorMsg = document.getElementById('errorMsg');

submitBtn.addEventListener('click', addBookmark);

function addBookmark() {
  let name = document.getElementById('siteName').value.trim();
  let url  = document.getElementById('siteURL').value.trim();

  if (name.length < 3 || !/^https?:\/\//.test(url)) {
    showError("Invalid input!");
    return;
  }

  let bookmark = { name, url };
  bookmarks.push(bookmark);
  displayBookmarks();
  clearForm();
}

function displayBookmarks() {
  let tableContent = document.getElementById('tableContent');
  tableContent.innerHTML = "";
  bookmarks.forEach((bookmark, index) => {
    tableContent.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${bookmark.name}</td>
        <td><a href="${bookmark.url}" target="_blank" class="btn btn-success btn-sm">Visit</a></td>
        <td><button onclick="deleteBookmark(${index})" class="btn btn-danger btn-sm">Delete</button></td>
      </tr>
    `;
  });
}

function deleteBookmark(index) {
  bookmarks.splice(index, 1);
  displayBookmarks();
}

function clearForm() {
  document.getElementById('siteName').value = "";
  document.getElementById('siteURL').value = "";
}

function showError(text) {
  errorMsg.style.display = 'block';
  errorMsg.innerHTML = text;
  setTimeout(() => errorMsg.style.display = 'none', 3000);
}
// أول مرة
displayBookmarks();

function showSuccess(msg) {
  let box = document.createElement("div");
  box.className = "alert alert-success mt-3";
  box.innerText = msg;
  document.querySelector(".container").prepend(box);
  setTimeout(()=> box.remove(), 2000);
}
