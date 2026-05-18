//document.querySelector('button').addEventListener('click', getDrink)

//function getDrink(){
//    let drink = document.querySelector('input').value
    fetch("https://api.nasa.gov/planetary/apod?api_key=QvUyLh7i91ojq0VyPQ71J9hV6a2YiUJYZ9PwZW5d")
    .then(res => res.json()) // parse response as JSON
    .then(data => {
      console.log(data);
      document.querySelector('h1').innerText = data
      document.querySelector('h2').innerText = data
      document.querySelector('h3').innerText = data
      document.querySelector('img').src = data
      
      
    })
    .catch(err => {
        console.log(`error ${err}`)
    });

//}