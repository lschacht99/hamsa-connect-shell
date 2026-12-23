import {mapModel} from './map-view.js';import assert from 'node:assert/strict';
const t={days:{'2027-01-01':[{name:'A',lat:1,lng:2},{name:'B',lat:1.2,lng:2.3},{name:'Unknown'},{name:'C',lat:1.5,lng:2.6}],'2027-01-02':[{name:'D',lat:4,lng:5}]}};const model=mapModel(t);assert.equal(model.points.length,4);assert.equal(model.segments.length,1);assert.equal(model.missing,1);assert.equal(mapModel(t,'2027-01-02').points[0].number,5);assert.equal(mapModel(t,'2027-01-02').segments.length,0);console.log('Mapped-stop selection, order, missing locations and day boundaries passed');
import {countryOverviews} from './country-overviews.js';
assert.equal(Object.keys(countryOverviews).length,92);assert.ok(Object.values(countryOverviews).every(o=>o.center.every(Number.isFinite)));const empty=mapModel({days:{'2000-01-01':[]},overview:countryOverviews.france,mapMode:'discovery'});assert.equal(empty.points.length,0);assert.ok(empty.overview);assert.ok(countryOverviews.france.center[0]>40&&countryOverviews.france.center[0]<52&&countryOverviews.france.center[1]>-6&&countryOverviews.france.center[1]<10);const discovery=mapModel({days:{'2000-01-01':[{lat:35,lng:139},{lat:34,lng:138}]},mapMode:'discovery'});assert.equal(discovery.segments.length,0);console.log('92 source-derived geographic overviews; discovery never fabricates route lines');

import {readerMapTrip,enrichGuideStops,routeLegs} from './map-view.js';
const g=[{name:'A City',lat:1,lng:2},{name:'C City',lat:8,lng:9},{name:'Exact place',lat:8.1,lng:9.1}];
const reader={days:{'2027-01-01':[{name:'First',lat:1.1,lng:2.1},{name:'Other',lat:1.2,lng:2.2}],'2027-01-02':[], '2027-01-03':[{name:'Unknown'}],'2027-01-04':[{name:'Exact place'}]},dayMeta:{'2027-01-01':{base:'A City'},'2027-01-02':{base:'A City'},'2027-01-03':{base:'B City'},'2027-01-04':{base:'C City'}}};
enrichGuideStops(reader,'test',g);assert.equal(reader.days['2027-01-04'][0].guidePlaceId,'guide:test:2');assert.equal(reader.days['2027-01-03'][0].lat,undefined);
const trip=readerMapTrip(reader,g),overview=mapModel(trip);assert.equal(overview.legs.length,3);assert.deepEqual(overview.points.map(p=>p.number),[1,3]);assert.equal(overview.segments.length,0,'no line across unanchored base');assert.equal(mapModel(trip,'leg-0').points.length,2);assert.equal(mapModel(trip,'2027-01-03').unmapped[0].name,'Unknown');assert.equal(mapModel(trip,'2027-01-02').overview.center[0],1,'rest day can show its base without pretending it has stops');
console.log('Reader route legs, exact shared guide references, gaps and date drilldown passed');

import {displayMapPoints} from './map-view.js';
const repeated={days:{'2027-02-01':[{name:'Old Quarter',lat:21.034,lng:105.85}],'2027-02-02':[{name:'Other base',lat:20,lng:105}],'2027-02-03':[{name:'Unknown return activity'}]},dayMeta:{'2027-02-01':{base:'Hanoi'},'2027-02-02':{base:'Ninh Binh'},'2027-02-03':{base:'hanoi'}}};
const repeatModel=mapModel(readerMapTrip(repeated));assert.deepEqual(repeatModel.points.map(p=>p.number),[1,2,3]);assert.equal(repeatModel.points[2].anchorReused,true);assert.equal(repeatModel.segments.length,2);assert.equal(displayMapPoints(repeatModel).length,2);assert.equal(displayMapPoints(repeatModel)[0].number,'1/3');assert.deepEqual(displayMapPoints(repeatModel)[0].groupedLegs.map(p=>p.legKey),['leg-0','leg-2']);console.log('Repeated base retains return sequence; coincident marker groups all leg links');
import {localizeMapStyle} from './map-view.js';
const local=localizeMapStyle({layers:[{type:'symbol',layout:{'text-field':['get','name']}},{type:'symbol',layout:{'text-field':['get','ref']}}]},'fr-CA');
assert.deepEqual(local.layers[0].layout['text-field'][1],['get','name:fr']);assert.deepEqual(local.layers[1].layout['text-field'],['get','ref']);
import {mapDayColor} from './map-view.js';
const pm=mapModel({...t,mapMode:'planner'});
assert.equal(new Set(pm.points.map(p=>p.color)).size,2);
assert.deepEqual(pm.points.map(p=>p.number),[1,2,3,4]);
assert.equal(mapModel({...t,mapMode:'planner'},'2027-01-02').points[0].number,4);
assert.equal(pm.points[0].color,mapDayColor(1));
console.log('Planner whole trip map uses distinct day colors and consistent visible stop numbering');
const atlas=mapModel({...t,mapMode:'planner',dayMeta:{'2027-01-01':{base:'First city'},'2027-01-02':{base:'Second city'}}});
assert.equal(atlas.atlas,true);assert.equal(atlas.overviewSegments.length,1);assert.equal(atlas.points[0].overviewLabel,'First city');assert.equal(mapModel({...t,mapMode:'planner'},'2027-01-01').atlas,false);
console.log('Terrain atlas only for whole trip and connects actual cross-day points in order');
