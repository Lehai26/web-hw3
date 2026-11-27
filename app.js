//app.js
const posterUrl = (path, size) => "https://image.tmdb.org/t/p/" + size + path;
console.log(posterUrl(movies[0].poster, "w342"));

 function sortBy(list, key, desc = false) {
    const sign = desc ? -1 : 1;

    return [...list].sort((a, b) => {
        if (typeof a[key] === "string") {
            return sign * a[key].localeCompare(b[key]);
        } else {
            return sign * (a[key] - b[key]);
        }
    });
}

function search(list, keyword) { 
    const results = [];
    const w = keyword.trim().toLowerCase();
    for(let i = 0;i<list.length;i++){
        if(list[i].title.includes(w)){
            results.push(list[i]);
        }
    }
    return results;
 }