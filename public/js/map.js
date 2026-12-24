let MapToken = mapToken;

const map = new mapboxgl.Map({
    accessToken: MapToken,
    container: 'map',
    center: listing.geometry.coordinates, //[longitutde, latitude]
    zoom: 9,
});


const marker = new mapboxgl.Marker({ color: "red" })
.setLngLat(listing.geometry.coordinates)
.setPopup(new mapboxgl.Popup({offset: 25})
    .setHTML(
        `<h4>${listing.title}</h4><p>Exact Location provided after booking</p>`
    ))
.addTo(map);
