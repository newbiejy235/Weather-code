async function weather() {
  const form = document.querySelector("#searchForm");
  const output = document.getElementById("output");
  const regionDisplay = document.getElementById("region");
  const welcomeMessage = document.getElementById("welcome-message");

 
  const weatherIcons = {
    clear: "/src/img/clear.jpg", 
    cloudy: "src/img/clouds.jpg", 
    storm: "src/img/thunder.jpg", 
    rain: "src/img/Rain photos_3.jpg", 
  };

  function getWeatherIcon(desc) {
    const descLower = desc.toLowerCase();

    if (descLower.includes("clear") || descLower.includes("sunny")) {
      return weatherIcons.clear;
    } else if (
      descLower.includes("thunderstorm") ||
      descLower.includes("storm") ||
      descLower.includes("lightning")
    ) {
      return weatherIcons.storm;
    } else if (
      descLower.includes("rain") ||
      descLower.includes("shower") ||
      descLower.includes("drizzle")
    ) {
      return weatherIcons.rain;
    } else if (
      descLower.includes("cloud") ||
      descLower.includes("overcast") ||
      descLower.includes("haze") ||
      descLower.includes("mist")
    ) {
      return weatherIcons.cloudy;
    } else {
      return weatherIcons.cloudy;
    }
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const kota = document.querySelector("#city").value.trim();

    if (!kota) {
      welcomeMessage.style.display = "block";
      output.innerHTML =
        "<p class='text-center text-red-600 font-semibold'>Tuliskan nama kota terlebih dahulu.</p>";
      return;
    }

    welcomeMessage.style.display = "none";
    output.innerHTML =
      "<p class='text-center text-gray-500'>Memuat data cuaca...</p>";
    regionDisplay.innerHTML = "";

    try {
      const res = await fetch(`https://wttr.in/${kota}?format=j1`);

      if (!res.ok) {
        throw new Error("Kota tidak ditemukan.");
      }

      const data = await res.json();
      const current = data.current_condition[0];
      const area = data.nearest_area[0];
      const weatherDesc = current.weatherDesc[0].value;


      const mainWeatherIcon = getWeatherIcon(weatherDesc);


      const hasil = `
        <div class="bg-white p-8 rounded-3xl shadow-lg border border-slate-500 flex flex-col md:flex-row items-center gap-8 transform hover:scale-[1.01] transition-transform duration-300">
          <div class="w-48 h-48 md:w-56 md:h-56 shrink-0 flex items-center justify-center p-4 bg-gray-50 rounded-3xl">
            <img src="${mainWeatherIcon}" alt="${weatherDesc}" class="max-w-full max-h-full object-contain">
          </div>
          <div class="text-center md:text-left">
            <h2 class="text-4xl font-extrabold text-blue-950 mb-1">${kota.toUpperCase()}</h2>
            <p class="text-xl text-gray-500 mb-6 font-medium">${weatherDesc}</p>
            <div class="text-7xl font-extrabold text-blue-900 tracking-tight flex items-start justify-center md:justify-start">
              <span>${current.temp_C}</span>
              <span class="text-5xl mt-1">°C</span>
            </div>
          </div>
        </div>

        <div class="bg-white p-8 rounded-3xl shadow-lg border border-slate-500 flex flex-col gap-6 justify-between transform hover:scale-[1.01] transition-transform duration-300">
          <div class="flex items-center gap-4">
             <div class="w-14 h-14 bg-red-100 text-red-600 rounded-2xl flex items-center justify-center p-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-full">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M11 20a1 1 0 0 1-1-1v-1a2.5 2.5 0 0 1 2.5-2.5h1A2.5 2.5 0 0 1 16 18v1a1 1 0 0 1-1 1H11Zm.5-16.5a1 1 0 0 1 1 1V6.5h-2V4.5a1 1 0 0 1 1-1ZM10.5 7v6.5a2.5 2.5 0 0 0 2.5 2.5h1a2.5 2.5 0 0 0 2.5-2.5V7h-6Z" />
              </svg>
            </div>
            <div>
              <p class="text-xs text-gray-400 font-semibold uppercase tracking-wider">Temperatur</p>
              <p class="text-2xl font-bold text-gray-900">${current.temp_C}°C</p>
            </div>
          </div>

          <div class="flex items-center gap-4">
             <div class="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center p-3">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-full">
                <path stroke-linecap="round" stroke-linejoin="round" d="M20.893 13.393l-1.135-1.135a1 1 0 0 0-1.414 0l-1.135 1.135a5 5 0 0 0 0 7.07l1.135 1.135a1 1 0 0 0 1.414 0l1.135-1.135a5 5 0 0 0 0-7.07Z" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M11 20H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h7" />
                <path stroke-linecap="round" stroke-linejoin="round" d="M11 11.5L8 9m0 0l-3 2.5m3-2.5V17" />
              </svg>
            </div>
            <div>
              <p class="text-xs text-gray-400 font-semibold uppercase tracking-wider">Kelembapan</p>
              <p class="text-2xl font-bold text-gray-900">${current.humidity}%</p>
            </div>
          </div>
        </div>
      `;

      const regionHTML = `
        <p class="truncate px-2">
          ${area.region[0].value} | ${area.country[0].value}    
        </p>
      `;

      output.innerHTML = hasil;
      regionDisplay.innerHTML = regionHTML;
      output.style.display = "grid";
    } catch (error) {
      console.error("Fetch error:", error);
      welcomeMessage.style.display = "none";
      output.innerHTML = `
        <div class="col-span-1 md:col-span-2 text-center bg-red-50 p-6 rounded-xl border border-red-200">
          <p class="text-red-600 font-semibold">Error: Maaf, kota "${kota}" tidak ditemukan. Coba lagi!</p>
        </div>
      `;
    }
  });
}

weather();
