
// Global Variables
var distance = 800 // metres we are allowed to snorkel from the station

//Finding the research stations 
var Heron = /* color: #d63000 */ee.Feature(
        ee.Geometry.Point([151.91260525131227, -23.441200148524082]),
        {
          "station": "HeronIsland",
          "system:index": "0"
        }),
    Hamilton = /* color: #d6d400 */ee.Feature(
        ee.Geometry.Point([148.95338790490368, -20.34687645765834]),
        {
          "station": "HamiltonIsland",
          "system:index": "0"
        }),
    Lizard = /* color: #98ff00 */ee.Feature(
        ee.Geometry.Point([145.4474347327304, -14.668136779805915]),
        {
          "station": "LizardIsland",
          "system:index": "0"
        }),
    Daydream = /* color: #0b4a8b */ee.Feature(
        ee.Geometry.Point([148.81482348271084, -20.252271202537667]),
        {
          "station": "DaydreamIsland",
          "system:index": "0"
        }),
    Orpheus = /* color: #ffc82d */ee.Feature(
        ee.Geometry.Point([146.5002788825054, -18.63411073532361]),
        {
          "station": "OrpheusIsland",
          "system:index": "0"
        }),
    Bamfield = /* color: #4305ff */ee.Feature(
        ee.Geometry.Point([-125.13570546127806, 48.83502909389909]),
        {
          "station": "BamfieldStation",
          "system:index": "0"
        }),
    Deepbay = /* color: #bf04c2 */ee.Feature(
        ee.Geometry.Point([-124.73242816848038, 49.4566584403044]),
        {
          "station": "DeepbayStation",
          "system:index": "0"
        }),
    OFerrell = /* color: #ff0000 */ee.Feature(
        ee.Geometry.Point([153.20226091794675, -30.06009498798031]),
        {
          "station": "OFerrellStation",
          "system:index": "0"
        }),
    Pacific = /* color: #00ff00 */ee.Feature(
        ee.Geometry.Point([-123.95519970445983, 49.21021620725162]),
        {
          "station": "PacificStation",
          "system:index": "0"
        }),
    OneTree = /* color: #0000ff */ee.Feature(
        ee.Geometry.Point([152.09194645237153, -23.506854874643853]),
        {
          "station": "OneTreeStation",
          "system:index": "0"
        }),
    image = ee.Image("ACA/reef_habitat/v2_0");
//Building a feature collection of all the stations 
var field_stations = ee.FeatureCollection([Heron, Hamilton, Lizard, Daydream, Orpheus, Bamfield, Deepbay, Pacific, OFerrell, OneTree])
print (field_stations)

//5.4 - Import and Checking
//importing ACA data
var ACA = ee.Image("ACA/reef_habitat/v2_0")

//looking at the data 
print(ACA)

//adding ACA maplayer
Map.addLayer(ACA, {color: ['blue', 'green', 'red']}, 'ACA', false)

//5.5 - Analysis
// using benthic mask to look at coral
var benthic = ACA.select('benthic')
print(benthic)
// looking at the metadata, the value 15 seperates coral/algae from the other classes
var CA = benthic.eq(15)
//masking all non-coral/algae pixels (masking all 0 values)
var CA_mask = CA.selfMask()
//Buffering stations - at first just 1 
var buffered = ee.Feature(field_stations.first())
//writing a function that applies a buffer 
var bufferer = function (feature) {
  var buffered = feature.buffer(800)
  return buffered;
}
//using .map to apply a buffer to all the stations 
var bufferedStations = field_stations.map(bufferer) 
//printing and adding it to the map to make sure it worked 
print(bufferedStations)
Map.addLayer(bufferedStations, {color: 'blue'}, 'Buffered Stations', false)
//calculating area of coral close to all of the research stations - with a scale of 5 from the metadata

// Compute area of coral within buffer
var coral_area = CA_mask // binary 1 == coral
  .multiply (ee.Image.pixelArea()) // get the area of each pixel
  .reduceRegions({
  reducer: ee.Reducer.sum(), // sum all pixel areas together
  collection: bufferedStations,
  scale:5 
})
// checking out the file and adding the map layer 
print(coral_area, 'coral area')
Map.addLayer(coral_area, {color: 'red'}, 'Coral Area')

//exporting the files 
//exporting the coral area as a csv
Export.table.toDrive({
  collection: coral_area, //FYI - type: featureCollection
  description: 'exportToDrive',
  fileNamePrefix: 'research_stations',
  fileFormat:'CSV'
})

// exporting a map image 
var exportImage = aca.clip(geometry)
Map.addLayer(exportImage)
Export.image.toDrive({
  image: exportImage, //FYI - type: Image
  description: 'exportImageToDrive',
  fileNamePrefix: 'aca_orpheus',
  fileFormat:'GeoTIFF',
  scale:5
})
