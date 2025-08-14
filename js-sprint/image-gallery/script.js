console.log("website is up and running")
var accessKey = "cgjz0wj2t6hNFgsn9tlQKkpVE3Heb0UedltJbSAN7jA";
var cards = document.querySelector('#cards')
var searchInput = document.querySelector('#search')
var searchBtn = document.querySelector('#search-btn')

async function getImages(query = "heaven") {
cards.innerHTML = "<p>Loading...</p>";
var url = `https://api.unsplash.com/search/photos?query=${query}&client_id=${accessKey}&per_page=12&orientation=landscape`;


try {
    var response = await fetch(url);
    var data = await response.json();
    var results = data.results;
    cards.innerHTML = "";
    console.log(results)

    results.forEach(photo =>{
        const img = document.createElement("img")
        img.src = photo.urls.small;
        img.alt = photo.alt_description || ":]"
       cards.append(img);
    })

} catch (error) {
    cards.innerHTML = "<p>Error loading image...</p>"
    console.error(error)
}}

searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim();
    if (query) getImages(query);
});

getImages();