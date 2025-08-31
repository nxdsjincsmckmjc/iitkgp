ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:3857").setExtent([9716862.347908, 2548266.558891, 9721595.480835, 2550813.398651]);
var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_buildingshapefile_1 = new ol.format.GeoJSON();
var features_buildingshapefile_1 = format_buildingshapefile_1.readFeatures(json_buildingshapefile_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_buildingshapefile_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_buildingshapefile_1.addFeatures(features_buildingshapefile_1);
var lyr_buildingshapefile_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_buildingshapefile_1, 
                style: style_buildingshapefile_1,
                popuplayertitle: 'building shapefile',
                interactive: true,
                title: '<img src="styles/legend/buildingshapefile_1.png" /> building shapefile'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_buildingshapefile_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_buildingshapefile_1];
lyr_buildingshapefile_1.set('fieldAliases', {'id': 'id', 'b': 'b', });
lyr_buildingshapefile_1.set('fieldImages', {'id': '', 'b': '', });
lyr_buildingshapefile_1.set('fieldLabels', {'id': 'no label', 'b': 'inline label - visible with data', });
lyr_buildingshapefile_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});