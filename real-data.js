/* Official public Indian Railways statistical data. Source references below. */
(function(root){'use strict';
const sources={"IR-2024-25":"https://rb.indianrailways.gov.in/public/cms/pdf/reports/Indian_Railways_Annual_Statistical_Statements%2C_2024-25_%28Bilingual%29/Indian_Railways_Year_Book%2C_2024-25_%28English%29/2026/06/1782386987161INDIAN_RAILWAYS_YEAR_BOOK%2C_2024-25_ENGLISH.pdf#page=54","IR-2022-23":"https://nfr.indianrailways.gov.in/railwayboard/uploads/directorate/stat_econ/2024/Year%20Book%202022-23%20English.pdf#page=50","IR-2019-20":"https://nfr.indianrailways.gov.in/railwayboard/uploads/directorate/stat_econ/Annual-Reports-2019-2020/Year-Book-2019-20-English_Final_Web.pdf#page=51","IR-2024-25-UTIL":"https://rb.indianrailways.gov.in/public/cms/pdf/reports/Indian_Railways_Annual_Statistical_Statements%2C_2024-25_%28Bilingual%29/Indian_Railways_Year_Book%2C_2024-25_%28English%29/2026/06/1782386987161INDIAN_RAILWAYS_YEAR_BOOK%2C_2024-25_ENGLISH.pdf#page=7"};
const csv="financial_year,broad_gauge_wagon_turnaround_days,source\n1950-51,11.00,IR-2024-25\n1960-61,11.20,IR-2024-25\n1970-71,13.30,IR-2024-25\n1980-81,15.20,IR-2024-25\n1990-91,11.50,IR-2024-25\n2000-01,7.50,IR-2024-25\n2010-11,4.97,IR-2024-25\n2017-18,5.21,IR-2019-20\n2018-19,5.00,IR-2019-20\n2019-20,5.30,IR-2019-20\n2020-21,5.43,IR-2024-25\n2021-22,4.74,IR-2022-23\n2022-23,4.70,IR-2024-25\n2023-24,5.11,IR-2024-25\n2024-25,5.48,IR-2024-25\n";
const utilisation=[["Wagon km per wagon per day",192,176,"km"],["Net tonne-km per wagon per day",7851,7292,"tonne-km"],["Average goods train speed (all traction)",25,23.4,"km/h"],["Average net load per goods train",1899,1869,"tonnes"],["Ineffective wagons",2.45,2.88,"%"]];
function parseCSV(text){
 const rows=text.trim().split(/\r?\n/);
 if(rows.shift()!=='financial_year,broad_gauge_wagon_turnaround_days,source')throw Error('Unexpected header');
 let prev=0;
 return rows.map(row=>{
  const [year,value,source,...extra]=row.split(',');
  const start=Number(year.slice(0,4)),days=Number(value);
  if(extra.length||!/^\d{4}-\d{2}$/.test(year)||year.slice(5)!==String((start+1)%100).padStart(2,'0')||!Number.isFinite(days)||days<=0||!Object.hasOwn(sources,source)||start<=prev)throw Error('Invalid official data record');
  prev=start;return {year,start,days,source};
 });
}
const records=parseCSV(csv);
function summary(rows){if(!rows.length)throw Error('At least one record required');const latest=rows.at(-1),previous=rows.at(-2),best=rows.reduce((a,b)=>a.days<b.days?a:b);const change=previous&&latest.start===previous.start+1?latest.days-previous.days:null;return {count:rows.length,latest,previous,best,change,percent:change===null?null:100*change/previous.days}}
const api={sources,csv,records,utilisation,parseCSV,summary};if(typeof module!=='undefined')module.exports=api;else root.IndianRailwaysData=api;
})(globalThis);