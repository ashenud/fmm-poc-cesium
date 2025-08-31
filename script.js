Cesium.Ion.defaultAccessToken =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJqdGkiOiJmOGEzNGZmMC0yNjY4LTQ3OGMtYWVhMS1jM2U2ZWNiMGJhMmMiLCJpZCI6MzM2OTc1LCJpYXQiOjE3NTY2NTk0NTF9.Qr777woVVIaTZlZnHEFbsNNAvDVAEmLuRcAGuag8mqk';


// Create the viewer
const viewer = new Cesium.Viewer('cesiumContainer', {
    terrainProvider: new Cesium.EllipsoidTerrainProvider(), // simple globe
    baseLayerPicker: false,
    geocoder: false,
    timeline: false,
    animation: false,
    infoBox: false,
    shouldAnimate: true,
});

// Set initial view over Mexico
viewer.camera.setView({
    destination: Cesium.Cartesian3.fromDegrees(-102.5528, 23.6345, 20000000),
});

// Load cities JSON
fetch("data/logins.json")
.then(res => res.json())
.then(cities => {
    let total = cities.reduce((sum,c) => sum + c.userCount, 0);
    $("#totalUsers").text(total.toLocaleString());

    const sorted = [...cities].sort((a,b) => b.userCount - a.userCount);
    $("#topList").empty();
    sorted.slice(0,5).forEach(c => {
        $("#topList").append(`
            <div class="d-flex justify-content-between small">
                <span>${c.title}</span>
                <span class="fw-bold">${c.userCount}</span>
            </div>
        `);
    });

    // Add markers
    cities.forEach(city => {
        viewer.entities.add({
            name: city.title,
            position: Cesium.Cartesian3.fromDegrees(city.longitude, city.latitude),
            billboard: {
                image: "https://cdn-icons-png.flaticon.com/512/25/25694.png",
                width: 32,
                height: 32
            },
            description: `<strong>${city.title}</strong><br>Users: ${city.userCount}`
        });
    });

    // Show first popup automatically
    if(cities.length > 0){
        viewer.selectedEntity = viewer.entities.values[0];
    }
})
.catch(err => console.error("Error loading cities JSON:", err));