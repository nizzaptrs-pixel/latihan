var map = L.map('map').setView([-3.7956, 102.2592], 13);

var osm = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
	maxZoom: 19,
	attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
});
osm.addTo(map);

//IMAGERY LAYER
var imagery = L.tileLayer('http://{s}.google.com/vt/lyrs=s&x={x}&y={y}&z={z}',{
        maxZoom: 20,
        subdomains:['mt0','mt1','mt2','mt3']
});
imagery.addTo(map);

//TERRAIN LAYER
var terrain = L.tileLayer('http://{s}.google.com/vt/lyrs=p&x={x}&y={y}&z={z}',{
        maxZoom: 20,
        subdomains:['mt0','mt1','mt2','mt3']
});
terrain.addTo(map);

//ADD GEOJSON DATA
var jalan = L.geoJSON(jalandata).addTo(map);
var agrikebun = L.geoJSON(agrikebundata).addTo(map);
var kantorpln = L.geoJSON(kantorplndata).addTo(map);

//LAYER CONTROL
const baseMaps = {
	"OSM": osm,
	"satellite": imagery,
	"Topographic": terrain
};

var LayerControl = L.control.layers(baseMaps).addTo(map);