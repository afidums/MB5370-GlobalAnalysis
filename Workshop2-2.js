
// computation in earth engine 

var srtm = ee.Image("CGIAR/SRTM90_V4")
Map.addLayer(srtm, {palette: ['#ff9407', '#f84001', 'yellow', 'white'], min:0, max:2500}, 'srtm') // the colours represent elevation in m 
 // can alter the dataset to fix the problem with data collection 
// var srtm_fixed = srtm.add(10) // adds the value 10 (m) to every pixel 
// Map.addLayer(srtm_fixed, {palette: ['#ff9407', '#f84001', 'yellow', 'white'], min:0, max:2500}, 'srtm_fixed') 

var snow_line = srtm.gt(1800).selfMask()// find the snow line and pick that elevation, selfMask() gets rid of 0s 
var tree_line = srtm.gt(1015).selfMask()
Map.addLayer(tree_line, {palette: ['black', 'green']}, 'tree threshold') // run this one before snow_line so it doesnt not cover the snow layer 
Map.addLayer(snow_line, {palette: ['black', 'pink']}, 'snow threshold') // less than 1800 m - it will be black, and greater than 1800 m is pink 

// calculating slope 
var slope = ee.Terrain.slope(srtm)
Map.addLayer(slope, {palette: ['black', 'white']}, 'slope') // black being near 0 slope and white being greater slope 

// 3.6
// Find Taranaki NP
var protected_areas = ee.FeatureCollection("WCMC/WDPA/current/polygons")
var taranaki = protected_areas.filter(ee.Filter.eq('NAME', 'Egmont National Park'));
Map.addLayer(taranaki, {color: 'orange'}, 'Mt Taranaki')

// Apply a spatial reducer to estimate mean slope
var slopeOutput = slope.reduceRegion({
  reducer: ee.Reducer.mean(), // we compute the mean of all slope pixel values in the national park
  geometry: taranaki,
  scale:90 // pixel size in metres - get this from the metadata (ie. search for it)
})
print ('slopeOutput', slopeOutput)

// Try clipping to see if it's any different.
var taranakiSlope = slope.clip(taranaki)
Map.addLayer (taranakiSlope, {palette: ['white', 'darkred', 'black'], min:0, max:45}, 'taranaki slope')

var slopeOutput2 = taranakiSlope.reduceRegion({
  reducer: ee.Reducer.mean(), // we compute the mean of all slope pixel values in the national park
  geometry: taranaki,
  scale:90 // pixel size in metres - get this from the metadata (ie. search for it)
})
print ('slopeOutput2', slopeOutput2) // same answer

// Use reduce regions with a different reducer (Max)
var elevOutput_Max = slope.reduceRegion({
  reducer: ee.Reducer.max(), // we compute the max of all pixel values in the national park
  geometry: taranaki,
  scale:90 // pixel size in metres - get this from the metadata (ie. search for it)
})
print ('elevOutput_Max', elevOutput_Max)

// Use reduce regions with a different reducer (min)
var elevOutput_Min = slope.reduceRegion({
  reducer: ee.Reducer.min(), // we compute the min of all slope pixel values in the national park
  geometry: taranaki,
  scale:90 // pixel size in metres - get this from the metadata (ie. search for it)
})
print ('elevOutput_Min', elevOutput_Min)

// Use reduce regions with a different reducer
var elevOutput_MinMax = slope.reduceRegion({
  reducer: ee.Reducer.minMax(), // we compute the mean of all slope pixel values in the national park
  geometry: taranaki,
  scale:90 // pixel size in metres - get this from the metadata (ie. search for it)
})
print ('elevOutput_MinMax', elevOutput_MinMax)

// Get area of >1500m
var areaGt1500m = elevGt1500 // binary 1 == yes
  .multiply (ee.Image.pixelArea()) // get the area of each pixel
  .reduceRegion({
  reducer: ee.Reducer.sum(), // sum all pixel areas together
  geometry: taranaki,
  scale:90 
})
print ('The area of Taranaki above 1500m (m2)', areaGt1500m) // in square metres
print ('The area of Taranaki above 1500m (km2)', ee.Number(areaGt1500m.get('elevation')).divide(1000 * 1000)) // in 




// explanation of 3.6 
var elevation = ee.Image("CGIAR/SRTM90_V4")
var protected_areas = ee.FeatureCollection("WCMC/WDPA/current/polygons")
// need to know what the numbers are
var slope = ee.Terrain.slope(srtm)
//Add Data 
Map.addLayer(srtm, )
)
//reducing all the slope to just 1 number (the mean)

// max elevatuib - spatial reducer 
// 


// 3.7
var dataset = ee.ImageCollection('WORLDCLIM/V1/MONTHLY')
print(dataset) // the 12 features are the 12 months 

// get two months 
var jan_climate = ee.Image ('WORLDCLIM/V1/01') // getting just jan
var july_climate = ee.Image ('WORLDCLIM/V1/01') // gettomg just july

// select their average temperature bands 
var jan_climate_avg = jan_climate.select('tavg').multiply(0.1) // get average band 
var july_climate_avg = july_climate.select('tavg').multiply(0.1) // get average band of july 

// set vis parameters 
// the 0.1 scale factor - need to multiply the dataset numbers by the scale factor to get the actual values 
var meanTemperaturesVi ={
  min: = -40, 
  max: 30,
  palette: ['blue', 'purple', 'cyan', 'green', 'yellow', 'red']}, 
}

// other way to do it 
var annualMeanTemperature = dataset 
  .select('tavg')
  .multiply(0.1)
  .mean() // this is the reducer 


Map.setCenter(71.7, 52.4, 3)
