const cards = document.querySelector(".cards");

function getData(){
    fetch("https://fakestoreapi.com/products")
  .then((res) => res.json())
  .then((data) => {
    for (let i = 0; i < data.length; i++) {
      console.log(data[i]);
      cards.innerHTML += `
          <div class="card">
            <img src="${data[i].image}" alt="">
            <br/>
            <strong>${data[i].price}</strong>
            <h1>${data[i].category}</h1>
            <p>${data[i].description}</p>
          </div>
        `;
    }
  });
}

getData();