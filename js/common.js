// Load Header
fetch("header.html")
  .then(response => {
    if (!response.ok) {
      throw new Error("Header file not found!");
    }
    return response.text();
  })
  .then(data => {
    document.getElementById("header").innerHTML = data;
  })
  .catch(error => console.log("Header Error:", error));


// Load Footer
fetch("footer.html")
  .then(response => {
    if (!response.ok) {
      throw new Error("Footer file not found!");
    }
    return response.text();
  })
  .then(data => {
    document.getElementById("footer").innerHTML = data;
  })
  .catch(error => console.log("Footer Error:", error));