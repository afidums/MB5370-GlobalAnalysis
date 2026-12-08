//4.3
// importing population dataset 
var population = ee.ImageCollection("CIESIN/GPWv411/GPW_Population_Count")
print (population) 

//importing population dataset that we want only - populations for 2000 and 2015 
var population_2000 = ee.Image('CIESIN/GPWv411/GPW_Population_Count/gpw_v4_population_count_rev11_2000_30_sec')
// 2015
var population_2015 = ee.Image('CIESIN/GPWv411/GPW_Population_Count/gpw_v4_population_count_rev11_2015_30_sec')

//printing to make sure we have the dataset
print(population_2000)
print(population_2015)

// adding the dataset onto google earth
var population_vis = {
  'max': 1000.0,
  'palette': [
    'ffffe7',
    '86a192',
    '509791',
    '307296',
    '2c4484',
    '000066'
  ],
  'min': 0.0
};
Map.addLayer(population_2000, population_vis, 'population_count_2000');
Map.addLayer(population_2015, population_vis, 'population_count_2015');

// importing nightlight data 
var nl = ee.ImageCollection("NOAA/DMSP-OLS/NIGHTTIME_LIGHTS")
print (nl)

//two points of interests - one in 2000 and one in 2013
var nl_2000 = ee.Image('NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F142000')
var nl_2013 = ee.Image('NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F182013')

//printing 
print(nl_2000)
print(nl_2013)

// changing band name from 'ave_vis' to 'nightlight' and then adding a map layer 
var nl_2000 = ee.Image ('NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F142000').select(['avg_vis'], ['nightlight']) //select and rename
var nl_2013 = ee.Image ('NOAA/DMSP-OLS/NIGHTTIME_LIGHTS/F182013').select(['avg_vis'], ['nightlight'])
print ('nightlight 2000 processed', nl_2000)



// adding the map layer 
var nighttimeLightsVis = {
  'max': 63.0, // to pick min and max, you can click low and high value areas to check, or you can look at the dataset when you look it up 
  'palette': [
    'black',
    'grey',
    'white'
  ],
  'min': 0.0} // you can click on the gear on layers, and pick stretch 100% to see what the min and max values are 

Map.addLayer(nl_2000, nighttimeLightsVis, 'Nighttime Lights 2000');
Map.addLayer(nl_2013, nighttimeLightsVis, 'Nighttime Lights 2013');

// 4.3.2 Vector Data 

 // getting 
 // Ecoregions
// NOTE: Remember to substitute ‘ecoregions’ for the worldgrid_xdeg data!
// Here it is for the 5 degree grid option:
var grid = ee.FeatureCollection('users/murrnick/mb5370/worldgrid_5deg'); // 5 degree grid
Map.addLayer(grid, {color:'white'}, '5 Degree Grid', false, 0.4) // false means that by default that the added map layer is off
// the 0.4 is the opacity - the default when made made 

// Import a coastline
var coast = ee.FeatureCollection('projects/UQ_intertidal/dataMasks/naturalEarthCoastline_v1')
Map.addLayer(coast, {color:'yellow'}, 'coast', false, 0.4) //coastline dataset

// filter so that we are only counting grids that cover coastlines 
var coastGrids = grid 
  .filter(ee.Filter.bounds(coast));
Map.addLayer(coastGrids, {color:'blue'}, 'coastGrids', false, 0.4)

// shoreline coast data to filer the data to only work on shoreline information 
// using spatial filter to only work with grids that cover shorelines - to work with mangroves 

// change - var nl_change = nl_2013.subtract(nl_2000)

//4.4
// dont need regular coast maplayer - can remove it or turn it into a comment with // 

//4.5 
// looking at population change by subtracting pop 2000 from pop 2015 only along the coast line 
var pop_change = population_2015
  .subtract(population_2000)
  .clip(coastGrids) // remember this should be your grid
Map.addLayer (pop_change, {palette:  ['red', 'black', 'lime'], min: -500, max: 500}, 'pop_change', false, 0.9)

// per grid for pop change
var pop_ave_change = pop_change.reduceRegions({
  collection: coastGrids, //grid to reduce over 
  reducer: ee.Reducer.mean(),  //find the mean value in that specific grid 
  scale: 1000, // note computing at a larger scale for speed, resolution of nl change 
});

// doing the same for nightlights 
var nl_change = nl_2013
  .subtract(nl_2000)
  .clip(coastGrids) // clip it to the coastal ecoregions/grids
Map.addLayer (nl_change, {palette:  ['red', 'black', 'lime'], min: -50, max: 50}, 'nl_change', true, 0.9)

// average change in nightlights per grid
var nl_ave_change = nl_change.reduceRegions({
  collection: coastGrids, //grid to reduce over 
  reducer: ee.Reducer.mean(),  //find the mean value in that specific grid 
  scale: 1000, // note computing at a larger scale for speed, resolution of nl change 
});
print (nl_ave_change.first()) // look at properties of the first one
Map.addLayer(nl_ave_change, {palette: ['black', 'blue'], min: -10, max: 10}, 'Nightlight Average Change', false);

// 4.6 
// Export the result
// Approx 10-20 minute export for scale = 1000.
// Export the result to asset
Export.table.toAsset({
  collection: pop_ave_change, //
  description: 'export_pop_toAsset',
  assetId:'pop_changePerEcoregion'
});

Export.table.toAsset({
  collection: nl_ave_change, //nightlight change - not average per grid
  description: 'export_nl_toAsset',
  assetId:'nl_changePerEcoregion'
});
// need to run code, then run again in the tasks bar in the right 

//4.7
// asset id for pop change
  //projects/globalscaleanalysis/assets/pop_changePerEcoregion //collection of features
// asset id for nl change 
  //projects/globalscaleanalysis/assets/nl_changePerEcoregion //collection of features
  
//for pop change 
// Visualise your data
var pop_result = ee.FeatureCollection('projects/globalscaleanalysis/assets/pop_changePerEcoregion')
Map.addLayer(pop_result)
print (pop_result)

//for nl change 
// Visualise your data
var nl_result = ee.FeatureCollection('projects/globalscaleanalysis/assets/nl_changePerEcoregion')
Map.addLayer(pop_result)
print (nl_result)

// Visualise result for pop
var empty = ee.Image().byte() // make an empty image
var palette = ['green','yellow', 'orange', 'red'];
var pop_ave_change2 = empty.paint({
  featureCollection: pop_result,
  color:'mean'
})

Map.addLayer(pop_ave_change2, {max:112, palette: ['red', 'blue']}, 'popChange_result')

// Visualise result for nl
var empty = ee.Image().byte() // make an empty image
var palette = ['green','yellow', 'orange', 'red'];
var nl_ave_change2 = empty.paint({
  featureCollection: nl_result,
  color:'mean'
})

Map.addLayer(nl_ave_change2, {max:112, palette: ['red', 'blue']}, 'nlChange_result')
