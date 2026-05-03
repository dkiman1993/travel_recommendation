async function fetchData() {
    const response = await fetch('travel_recommendation_api.json');
    return await response.json();
  }
  
  async function search() {
    const data = await fetchData();
    const keyword = document.getElementById('searchInput').value.toLowerCase().trim();
    const resultsContainer = document.getElementById('results');
  
        resultsContainer.innerHTML = `
    <h2 class="results-title">Search Results</h2>
    <div class="results-wrapper"></div>
    `;

    const wrapper = document.querySelector('.results-wrapper');
  
    let results = [];
  
    if (keyword === 'beach' || keyword === 'beaches') {
      results = data.beaches;
    } 
    else if (keyword === 'temple' || keyword === 'temples') {
      results = data.temples;
    } 
    else if (keyword === 'country' || keyword === 'countries') {
      data.countries.forEach(country => {
        results = results.concat(country.cities);
      });
    } 
    else {
      data.countries.forEach(country => {
        if (country.name.toLowerCase().includes(keyword)) {
          results = results.concat(country.cities);
        }
  
        country.cities.forEach(city => {
          if (city.name.toLowerCase().includes(keyword)) {
            results.push(city);
          }
        });
      });
    }
  
    // Ensure at least 2 results (requirement)
    results = results.slice(0, 6);
  
    results.forEach(place => {
      const card = document.createElement('div');
      card.classList.add('card');
  
      const countryTime = getCountryTime(place.name);

        card.innerHTML = `
        <img src="${place.imageUrl}" alt="${place.name}">
        <h3>${place.name}</h3>
        <p>${place.description}</p>
        <p><strong>Current time:</strong> ${countryTime}</p>
        `;
  
        wrapper.appendChild(card);
    });
  }

  function resetResults() {
    const resultsContainer = document.getElementById('results');
    const searchInput = document.getElementById('searchInput');
  
    resultsContainer.innerHTML = '';
    searchInput.value = '';
  }

  function getCountryTime(placeName) {
    let timeZone = '';
  
    if (placeName.includes('Australia')) {
      timeZone = 'Australia/Sydney';
    } else if (placeName.includes('Japan')) {
      timeZone = 'Asia/Tokyo';
    } else if (placeName.includes('France')) {
      timeZone = 'Europe/Paris';
    } else if (placeName.includes('Brazil')) {
      timeZone = 'America/Sao_Paulo';
    } else if (placeName.includes('Cambodia')) {
      timeZone = 'Asia/Phnom_Penh';
    } else if (placeName.includes('India')) {
      timeZone = 'Asia/Kolkata';
    } else {
      return '';
    }
  
    return new Date().toLocaleTimeString('en-US', {
      timeZone: timeZone,
      hour12: true,
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric'
    });
  }
  
  document.getElementById('searchBtn').addEventListener('click', search);
  document.getElementById('resetBtn').addEventListener('click', resetResults);