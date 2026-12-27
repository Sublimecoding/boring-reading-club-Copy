// EDIT THIS FILE to update the club. level: A1–C1. status: Current, Completed or Upcoming.
const books=[
{title:"The Adventures of Sherlock Holmes",author:"Arthur Conan Doyle",level:"B1",genre:"Mystery",status:"Current",time:"10 hours",text:"Twelve cases for a detective who notices what others miss."},
{title:"Alice’s Adventures in Wonderland",author:"Lewis Carroll",level:"A2",genre:"Fiction",status:"Upcoming",time:"3 hours",text:"A girl follows a rabbit into a world with strange logic."},
{title:"Narrative of the Life of Frederick Douglass",author:"Frederick Douglass",level:"B2",genre:"Biography",status:"Upcoming",time:"4 hours",text:"A man’s account of escaping slavery, and of learning to read."},
{title:"Apology",author:"Plato",level:"C1",genre:"Philosophy",status:"Completed",time:"1.5 hours",text:"Socrates defends his life of asking questions."},
{title:"The Chemical History of a Candle",author:"Michael Faraday",level:"B2",genre:"Science",status:"Upcoming",time:"4 hours",text:"A whole science lesson from one small flame."},
{title:"A Little History of the World",author:"E. H. Gombrich",level:"B1",genre:"History",status:"Upcoming",time:"7 hours",text:"The human story told in short, friendly chapters."}];
const sessions=[
{title:"Meet the detective",date:"Sample: 9 January 2027",book:"A Scandal in Bohemia",topic:"Is seeing the same as observing?",words:"clue, deduce, disguise",activity:"Read one scene aloud, then solve a mystery bag in teams.",status:"Upcoming"},
{title:"The art of asking",date:"Sample: 19 December 2026",book:"Apology",topic:"Is it brave to question everyone?",words:"wisdom, accuse, defend",activity:"Mini trial: defend or accuse Socrates.",status:"Completed"}];
const debates=[
{q:"Is reading fiction a waste of time?",intro:"Invented stories, real effects?",yes:"Facts are more useful when time is short.",no:"Stories let us practise seeing through other eyes."},
{q:"Can a bad person write a great book?",intro:"The art and the artist.",yes:"A book can be wiser than its author.",no:"Values shape every page, so character matters."},
{q:"Is technology making us less intelligent?",intro:"Help or crutch?",yes:"We stop remembering and concentrating.",no:"It frees our minds for harder questions."}];
const words=[
{w:"curious",say:"KYOOR-ee-us",def:"wanting to know or learn",ex:"A curious reader asks why.",syn:"interested, inquiring"},
{w:"deduce",say:"dih-DYOOS",def:"to reach an answer from clues",ex:"Holmes can deduce a lot from a shoe.",syn:"work out, conclude"},
{w:"challenge",say:"CHAL-inj",def:"to question if something is true",ex:"We challenge ideas, not people.",syn:"question, dispute"},
{w:"vivid",say:"VIV-id",def:"very clear and full of life",ex:"The story gave a vivid picture.",syn:"bright, lifelike"}];
const members=[{name:"Sample reader: Owl",done:3,goal:6,likes:"Mystery",badge:"First discussion"},{name:"Sample reader: Fox",done:5,goal:8,likes:"History",badge:"Word collector"}];
