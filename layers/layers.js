var wms_layers = [];


        var lyr_ESRIGraylight_0 = new ol.layer.Tile({
            'title': 'ESRI Gray (light)',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://services.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}'
            })
        });

        var lyr_OpenStreetMap_1 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var lyr_C_2 = new ol.layer.Image({
        opacity: 1,
        
    title: 'Cумма температур почвы<br />\
    <img src="styles/legend/C_2_0.png" /> менее 1600<br />\
    <img src="styles/legend/C_2_1.png" /> 1600 - 1800<br />\
    <img src="styles/legend/C_2_2.png" /> 1800 - 2000<br />\
    <img src="styles/legend/C_2_3.png" /> 2000 - 2200<br />\
    <img src="styles/legend/C_2_4.png" /> 2200 - 2400<br />\
    <img src="styles/legend/C_2_5.png" /> более 2400<br />' ,
        
        
        source: new ol.source.ImageStatic({
            url: "./layers/C_2.png",
            attributions: ' ',
            projection: 'EPSG:3857',
            alwaysInRange: true,
            imageExtent: [5746288.299159, 7563682.738619, 6644734.517880, 8783582.262429]
        })
    });
var format_T_3 = new ol.format.GeoJSON();
var features_T_3 = format_T_3.readFeatures(json_T_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_T_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_T_3.addFeatures(features_T_3);
var lyr_T_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_T_3, 
                style: style_T_3,
                popuplayertitle: 'Tяжёлые металлы в почве',
                interactive: true,
    title: 'Tяжёлые металлы в почве<br />\
    <img src="styles/legend/T_3_0.png" /> Районы по которым обследование почв не проводилось<br />\
    <img src="styles/legend/T_3_1.png" /> Районы по которым проведено обследование почв<br />' });
var format_P_4 = new ol.format.GeoJSON();
var features_P_4 = format_P_4.readFeatures(json_P_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_P_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_P_4.addFeatures(features_P_4);
var lyr_P_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_P_4, 
                style: style_P_4,
                popuplayertitle: 'Pаспаханность почв',
                interactive: true,
    title: 'Pаспаханность почв<br />\
    <img src="styles/legend/P_4_0.png" /> 0 - 5 (очень слабо распаханные)<br />\
    <img src="styles/legend/P_4_1.png" /> 5 - 10 (слабо распаханные)<br />\
    <img src="styles/legend/P_4_2.png" /> 10 - 15 (средне распаханные)<br />\
    <img src="styles/legend/P_4_3.png" /> 15 - 20 (сильно распаханные<br />\
    <img src="styles/legend/P_4_4.png" /> 20 - 24 (очень сильно распаханные)<br />' });

lyr_ESRIGraylight_0.setVisible(true);lyr_OpenStreetMap_1.setVisible(true);lyr_C_2.setVisible(false);lyr_T_3.setVisible(false);lyr_P_4.setVisible(true);
var layersList = [lyr_ESRIGraylight_0,lyr_OpenStreetMap_1,lyr_C_2,lyr_T_3,lyr_P_4];
lyr_T_3.set('fieldAliases', {'name': 'Название', 'Co': 'Кобальт, мг/кг', 'Cu': 'Медь, мг/кг', 'Zn': 'Цинк, мг/кг', });
lyr_P_4.set('fieldAliases', {'name': 'Название', 'area': 'Площадь, га', 'plow': 'Обрабатываемая площадь, га', });
lyr_T_3.set('fieldImages', {'name': 'TextEdit', 'Co': 'TextEdit', 'Cu': 'TextEdit', 'Zn': 'TextEdit', });
lyr_P_4.set('fieldImages', {'name': 'TextEdit', 'area': 'TextEdit', 'plow': 'TextEdit', });
lyr_T_3.set('fieldLabels', {'name': 'inline label - visible with data', 'Co': 'inline label - visible with data', 'Cu': 'inline label - visible with data', 'Zn': 'inline label - visible with data', });
lyr_P_4.set('fieldLabels', {'name': 'inline label - visible with data', 'area': 'inline label - visible with data', 'plow': 'inline label - visible with data', });
lyr_P_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});