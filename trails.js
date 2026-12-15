// Trail Picker: mountain bike and hiking tours that the hub ranks by season and the live forecast.
// Shown at the top of the Mountain Biking and Hiking pages of San Diego (sd-mtb, sd-hike) and Tempe (tp-mtb, tp-hike).
// type: "mtb", "hike" or "both". zone: coast, inland, mountain or desert (decides heat, snow and wind rules).
// best / ok: months (1–12) when the trail is great / still fine; other months it drops far down the list.
// mud: true if the trail turns to clay and usually closes for a day or more after rain.
// shade: 0 none, 1 some, 2 lots. mi / ft: typical loop length and climb. level: Easy, Moderate, Hard.
const TRAIL_AREAS = {
  sd: {
    name: "San Diego",
    pages: { "sd-mtb": "mtb", "sd-hike": "hike" },
    note: "San Diego County closes many dirt trails after rain until they dry, usually 1 to 3 days. Check the park page before you drive.",
    trails: [
      { id: "daley", name: "Daley Ranch", area: "Escondido", lat: 33.168, lon: -117.061, type: "both", zone: "inland", level: "Moderate", mi: 8, ft: 900, shade: 1, mud: true,
        best: [10, 11, 12, 1, 2, 3, 4, 5], ok: [6, 9], tip: "Rolling ranch roads and singletrack around Boulder Loop. Close to home, great after cool nights." },
      { id: "elfin", name: "Elfin Forest / Harmony Grove", area: "Escondido", lat: 33.087, lon: -117.146, type: "both", zone: "inland", level: "Hard", mi: 7, ft: 1300, shade: 1, mud: true,
        best: [11, 12, 1, 2, 3, 4], ok: [5, 10], tip: "Steep climb to the reservoir overlook, rocky descents." },
      { id: "hodges", name: "Lake Hodges / Del Dios", area: "Escondido", lat: 33.065, lon: -117.122, type: "both", zone: "inland", level: "Easy", mi: 10, ft: 500, shade: 0, mud: true,
        best: [11, 12, 1, 2, 3, 4], ok: [5, 10], tip: "Flowy lakeside singletrack, good for an easy spin or a long walk." },
      { id: "doublepeak", name: "Double Peak", area: "San Marcos", lat: 33.110, lon: -117.170, type: "both", zone: "inland", level: "Moderate", mi: 6, ft: 1000, shade: 0, mud: false,
        best: [11, 12, 1, 2, 3, 4], ok: [5, 10], tip: "Climb to a 360° view from the coast to Palomar. Paved road up if the dirt is wet." },
      { id: "blackmtn", name: "Black Mountain", area: "Rancho Peñasquitos", lat: 32.983, lon: -117.117, type: "both", zone: "inland", level: "Hard", mi: 6, ft: 1100, shade: 0, mud: true,
        best: [11, 12, 1, 2, 3, 4], ok: [5, 10], tip: "Big climb, rocky Miner's Ridge descent, wide view at the top." },
      { id: "penasquitos", name: "Los Peñasquitos Canyon", area: "Mira Mesa", lat: 32.937, lon: -117.167, type: "both", zone: "inland", level: "Easy", mi: 7, ft: 250, shade: 2, mud: true,
        best: [10, 11, 12, 1, 2, 3, 4, 5], ok: [6, 9], tip: "Shady oaks, a little waterfall and creek crossings. Easy any time it's dry." },
      { id: "missiontrails", name: "Mission Trails / Cowles Mountain", area: "San Carlos", lat: 32.813, lon: -117.031, type: "both", zone: "inland", level: "Moderate", mi: 3, ft: 950, shade: 0, mud: true,
        best: [11, 12, 1, 2, 3, 4], ok: [5, 10], tip: "Hike Cowles to the city's highest point, or ride the park loops below it." },
      { id: "sycamore", name: "Sycamore Canyon / Goodan Ranch", area: "Poway", lat: 32.943, lon: -116.977, type: "both", zone: "inland", level: "Moderate", mi: 9, ft: 1200, shade: 0, mud: true,
        best: [11, 12, 1, 2, 3], ok: [4, 10], tip: "Wide fire roads with long climbs. Hot and exposed, go early." },
      { id: "iron", name: "Iron Mountain", area: "Poway", lat: 32.975, lon: -116.972, type: "hike", zone: "inland", level: "Moderate", mi: 5.8, ft: 1100, shade: 0, mud: false,
        best: [11, 12, 1, 2, 3, 4], ok: [5, 10], tip: "Classic Poway summit hike. Rangers close it on extreme heat days." },
      { id: "woodson", name: "Mt. Woodson (Potato Chip Rock)", area: "Poway / Ramona", lat: 33.010, lon: -116.970, type: "hike", zone: "inland", level: "Hard", mi: 7.5, ft: 2100, shade: 0, mud: false,
        best: [11, 12, 1, 2, 3], ok: [4, 10], tip: "Steep climb from Lake Poway to the famous rock. Bring lots of water." },
      { id: "torrey", name: "Torrey Pines Reserve", area: "La Jolla", lat: 32.925, lon: -117.253, type: "hike", zone: "coast", level: "Easy", mi: 2.5, ft: 350, shade: 0, mud: false,
        best: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], ok: [], tip: "Sandstone bluffs and ocean views. No bikes or dogs. Cool even in summer." },
      { id: "annies", name: "Annie's Canyon", area: "Solana Beach", lat: 33.004, lon: -117.257, type: "hike", zone: "coast", level: "Easy", mi: 1.5, ft: 200, shade: 0, mud: false,
        best: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], ok: [], tip: "Short slot canyon with a ladder, then the lagoon. Fun quick one." },
      { id: "noble", name: "Noble Canyon", area: "Pine Valley", lat: 32.864, lon: -116.531, type: "both", zone: "mountain", level: "Hard", mi: 10, ft: 2000, shade: 1, mud: false,
        best: [4, 5, 6, 10, 11], ok: [3, 9, 12], tip: "San Diego's epic: technical singletrack from the pines down to the oaks. Adventure Pass needed." },
      { id: "laguna", name: "Big Laguna Trail", area: "Mount Laguna", lat: 32.875, lon: -116.440, type: "both", zone: "mountain", level: "Moderate", mi: 12, ft: 900, shade: 2, mud: false,
        best: [5, 6, 7, 8, 9, 10], ok: [4, 11], tip: "Pine forest and meadows at 5,500 ft. The summer escape when the coast is hot. Snow in winter." },
      { id: "cuyamaca", name: "Cuyamaca / Stonewall Peak", area: "Julian", lat: 32.966, lon: -116.565, type: "both", zone: "mountain", level: "Moderate", mi: 4, ft: 900, shade: 2, mud: false,
        best: [4, 5, 6, 9, 10, 11], ok: [3, 7, 8, 12], tip: "Hike Stonewall for the view, or ride the fire roads around Lake Cuyamaca." },
      { id: "volcan", name: "Volcan Mountain", area: "Julian", lat: 33.093, lon: -116.603, type: "hike", zone: "mountain", level: "Moderate", mi: 5, ft: 1300, shade: 1, mud: false,
        best: [4, 5, 6, 9, 10, 11], ok: [3, 7, 8], tip: "Oaks and a big view over the desert. Pie in Julian afterwards." },
      { id: "borrego", name: "Borrego Palm Canyon", area: "Anza-Borrego", lat: 33.270, lon: -116.418, type: "hike", zone: "desert", level: "Easy", mi: 3, ft: 600, shade: 1, mud: false,
        best: [11, 12, 1, 2, 3], ok: [4, 10], tip: "Palm oasis and bighorn sheep. Wildflowers in late winter. Dangerous in summer heat." }
    ]
  },
  tempe: {
    name: "Tempe",
    pages: { "tp-mtb": "mtb", "tp-hike": "hike" },
    note: "In the Valley, start at sunrise from May to September and carry a liter of water per hour. Some parks close trails on extreme heat days.",
    trails: [
      { id: "papago", name: "Papago Park", area: "Tempe", lat: 33.459, lon: -111.948, type: "both", zone: "desert", level: "Easy", mi: 4, ft: 200, shade: 0, mud: false,
        best: [10, 11, 12, 1, 2, 3, 4], ok: [5, 9], tip: "Red buttes and Hole-in-the-Rock right next door. Easy loops for a quick ride." },
      { id: "abutte", name: "Hayden Butte (A Mountain)", area: "Tempe", lat: 33.425, lon: -111.935, type: "hike", zone: "desert", level: "Easy", mi: 1, ft: 250, shade: 0, mud: false,
        best: [10, 11, 12, 1, 2, 3, 4], ok: [5, 9], tip: "Short climb above ASU with a view over Tempe Town Lake. Great at sunset." },
      { id: "desertclassic", name: "Desert Classic, South Mountain", area: "Ahwatukee", lat: 33.314, lon: -111.990, type: "both", zone: "desert", level: "Moderate", mi: 9, ft: 600, shade: 0, mud: false,
        best: [10, 11, 12, 1, 2, 3], ok: [4, 9], tip: "Fun rolling singletrack along the south side of South Mountain." },
      { id: "national", name: "National Trail, South Mountain", area: "Phoenix", lat: 33.342, lon: -112.060, type: "both", zone: "desert", level: "Hard", mi: 14, ft: 1500, shade: 0, mud: false,
        best: [11, 12, 1, 2, 3], ok: [4, 10], tip: "The Valley's technical classic across the whole ridge. Long and rocky." },
      { id: "hawes", name: "Hawes Trails", area: "Mesa", lat: 33.465, lon: -111.665, type: "both", zone: "desert", level: "Moderate", mi: 8, ft: 700, shade: 0, mud: false,
        best: [10, 11, 12, 1, 2, 3, 4], ok: [5, 9], tip: "Flowy favorite above the Salt River. Wild horses sometimes nearby." },
      { id: "passmtn", name: "Pass Mountain Loop, Usery", area: "Mesa", lat: 33.463, lon: -111.625, type: "both", zone: "desert", level: "Moderate", mi: 7.5, ft: 900, shade: 0, mud: false,
        best: [11, 12, 1, 2, 3], ok: [4, 10], tip: "Loop around the mountain with Superstition views." },
      { id: "windcave", name: "Wind Cave, Usery", area: "Mesa", lat: 33.475, lon: -111.607, type: "hike", zone: "desert", level: "Moderate", mi: 3, ft: 800, shade: 0, mud: false,
        best: [11, 12, 1, 2, 3, 4], ok: [5, 10], tip: "Climb to a shady rock alcove with a big view over the East Valley." },
      { id: "mcdowell", name: "McDowell Competitive Track", area: "Fountain Hills", lat: 33.680, lon: -111.730, type: "mtb", zone: "desert", level: "Moderate", mi: 8, ft: 500, shade: 0, mud: false,
        best: [10, 11, 12, 1, 2, 3, 4], ok: [5, 9], tip: "Fast race loops, built for speed. Great in winter." },
      { id: "browns", name: "Brown's Ranch", area: "North Scottsdale", lat: 33.750, lon: -111.850, type: "both", zone: "desert", level: "Easy", mi: 8, ft: 400, shade: 0, mud: false,
        best: [10, 11, 12, 1, 2, 3, 4], ok: [5, 9], tip: "Huge network of smooth trails among boulders and saguaros." },
      { id: "camelback", name: "Camelback (Echo Canyon)", area: "Phoenix", lat: 33.521, lon: -111.973, type: "hike", zone: "desert", level: "Hard", mi: 2.5, ft: 1300, shade: 0, mud: false,
        best: [11, 12, 1, 2, 3], ok: [4, 10], tip: "Steep scramble with handrails. Closes on extreme heat days." },
      { id: "piestewa", name: "Piestewa Peak", area: "Phoenix", lat: 33.540, lon: -112.020, type: "hike", zone: "desert", level: "Hard", mi: 2.4, ft: 1100, shade: 0, mud: false,
        best: [11, 12, 1, 2, 3], ok: [4, 10], tip: "Stair-step summit climb with a 360° Valley view." },
      { id: "siphon", name: "Siphon Draw, Lost Dutchman", area: "Apache Junction", lat: 33.461, lon: -111.480, type: "hike", zone: "desert", level: "Hard", mi: 6, ft: 2900, shade: 0, mud: false,
        best: [11, 12, 1, 2, 3], ok: [4, 10], tip: "Up into the Superstitions to the Flatiron. A full day, only in cool weather." },
      { id: "flagstaff", name: "Flagstaff: Schultz Creek", area: "Flagstaff (2.5 h)", lat: 35.240, lon: -111.660, type: "both", zone: "mountain", level: "Moderate", mi: 9, ft: 1000, shade: 2, mud: false,
        best: [6, 7, 8, 9], ok: [5, 10], tip: "Pines at 7,000 ft. The summer escape when Tempe is over 100°." }
    ]
  }
};
