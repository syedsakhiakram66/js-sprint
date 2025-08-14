console.log("website is up and running");
var quote = document.getElementById("quote");
var author = document.getElementById("author");
var reset = document.getElementById("refresh");

async function fetchQuote() {
  const response = await fetch("http://localhost:5000/quote");
  if (!response.ok) {
    throw new Error("Network response was not ok");
  }
  const data = await response.json();
  return data;
}

// Fetch and display the quote and author
fetchQuote().then(data => {
  quote.innerText = data.quote;
  author.innerText = data.author;
}).catch(error => {
  console.error("Error fetching quote:", error);
  quote.innerText = "Failed to load quote.";
  author.innerText = "";
});

reset.addEventListener("click", function() {
  location.reload();
});