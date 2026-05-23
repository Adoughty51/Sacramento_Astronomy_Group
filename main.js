
    fetch("https://api.nasa.gov/planetary/apod?api_key=QvUyLh7i91ojq0VyPQ71J9hV6a2YiUJYZ9PwZW5d")
    .then(res => res.json()) // parse response as JSON
    .then(data => {
      console.log(data.copyright);
      document.querySelector('.apodName').innerText = data.title
      document.querySelector('.apodDate').innerText = new Date(data.date).toLocaleDateString()
      document.querySelector('.apodExp').innerText = data.explanation
      document.querySelector('.apodImg').src = data.hdurl
      
      
    })
    .catch(err => {
        console.log(`error ${err}`);
    });


     fetch("https://images-api.nasa.gov/search?q=galaxy&media_type=image")
    .then(res => res.json()) // parse response as JSON
    .then(data => {
      console.log(data);
      const item = data.collection.items[0];
      document.querySelector('.epic').innerText = item.data[0].title
      document.querySelector('.epicDate').innerText = new Date(item.data[0].date_created).toLocaleDateString()
      document.querySelector('.epicExp').innerText = item.data[0].description
      document.querySelector('.epicImg').src = item.links[0].href
      
      
    })
    .catch(err => {
        console.log(`error ${err}`);
    });

      fetch("https://images-api.nasa.gov/search?q=apollo&media_type=image")
    .then(res => res.json()) // parse response as JSON
    .then(data => {
      console.log(data);
      const item = data.collection.items[1];
      document.querySelector('.apolloTitle').innerText = item.data[0].title
      document.querySelector('.apolloDate').innerText = new Date(item.data[0].date_created).toLocaleDateString()
      document.querySelector('.apolloExp').innerText = item.data[0].description
      document.querySelector('.apolloImg').src = item.links[0].href
      
      
    })
    .catch(err => {
        console.log(`error ${err}`);
    });

     fetch("https://images-api.nasa.gov/search?q=hubble&media_type=image")
    .then(res => res.json()) // parse response as JSON
    .then(data => {
      console.log(data);
      const item = data.collection.items[10];
      document.querySelector('.hubbleTitle').innerText = item.data[0].title
      document.querySelector('.hubbleDate').innerText = new Date(item.data[0].date_created).toLocaleDateString()
      document.querySelector('.hubbleExp').innerText = item.data[0].description
      document.querySelector('.hubbleImg').src = item.links[0].href
      
      
    })
    .catch(err => {
        console.log(`error ${err}`)
    });

    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.navMenu');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('open');
    })
 