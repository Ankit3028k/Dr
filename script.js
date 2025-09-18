function readMore(moreId, linkId) {
  let moreText = document.getElementById(moreId);
  let link = document.getElementById(linkId);

  if (moreText.style.display === "none" || moreText.style.display === "") {
    moreText.style.display = "inline";
    link.textContent = "Read Less";
  } else {
    moreText.style.display = "none";
    link.textContent = "Read More";
  }
}