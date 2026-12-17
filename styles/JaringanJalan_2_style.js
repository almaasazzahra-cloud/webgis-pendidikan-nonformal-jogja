var size = 0;
var placement = 'point';
function categories_JaringanJalan_2(feature, value, size, resolution, labelText,
                       labelFont, labelFill, bufferColor, bufferWidth,
                       placement, textAlign, offsetX, offsetY, overflow, repeat) {
    var valueStr = (value !== null && value !== undefined) ? value.toString() : 'default';
    switch(valueStr) {
        case 'Jalan Arteri':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(138,86,33,0.9098039215686274)', lineDash: null, lineCap: 'square', lineJoin: 'round', width: 2.584}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Jalan Kolektor':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(171,118,64,0.8156862745098039)', lineDash: null, lineCap: 'square', lineJoin: 'round', width: 1.9}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Jalan Lokal':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(121,118,109,0.5411764705882353)', lineDash: null, lineCap: 'square', lineJoin: 'round', width: 1.064}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Jalan Lain':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(121,118,109,0.5411764705882353)', lineDash: null, lineCap: 'square', lineJoin: 'round', width: 0.9119999999999999}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;

        case 'Jalan Setapak':
            return [ new ol.style.Style({
        stroke: new ol.style.Stroke({color: 'rgba(121,118,109,0.5019607843137255)', lineDash: null, lineCap: 'square', lineJoin: 'round', width: 0.874}),
        text: createTextStyle(feature, resolution, labelText, labelFont,
                              labelFill, placement, bufferColor,
                              bufferWidth, textAlign, offsetX, offsetY, overflow, repeat)
    })];
			break;
    }};

var style_JaringanJalan_2 = function(feature, resolution){
    var context = {
        feature: feature,
        variables: {}
    };
    
    var labelText = ""; 
    var value = feature.get("fungsi_jalan");
    var labelFont = "10px, sans-serif";
    var labelFill = "#000000";
    var bufferColor = "";
    var bufferWidth = 0;
    var textAlign = 'left';
    var offsetX = 8;
    var offsetY = 3;
    var overflow = false;
    var repeat = 0;
    var placement = 'line';
    if ("" !== null) {
        labelText = String("");
    }
    
    var style = categories_JaringanJalan_2(feature, value, size, resolution, labelText,
                          labelFont, labelFill, bufferColor,
                          bufferWidth, placement, textAlign, offsetX, offsetY, overflow, repeat);

    return style;
};
