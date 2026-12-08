// Imports
var srtm = ee.Image("CGIAR/SRTM90_V4")
var protected_areas = ee.FeatureCollection("WCMC/WDPA/current/polygons")

var no_pas = protected_areas.size() // tells us the size/km for area 


//add data 
// Map.addLayer(srtm, {min: 0, max: 2500, palette: ['black', 'lime', 'yellow']}, )
Map.addLayer(protected_areas, {color: 'yellow'}, 'Protected Areas')

// Set Centre - Zooms to this point 
Map.setCenter(174, -39.298, 9)


//Set Map Options 
Map.setOptions('SATELLITE')

//getting the size of the file - number of PAS
print ('Number of PA:', no_pas)

//first filer 
var first_pa = protected_areas.first() // finds the first line of data - first feature of the file 
// var first_pa = protected_areas.sort('STATUS_YR').first() //adding sort ('what you want to sort by', false) - adding false sorts in opposite order  
print('First PA:', first_pa) //naming it First PA 

//How Many National Parks 
var national_parks = protected_areas.filter(ee.Filter.eq('IUCN_CAT', 'II')) //filtering only for category II for IUCN - the eq is =, so filter only IUCN.CAT = II
print ('National parks size:', national_parks.size()) // getting number of national parks that are under IUCN category II
Map.addLayer(national_parks, {color: 'lime'}, 'national parks')

// Spatial Filter 
// importing countries dataset 
var countries = ee.FeatureCollection("USDOS/LSIB_SIMPLE/2017")
print('Countries', countries)
Map.addLayer(countries) // adding to the map 

// filtering for new zealand
var nz = countries.filter(ee.Filter.eq('country_co', "NZ"))
Map.addLayer(nz, {color: 'white'}, 'nz') // adding to the map

//filtering to find protected areas just in NZ
var nz_pas = protected_areas.filter(ee.Filter.bounds(nz)) // bounds tells us to filter to see if something occurs in something elses bounds (this one being the white new zealand border)
print('No. pas in NZ:', nz_pas.size()) // get 10130 
Map.addLayer(nz_pas, {color: 'a12a88'}, 'NZ PAs')

//number of national parks 
var nz_np = nz_pas.filter(ee.Filter.eq('IUCN_CAT', 'II'))
print('Number of National Parks in New Zealand;', nz_np.size()) // 18 national parks in NZ
// or - use the filtered data only for National Parks and see which ones are in the bounds of NZ 
var nz_np2 = national_parks.filter(ee.Filter.bounds(nz)) 
print('No. pas in NZ:', nz_np2.size()) // 18 national parks in NZ
Map.addLayer(nz_np2, {color: ' 4a87f2'}, 'NZ National Parks')
// or in another form 
  var nz2 = ee.FeatureCollection("USDOS/LSIB_SIMPLE/2017") // import data - this is just countries data set - no national park/IUCN data in this dataframe
  .filter(ee.Filter.eq('country_co', 'NZ')) // filtering for just NZ
  var protected_areas_NZ2 = ee.FeatureCollection("WCMC/WDPA/current/polygons")
  .filter(ee.Filter.bounds(nz2)) //filter protected areas within bounds of NZ
  .filter(ee.Filter.eq('IUCN_CAT', 'II')) //filtered for just national parks within bounds of NZ
print('Number of National Parks in New Zealand using .filter method', protected_areas_NZ2.size()) // .size to just get the number instead of it being listed 

// 

