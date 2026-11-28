//app.js
const posterUrl = (path, size) => "https://image.tmdb.org/t/p/" + size + path;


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
    for (let i = 0; i < list.length; i++) {
        if (list[i].title.includes(w)) {
            results.push(list[i]);
        }
    }
    return results;
}

// renderCards : ... ⇒ ...
function renderCards(list) {
    const board = document.querySelector(".board");
    board.innerHTML = "";
    for (const m of list) {
        const card = document.createElement("article");
        card.className = "card";

        card.setAttribute("data-type", m.type);
        card.setAttribute("data-title", m.title);
        if (m.rating >= 8) { card.classList.add("hot"); }
        if (!m.poster) {
            card.classList.add("no-poster");
        }

        let posterHtml;
        if (m.poster) {
            posterHtml = `<img class="poster" src="${posterUrl(m.poster, "w342")}" alt="${m.title} 포스터">`;
        } else {
            posterHtml = `<div class="poster-fallback">${m.title[0]}</div>`;
        }





        card.innerHTML = `
 ${posterHtml}
${m.type === "boxoffice" ?
                `<span class="rank">${m.rank}</span>` : ""}
 <span class="badge">${m.rating}</span>
 <div class="info">
 <h3>${m.title}</h3>
 <p class="year">${m.year}</p>
 <button class="like" type="button">♥</button>
 </div>`;
        board.appendChild(card);
    }
    document.getElementById("count").textContent = list.length + "편";



    if (list.length === 0) { board.classList.add("is-empty"); } else { board.classList.remove("is-empty"); }
}


function getView(){
 
const keyword = document.getElementById("q").value;
let result = search(movies, keyword);


document.querySelector('input[name="type"]:checked').value
const typeValue = document.querySelector('input[name="type"]:checked').value;
if (typeValue !== "all") {
  result = result.filter(m => m.type === typeValue);
  
}

const key = document.getElementById("sort").value;
return sortBy(result, key, key !== "title");


}

function refresh(){
     renderCards(getView());
}
refresh();
document.getElementById("q").addEventListener("input", refresh);
document.getElementById("sort").addEventListener("change,", refresh);
document.getElementById("typeFilter").addEventListener("change", refresh);






