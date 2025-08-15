async function basicFetch() {
  const output = document.getElementById("basicOutput");
  output.innerHTML = "Loading...";
  try {
    console.log(
      "Hello from our first try-catch block in the Fetch API Session"
    );
    const response = await fetch("https://dummyjson.com/products")
    .then((res) => res.json()
    );
    console.log(response);
    console.log(response.products);
    
    output.innerHTML = `
    <section class="products">
      <figure class="box">
        <img src="${response.products[0].thumbnail}" alt="${response.products[0].title}">
          <figcaption>
            <strong>${response.products[0].title}</strong><br>
            Brand: ${response.products[0].brand}<br>
            Price: $${response.products[0].price}<br>
            Rating: ⭐ ${response.products[0].rating}<br>
            <small>${response.products[0].description}</small>
          </figcaption>
      </figure>

      <figure class="box">
        <img src="${response.products[1].thumbnail}" alt="${response.products[1].title}">
         <figcaption>
            <strong>${response.products[1].title}</strong><br>
            Brand: ${response.products[1].brand}<br>
            Price: $${response.products[1].price}<br>
            Rating: ⭐ ${response.products[1].rating}<br>
            <small>${response.products[1].description}</small>
          </figcaption>
       </figure>

      <figure class="box">
        <img src="${response.products[2].thumbnail}" alt="${response.products[2].title}">
         <figcaption>
            <strong>${response.products[2].title}</strong><br>
            Brand: ${response.products[2].brand}<br>
            Price: $${response.products[2].price}<br>
            Rating: ⭐ ${response.products[2].rating}<br>
            <small>${response.products[2].description}</small>
          </figcaption>
       </figure>

      <figure class="box">
        <img src="${response.products[3].thumbnail}" alt="${response.products[3].title}">
         <figcaption>
            <strong>${response.products[3].title}</strong><br>
            Brand: ${response.products[3].brand}<br>
            Price: $${response.products[3].price}<br>
            Rating: ⭐ ${response.products[3].rating}<br>
            <small>${response.products[3].description}</small>
          </figcaption>
       </figure>

      <figure class="box">
        <img src="${response.products[4].thumbnail}" alt="${response.products[4].title}">
         <figcaption>
            <strong>${response.products[4].title}</strong><br>
            Brand: ${response.products[4].brand}<br>
            Price: $${response.products[4].price}<br>
            Rating: ⭐ ${response.products[4].rating}<br>
            <small>${response.products[4].description}</small>
          </figcaption>
       </figure>

      <figure class="box">
        <img src="${response.products[5].thumbnail}" alt="${response.products[5].title}">
         <figcaption>
            <strong>${response.products[5].title}</strong><br>
            Brand: ${response.products[5].brand}<br>
            Price: $${response.products[5].price}<br>
            Rating: ⭐ ${response.products[5].rating}<br>
            <small>${response.products[5].description}</small>
          </figcaption>
      </figure>

      <figure class="box">
        <img src="${response.products[6].thumbnail}" alt="${response.products[6].title}">
         <figcaption>
            <strong>${response.products[6].title}</strong><br>
            Brand: ${response.products[6].brand}<br>
            Price: $${response.products[6].price}<br>
            Rating: ⭐ ${response.products[6].rating}<br>
            <small>${response.products[6].description}</small>
          </figcaption>
      </figure>

      <figure class="box">
        <img src="${response.products[7].thumbnail}" alt="${response.products[7].title}">
         <figcaption>
            <strong>${response.products[7].title}</strong><br>
            Brand: ${response.products[7].brand}<br>
            Price: $${response.products[7].price}<br>
            Rating: ⭐ ${response.products[7].rating}<br>
            <small>${response.products[7].description}</small>
          </figcaption>
       </figure>

      <figure class="box">
        <img src="${response.products[8].thumbnail}" alt="${response.products[8].title}">
         <figcaption>
            <strong>${response.products[8].title}</strong><br>
            Brand: ${response.products[8].brand}<br>
            Price: $${response.products[8].price}<br>
            Rating: ⭐ ${response.products[8].rating}<br>
            <small>${response.products[8].description}</small>
          </figcaption>
      </figure>

      <figure class="box">
        <img src="${response.products[9].thumbnail}" alt="${response.products[9].title}">
         <figcaption>
            <strong>${response.products[9].title}</strong><br>
            Brand: ${response.products[9].brand}<br>
            Price: $${response.products[9].price}<br>
            Rating: ⭐ ${response.products[9].rating}<br>
            <small>${response.products[9].description}</small>
          </figcaption>
      </figure>

      <figure class="box">
        <img src="${response.products[10].thumbnail}" alt="${response.products[10].title}">
         <figcaption>
            <strong>${response.products[10].title}</strong><br>
            Brand: ${response.products[10].brand}<br>
            Price: $${response.products[10].price}<br>
            Rating: ⭐ ${response.products[10].rating}<br>
            <small>${response.products[10].description}</small>
          </figcaption>
      </figure>

      <figure class="box">
        <img src="${response.products[11].thumbnail}" alt="${response.products[12].title}">
         <figcaption>
            <strong>${response.products[11].title}</strong><br>
            Brand: ${response.products[11].brand}<br>
            Price: $${response.products[11].price}<br>
            Rating: ⭐ ${response.products[11].rating}<br>
            <small>${response.products[11].description}</small>
          </figcaption>
      </figure>

      <figure class="box">
        <img src="${response.products[12].thumbnail}" alt="${response.products[12].title}">
         <figcaption>
            <strong>${response.products[12].title}</strong><br>
            Brand: ${response.products[12].brand}<br>
            Price: $${response.products[12].price}<br>
            Rating: ⭐ ${response.products[12].rating}<br>
            <small>${response.products[12].description}</small>
          </figcaption>
      </figure>

      <figure class="box">
        <img src="${response.products[13].thumbnail}" alt="${response.products[13].title}">
         <figcaption>
            <strong>${response.products[13].title}</strong><br>
            Brand: ${response.products[13].brand}<br>
            Price: $${response.products[13].price}<br>
            Rating: ⭐ ${response.products[13].rating}<br>
            <small>${response.products[13].description}</small>
          </figcaption>
      </figure>

      <figure class="box">
        <img src="${response.products[14].thumbnail}" alt="${response.products[14].title}">
         <figcaption>
            <strong>${response.products[14].title}</strong><br>
            Brand: ${response.products[14].brand}<br>
            Price: $${response.products[14].price}<br>
            Rating: ⭐ ${response.products[14].rating}<br>
            <small>${response.products[14].description}</small>
          </figcaption>
      </figure>

      <figure class="box">
  <img src="${response.products[15].thumbnail}" alt="${response.products[15].title}">
  <figcaption>
    <strong>${response.products[15].title}</strong><br>
    Brand: ${response.products[15].brand}<br>
    Price: $${response.products[15].price}<br>
    Rating: ⭐ ${response.products[15].rating}<br>
    <small>${response.products[15].description}</small>
  </figcaption>
</figure>

<figure class="box">
  <img src="${response.products[16].thumbnail}" alt="${response.products[16].title}">
  <figcaption>
    <strong>${response.products[16].title}</strong><br>
    Brand: ${response.products[16].brand}<br>
    Price: $${response.products[16].price}<br>
    Rating: ⭐ ${response.products[16].rating}<br>
    <small>${response.products[16].description}</small>
  </figcaption>
</figure>

<figure class="box">
  <img src="${response.products[17].thumbnail}" alt="${response.products[17].title}">
  <figcaption>
    <strong>${response.products[17].title}</strong><br>
    Brand: ${response.products[17].brand}<br>
    Price: $${response.products[17].price}<br>
    Rating: ⭐ ${response.products[17].rating}<br>
    <small>${response.products[17].description}</small>
  </figcaption>
</figure>

<figure class="box">
  <img src="${response.products[18].thumbnail}" alt="${response.products[18].title}">
  <figcaption>
    <strong>${response.products[18].title}</strong><br>
    Brand: ${response.products[18].brand}<br>
    Price: $${response.products[18].price}<br>
    Rating: ⭐ ${response.products[18].rating}<br>
    <small>${response.products[18].description}</small>
  </figcaption>
</figure>

<figure class="box">
  <img src="${response.products[19].thumbnail}" alt="${response.products[19].title}">
  <figcaption>
    <strong>${response.products[19].title}</strong><br>
    Brand: ${response.products[19].brand}<br>
    Price: $${response.products[19].price}<br>
    Rating: ⭐ ${response.products[19].rating}<br>
    <small>${response.products[19].description}</small>
  </figcaption>
</figure>

<figure class="box">
  <img src="${response.products[20].thumbnail}" alt="${response.products[20].title}">
  <figcaption>
    <strong>${response.products[20].title}</strong><br>
    Brand: ${response.products[20].brand}<br>
    Price: $${response.products[20].price}<br>
    Rating: ⭐ ${response.products[20].rating}<br>
    <small>${response.products[20].description}</small>
  </figcaption>
</figure>

<figure class="box">
  <img src="${response.products[21].thumbnail}" alt="${response.products[21].title}">
  <figcaption>
    <strong>${response.products[21].title}</strong><br>
    Brand: ${response.products[21].brand}<br>
    Price: $${response.products[21].price}<br>
    Rating: ⭐ ${response.products[21].rating}<br>
    <small>${response.products[21].description}</small>
  </figcaption>
</figure>

<figure class="box">
  <img src="${response.products[22].thumbnail}" alt="${response.products[22].title}">
  <figcaption>
    <strong>${response.products[22].title}</strong><br>
    Brand: ${response.products[22].brand}<br>
    Price: $${response.products[22].price}<br>
    Rating: ⭐ ${response.products[22].rating}<br>
    <small>${response.products[22].description}</small>
  </figcaption>
</figure>

<figure class="box">
  <img src="${response.products[23].thumbnail}" alt="${response.products[23].title}">
  <figcaption>
    <strong>${response.products[23].title}</strong><br>
    Brand: ${response.products[23].brand}<br>
    Price: $${response.products[23].price}<br>
    Rating: ⭐ ${response.products[23].rating}<br>
    <small>${response.products[23].description}</small>
  </figcaption>
</figure>

<figure class="box">
  <img src="${response.products[24].thumbnail}" alt="${response.products[24].title}">
  <figcaption>
    <strong>${response.products[24].title}</strong><br>
    Brand: ${response.products[24].brand}<br>
    Price: $${response.products[24].price}<br>
    Rating: ⭐ ${response.products[24].rating}<br>
    <small>${response.products[24].description}</small>
  </figcaption>
</figure>

<figure class="box">
  <img src="${response.products[25].thumbnail}" alt="${response.products[25].title}">
  <figcaption>
    <strong>${response.products[25].title}</strong><br>
    Brand: ${response.products[25].brand}<br>
    Price: $${response.products[25].price}<br>
    Rating: ⭐ ${response.products[25].rating}<br>
    <small>${response.products[25].description}</small>
  </figcaption>
</figure>

<figure class="box">
  <img src="${response.products[26].thumbnail}" alt="${response.products[26].title}">
  <figcaption>
    <strong>${response.products[26].title}</strong><br>
    Brand: ${response.products[26].brand}<br>
    Price: $${response.products[26].price}<br>
    Rating: ⭐ ${response.products[26].rating}<br>
    <small>${response.products[26].description}</small>
  </figcaption>
</figure>

<figure class="box">
  <img src="${response.products[27].thumbnail}" alt="${response.products[27].title}">
  <figcaption>
    <strong>${response.products[27].title}</strong><br>
    Brand: ${response.products[27].brand}<br>
    Price: $${response.products[27].price}<br>
    Rating: ⭐ ${response.products[27].rating}<br>
    <small>${response.products[27].description}</small>
  </figcaption>
</figure>

<figure class="box">
  <img src="${response.products[28].thumbnail}" alt="${response.products[28].title}">
  <figcaption>
    <strong>${response.products[28].title}</strong><br>
    Brand: ${response.products[28].brand}<br>
    Price: $${response.products[28].price}<br>
    Rating: ⭐ ${response.products[28].rating}<br>
    <small>${response.products[28].description}</small>
  </figcaption>
</figure>

<figure class="box">
  <img src="${response.products[29].thumbnail}" alt="${response.products[29].title}">
  <figcaption>
    <strong>${response.products[29].title}</strong><br>
    Brand: ${response.products[29].brand}<br>
    Price: $${response.products[29].price}<br>
    Rating: ⭐ ${response.products[29].rating}<br>
    <small>${response.products[29].description}</small>
  </figcaption>
</figure>
    </section>
    `
    function category(){
    let val= document.getElementById("Categories").value;
    let filtered= response.products.filter((item)=>item.category===val);
    let html="";
    filtered.forEach((item)=> {
            html+=`
           <section class="products">
          <figure class="box">
            <img src="${item.thumbnail}" alt="${item.title}">
            <figcaption>
              <strong>${item.title}</strong><br>
              Brand: ${item.brand}<br>
              Price: $${item.price}<br>
              Rating: ⭐ ${item.rating}<br>
              <small>${item.description}</small>
            </figcaption>
          </figure>
        </section>`});
    output.innerHTML=html;
    };
document.getElementById("Categories").addEventListener("change", category);

  } catch (err) {
    console.log(err);
  }
}