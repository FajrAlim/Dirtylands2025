var wms_layers = [];


        var lyr_OpenTopoMap_0 = new ol.layer.Tile({
            'title': 'OpenTopoMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.opentopomap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_EsriSatellite_1 = new ol.layer.Tile({
            'title': 'Esri Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'
            })
        });
var format_Backgroundgelap_2 = new ol.format.GeoJSON();
var features_Backgroundgelap_2 = format_Backgroundgelap_2.readFeatures(json_Backgroundgelap_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Backgroundgelap_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Backgroundgelap_2.addFeatures(features_Backgroundgelap_2);
var lyr_Backgroundgelap_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Backgroundgelap_2, 
                style: style_Backgroundgelap_2,
                popuplayertitle: 'Background gelap',
                interactive: true,
                title: '<img src="styles/legend/Backgroundgelap_2.png" /> Background gelap'
            });
var format_Rute_3 = new ol.format.GeoJSON();
var features_Rute_3 = format_Rute_3.readFeatures(json_Rute_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rute_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rute_3.addFeatures(features_Rute_3);
var lyr_Rute_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rute_3, 
                style: style_Rute_3,
                popuplayertitle: 'Rute',
                interactive: false,
                title: '<img src="styles/legend/Rute_3.png" /> Rute'
            });
var format_GPX_4 = new ol.format.GeoJSON();
var features_GPX_4 = format_GPX_4.readFeatures(json_GPX_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_GPX_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_GPX_4.addFeatures(features_GPX_4);
var lyr_GPX_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_GPX_4, 
                style: style_GPX_4,
                popuplayertitle: 'GPX',
                interactive: true,
                title: '<img src="styles/legend/GPX_4.png" /> GPX'
            });
var format_JarakInterval_5 = new ol.format.GeoJSON();
var features_JarakInterval_5 = format_JarakInterval_5.readFeatures(json_JarakInterval_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JarakInterval_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JarakInterval_5.addFeatures(features_JarakInterval_5);
var lyr_JarakInterval_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JarakInterval_5, 
                style: style_JarakInterval_5,
                popuplayertitle: 'Jarak Interval',
                interactive: false,
                title: '<img src="styles/legend/JarakInterval_5.png" /> Jarak Interval'
            });

lyr_OpenTopoMap_0.setVisible(true);lyr_EsriSatellite_1.setVisible(false);lyr_Backgroundgelap_2.setVisible(true);lyr_Rute_3.setVisible(true);lyr_GPX_4.setVisible(true);lyr_JarakInterval_5.setVisible(true);
var layersList = [lyr_OpenTopoMap_0,lyr_EsriSatellite_1,lyr_Backgroundgelap_2,lyr_Rute_3,lyr_GPX_4,lyr_JarakInterval_5];
lyr_Backgroundgelap_2.set('fieldAliases', {});
lyr_Rute_3.set('fieldAliases', {'fid': 'fid', 'name': 'name', 'cmt': 'cmt', 'desc': 'desc', 'src': 'src', 'link1_href': 'link1_href', 'link1_text': 'link1_text', 'link1_type': 'link1_type', 'link2_href': 'link2_href', 'link2_text': 'link2_text', 'link2_type': 'link2_type', 'number': 'number', 'type': 'type', });
lyr_GPX_4.set('fieldAliases', {'fid': 'fid', 'id': 'id', 'name': 'name', 'file_name': 'file_name', });
lyr_JarakInterval_5.set('fieldAliases', {'fid': 'fid', 'distance': 'distance', 'angle': 'angle', });
lyr_Backgroundgelap_2.set('fieldImages', {});
lyr_Rute_3.set('fieldImages', {'fid': '', 'name': 'TextEdit', 'cmt': '', 'desc': '', 'src': '', 'link1_href': '', 'link1_text': '', 'link1_type': '', 'link2_href': '', 'link2_text': '', 'link2_type': '', 'number': '', 'type': '', });
lyr_GPX_4.set('fieldImages', {'fid': '', 'id': '', 'name': 'TextEdit', 'file_name': '', });
lyr_JarakInterval_5.set('fieldImages', {'fid': '', 'distance': '', 'angle': '', });
lyr_Backgroundgelap_2.set('fieldLabels', {});
lyr_Rute_3.set('fieldLabels', {'fid': 'hidden field', 'name': 'hidden field', 'cmt': 'no label', 'desc': 'no label', 'src': 'no label', 'link1_href': 'no label', 'link1_text': 'no label', 'link1_type': 'no label', 'link2_href': 'no label', 'link2_text': 'no label', 'link2_type': 'no label', 'number': 'no label', 'type': 'no label', });
lyr_GPX_4.set('fieldLabels', {'fid': 'hidden field', 'id': 'hidden field', 'name': 'no label', 'file_name': 'no label', });
lyr_JarakInterval_5.set('fieldLabels', {'fid': 'hidden field', 'distance': 'no label', 'angle': 'no label', });
lyr_JarakInterval_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});