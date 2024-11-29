// Whole Canadian dollars per month and whole acres.
const homes = [
  {id:'reed', name:'Reed Cottage', rent:1450, acres:2, beds:1, note:'A sheltered kitchen garden beside the creek.'},
  {id:'alder', name:'Alder Fold', rent:2000, acres:5, beds:3, note:'A fenced paddock and a south-facing greenhouse.'},
  {id:'finch', name:'Finch Hill', rent:1800, acres:3, beds:2, note:'A hillside orchard with a small packing shed.'},
  {id:'clover', name:'Clover Hollow', rent:2500, acres:10, beds:4, note:'Two open meadows share a covered equipment bay.'},
  {id:'flax', name:'Flax House', rent:1500, acres:1, beds:2, note:'A compact cutting garden with raised beds.'},
  {id:'birch', name:'Birch Bend', rent:2200, acres:7, beds:3, note:'A spring-fed pond borders a stand of birch.'}
]
const money = value => '$' + value.toLocaleString('en-CA')
