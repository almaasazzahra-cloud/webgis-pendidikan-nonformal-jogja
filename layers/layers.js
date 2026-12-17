var wms_layers = [];


        var lyr_RupabumiIndonesia_0 = new ol.layer.Tile({
            'title': 'Rupabumi Indonesia (BIG)',
            'type':'base',
            'opacity': 0.78,
            
            
            source: new ol.source.XYZ({
                attributions: '© <a href="https://geoservices.big.go.id/rbi/rest/services/BASEMAP/Rupabumi_Indonesia/MapServer">Badan Informasi Geospasial</a>',
                url: 'https://geoservices.big.go.id/rbi/rest/services/BASEMAP/Rupabumi_Indonesia/MapServer/tile/{z}/{y}/{x}',
                maxZoom: 17,
                wrapX: false
            })
        });
var format_BatasKemantren_1 = new ol.format.GeoJSON();
var features_BatasKemantren_1 = format_BatasKemantren_1.readFeatures(json_BatasKemantren_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_BatasKemantren_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_BatasKemantren_1.addFeatures(features_BatasKemantren_1);
var lyr_BatasKemantren_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_BatasKemantren_1, 
                style: style_BatasKemantren_1,
                popuplayertitle: 'Batas Kemantren',
                interactive: true,
                title: '<img src="styles/legend/BatasKemantren_1.png" /> Batas Kemantren'
            });
var format_JaringanJalan_2 = new ol.format.GeoJSON();
var features_JaringanJalan_2 = format_JaringanJalan_2.readFeatures(json_JaringanJalan_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_JaringanJalan_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_JaringanJalan_2.addFeatures(features_JaringanJalan_2);
var lyr_JaringanJalan_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_JaringanJalan_2, 
                style: style_JaringanJalan_2,
                popuplayertitle: 'Jaringan Jalan',
                interactive: true,
    title: 'Jaringan Jalan<br />\
    <img src="styles/legend/JaringanJalan_2_0.png" /> Jalan Arteri<br />\
    <img src="styles/legend/JaringanJalan_2_1.png" /> Jalan Kolektor<br />\
    <img src="styles/legend/JaringanJalan_2_2.png" /> Jalan Lokal<br />\
    <img src="styles/legend/JaringanJalan_2_3.png" /> Jalan Lain<br />\
    <img src="styles/legend/JaringanJalan_2_4.png" /> Jalan Setapak<br />' });
var format_PendidikanNonformal_3 = new ol.format.GeoJSON();
var features_PendidikanNonformal_3 = format_PendidikanNonformal_3.readFeatures(json_PendidikanNonformal_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_PendidikanNonformal_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_PendidikanNonformal_3.addFeatures(features_PendidikanNonformal_3);
var lyr_PendidikanNonformal_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_PendidikanNonformal_3, 
                style: style_PendidikanNonformal_3,
                popuplayertitle: 'Pendidikan Nonformal',
                interactive: true,
    title: 'Pendidikan Nonformal<br />\
    <img src="styles/legend/PendidikanNonformal_3_0.png" /> Kursus<br />\
    <img src="styles/legend/PendidikanNonformal_3_1.png" /> PKBM<br />\
    <img src="styles/legend/PendidikanNonformal_3_2.png" /> SKB<br />\
    <img src="styles/legend/PendidikanNonformal_3_3.png" /> Pondok Pesantren<br />' });

lyr_RupabumiIndonesia_0.setVisible(true);lyr_BatasKemantren_1.setVisible(true);lyr_JaringanJalan_2.setVisible(true);lyr_PendidikanNonformal_3.setVisible(true);
var layersList = [lyr_RupabumiIndonesia_0,lyr_BatasKemantren_1,lyr_JaringanJalan_2,lyr_PendidikanNonformal_3];
lyr_BatasKemantren_1.set('fieldAliases', {'kemantren': 'Kemantren', 'kota': 'Kota', });
lyr_JaringanJalan_2.set('fieldAliases', {'nama_jalan': 'Nama jalan', 'fungsi_jalan': 'Fungsi jalan', });
lyr_PendidikanNonformal_3.set('fieldAliases', {'nama_lembaga': 'Nama lembaga', 'jenis': 'Jenis pendidikan', 'status': 'Status', 'alamat': 'Alamat', 'kelurahan': 'Kelurahan', 'kemantren': 'Kemantren', });
lyr_BatasKemantren_1.set('fieldImages', {'kemantren': '', 'kota': '', });
lyr_JaringanJalan_2.set('fieldImages', {'nama_jalan': '', 'fungsi_jalan': '', });
lyr_PendidikanNonformal_3.set('fieldImages', {'nama_lembaga': '', 'jenis': '', 'status': '', 'alamat': '', 'kelurahan': '', 'kemantren': '', });
lyr_BatasKemantren_1.set('fieldLabels', {'kemantren': 'inline label - visible with data', 'kota': 'inline label - visible with data', });
lyr_JaringanJalan_2.set('fieldLabels', {'nama_jalan': 'inline label - visible with data', 'fungsi_jalan': 'inline label - visible with data', });
lyr_PendidikanNonformal_3.set('fieldLabels', {'nama_lembaga': 'inline label - visible with data', 'jenis': 'inline label - visible with data', 'status': 'inline label - visible with data', 'alamat': 'inline label - visible with data', 'kelurahan': 'inline label - visible with data', 'kemantren': 'inline label - visible with data', });
lyr_PendidikanNonformal_3.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});