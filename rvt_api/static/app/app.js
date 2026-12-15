(function(){"use strict";
/* ---- logo.js ---- */
/* The real ré-vert wordmark (vector, from the studio's logo). */
const LOGO='<svg class="logo" viewBox="1.6 1.2 150.2 37.2" role="img" aria-label="ré-vert"><path fill-rule="evenodd" d="M148.32 37.71C147.97 37.68 147.66 37.61 147.43 37.48C147.37 37.45 146.91 37.04 146.43 36.56C145.94 36.09 145.39 35.55 145.2 35.36C145 35.18 144.59 34.77 144.28 34.45C143.96 34.12 143.56 33.75 143.36 33.6C143.16 33.45 142.97 33.3 142.95 33.25C142.92 33.21 142.43 32.74 141.88 32.22C141.31 31.7 140.57 30.96 140.21 30.6C139.86 30.23 139.43 29.81 139.26 29.68C139.09 29.54 138.76 29.25 138.53 29.03C138.3 28.8 137.91 28.43 137.67 28.2C136.49 27.09 135.81 26.43 135.69 26.29C135.62 26.21 135.43 26.03 135.26 25.89C135.1 25.77 134.78 25.48 134.57 25.26C134.36 25.04 133.78 24.49 133.3 24.04C132.81 23.59 132.16 22.96 131.85 22.65C131.12 21.95 129.95 20.81 129.32 20.23C129.05 19.99 128.6 19.56 128.32 19.29C128.05 19.01 127.76 18.76 127.68 18.73C127.32 18.57 127 18.79 126.94 19.23C126.93 19.32 126.92 22.18 126.91 25.57L126.91 31.75L126.82 31.91C126.77 32 126.67 32.11 126.59 32.16L126.44 32.26L87.45 32.29C66 32.3 38.37 32.32 26.05 32.34C5.7 32.36 3.63 32.35 3.48 32.29C3.38 32.25 3.29 32.18 3.23 32.09C3.15 31.96 3.14 31.9 3.14 31.41C3.14 30.81 3.2 30.64 3.43 30.5C3.56 30.43 3.64 30.42 4.41 30.42C12.61 30.42 27.79 30.43 36.84 30.43C43.18 30.44 62.06 30.45 78.79 30.46C95.51 30.47 110.01 30.48 111 30.48C112.17 30.48 112.84 30.47 112.93 30.45C113.21 30.36 113.44 30.13 113.52 29.86C113.54 29.78 113.55 27.64 113.55 24.62C113.56 21.64 113.57 19.37 113.6 19.16C113.66 18.5 113.81 18.24 114.46 17.66C114.66 17.47 114.96 17.19 115.12 17.03C115.28 16.87 115.68 16.49 116 16.2C116.32 15.9 117.05 15.18 117.62 14.61C118.76 13.47 119.48 12.79 119.78 12.57C119.88 12.49 120.18 12.22 120.45 11.96C120.71 11.71 121.33 11.11 121.82 10.62C122.32 10.14 122.99 9.5 123.31 9.18C123.64 8.86 124.11 8.41 124.37 8.18C124.62 7.94 125.08 7.51 125.38 7.21C126.18 6.44 127.17 5.49 127.61 5.09C128.38 4.37 129.27 3.51 129.67 3.1C130.04 2.71 130.46 2.35 130.84 2.09C131.06 1.95 131.23 1.92 131.41 2.01C131.63 2.12 131.71 2.26 131.71 2.52C131.71 2.89 131.59 3.07 130.78 3.83C130.39 4.2 129.94 4.65 129.77 4.83C129.59 5.01 129.3 5.27 129.13 5.42C128.96 5.57 128.72 5.79 128.59 5.93C128.23 6.32 127.36 7.17 127.14 7.34C126.92 7.52 125.91 8.5 125.26 9.18C124.73 9.73 124.34 10.1 123.95 10.41C123.79 10.54 123.55 10.78 123.41 10.94C123.28 11.1 123.04 11.35 122.88 11.48C122.54 11.77 121.8 12.57 121.7 12.75C121.64 12.86 121.63 13.38 121.62 20.14L121.61 27.41L121.7 27.59C121.83 27.85 121.97 27.91 122.49 27.93C123.02 27.95 123.46 27.89 123.6 27.79C123.66 27.75 123.74 27.66 123.78 27.58C123.86 27.45 123.86 27.36 123.88 20.34L123.9 13.22L123.99 13.02C124.14 12.73 124.27 12.68 124.79 12.66C125.16 12.64 125.22 12.65 125.41 12.74C125.72 12.89 126.39 13.48 127.63 14.72C128.24 15.33 128.87 15.93 129.02 16.07C129.17 16.2 129.77 16.76 130.34 17.32C130.93 17.89 131.53 18.46 131.68 18.6C131.83 18.73 132.61 19.48 133.42 20.26C134.22 21.04 134.97 21.75 135.08 21.84C135.39 22.12 137.15 23.8 137.52 24.18C137.7 24.36 137.99 24.64 138.16 24.79C138.32 24.93 138.56 25.18 138.68 25.33C138.8 25.48 139.04 25.71 139.21 25.86C139.39 26 139.68 26.26 139.86 26.44C140.05 26.62 140.28 26.82 140.38 26.9C140.48 26.97 140.64 27.14 140.75 27.26C140.86 27.39 141.11 27.64 141.3 27.82C141.51 27.99 141.71 28.21 141.77 28.29C141.87 28.44 142.68 29.2 143.12 29.56C143.25 29.67 143.74 30.14 144.21 30.62C144.68 31.09 145.36 31.75 145.71 32.08C146.08 32.41 146.58 32.89 146.83 33.14C147.08 33.38 147.59 33.87 147.96 34.21C148.33 34.56 148.81 35 149.01 35.19C149.21 35.39 149.47 35.61 149.57 35.7C149.68 35.78 149.92 36.03 150.11 36.26C150.3 36.49 150.54 36.75 150.64 36.85C150.88 37.08 150.95 37.24 150.88 37.39C150.81 37.52 150.66 37.63 150.48 37.67C150.26 37.72 148.74 37.75 148.32 37.71Z"/><path fill-rule="evenodd" d="M138.2 20.31C137.31 20.27 137.21 20.21 136.21 19.2C135.48 18.46 134.8 17.82 133.98 17.11C133.38 16.58 133.04 16.26 132.46 15.69C132.18 15.41 131.76 15.02 131.54 14.84C131.31 14.64 131.02 14.35 130.87 14.2C130.73 14.04 130.48 13.78 130.3 13.61C129.8 13.14 129.72 12.87 130.02 12.7C130.14 12.64 130.33 12.63 133.01 12.63C135.36 12.63 135.89 12.64 136.02 12.69C136.12 12.72 136.32 12.89 136.62 13.18C136.87 13.42 137.13 13.66 137.21 13.72C137.28 13.78 137.73 14.21 138.19 14.67C138.66 15.13 139.15 15.6 139.29 15.71C139.72 16.07 140.49 16.76 140.82 17.09C140.98 17.25 141.25 17.5 141.41 17.61C141.79 17.9 143.33 19.38 143.49 19.6C143.65 19.83 143.66 20.02 143.52 20.16C143.32 20.35 143.22 20.36 140.89 20.35C139.69 20.34 138.48 20.33 138.2 20.31Z"/><path fill-rule="evenodd" d="M50.68 23.21C50.51 23.07 50.42 22.84 50.38 22.45C50.32 21.93 50.33 16.62 50.39 16.39C50.5 15.95 51.02 15.75 51.36 16.04C51.43 16.09 51.51 16.24 51.58 16.41C51.69 16.69 51.82 16.83 51.97 16.83C52.06 16.83 52.13 16.79 52.85 16.29C53.32 15.95 53.52 15.88 53.94 15.88C54.32 15.88 54.51 15.97 54.64 16.21C54.79 16.51 54.7 16.97 54.45 17.14C54.39 17.19 54.18 17.27 53.98 17.32C53.59 17.42 52.88 17.71 52.66 17.86C52.59 17.91 52.44 18.09 52.32 18.26C52.2 18.43 52.03 18.67 51.93 18.78C51.63 19.14 51.63 19.19 51.59 20.96C51.58 21.82 51.55 22.59 51.54 22.68C51.5 22.89 51.37 23.12 51.22 23.21C51.06 23.31 50.82 23.31 50.68 23.21Z"/><path fill-rule="evenodd" d="M60.02 23.5C59.89 23.47 59.62 23.38 59.43 23.3C59.24 23.21 58.99 23.11 58.88 23.07C58.63 22.99 58.4 22.85 58.12 22.59C57.8 22.3 57.64 22.03 57.48 21.55C57.4 21.31 57.27 21 57.2 20.86C57.03 20.51 56.95 20.18 56.95 19.77C56.95 19.3 57.01 18.98 57.17 18.59C57.25 18.41 57.38 18.07 57.45 17.85C57.66 17.18 57.84 16.94 58.49 16.46C59.22 15.91 59.57 15.8 60.61 15.83C61.54 15.86 61.56 15.87 62.34 16.47C62.64 16.71 62.67 16.75 62.84 17.1C62.94 17.3 63.09 17.57 63.17 17.71C63.36 18 63.48 18.37 63.5 18.77C63.53 19.14 63.48 19.31 63.28 19.47C63.05 19.64 62.82 19.66 61.29 19.63C59.67 19.61 59.07 19.63 58.91 19.75C58.71 19.91 58.65 20.06 58.66 20.43C58.66 20.83 58.71 21.03 58.88 21.28C59.01 21.47 59.08 21.53 59.62 21.89C60.44 22.43 60.54 22.44 61.27 21.91C61.49 21.76 61.71 21.55 61.87 21.36C62.24 20.9 62.6 20.71 62.94 20.77C63.25 20.82 63.43 21.08 63.39 21.45C63.37 21.69 63.12 22.07 62.71 22.5C62.45 22.77 62.36 22.84 61.82 23.12C61.01 23.55 60.62 23.63 60.02 23.5ZM61.48 18.48C61.9 18.18 61.59 17.44 60.96 17.21C60.58 17.08 60 17.1 59.68 17.26C59.43 17.38 59 17.75 58.93 17.91C58.84 18.09 58.87 18.23 59.02 18.38C59.22 18.57 59.41 18.59 60.43 18.58C61.32 18.57 61.35 18.57 61.48 18.48ZM60.29 15.36C59.98 15.27 59.83 14.9 59.98 14.54C60.06 14.35 60.65 13.75 60.84 13.66C61.02 13.59 61.24 13.57 61.45 13.63C61.95 13.77 61.87 14.36 61.26 14.92C60.86 15.29 60.55 15.43 60.29 15.36Z"/><path fill-rule="evenodd" d="M67.13 18.2C64.86 18.18 64.95 18.2 64.8 17.86C64.67 17.56 64.75 17.26 65.02 17.12C65.12 17.06 65.34 17.05 66.82 17.02C67.75 17 69.1 17 69.83 17.02C71.05 17.05 71.18 17.06 71.34 17.14C71.57 17.23 71.66 17.38 71.66 17.59C71.66 17.91 71.49 18.1 71.13 18.16C70.83 18.21 69.38 18.23 67.13 18.2Z"/><path fill-rule="evenodd" d="M75.64 23.47C75.47 23.39 75.45 23.35 75.14 22.74C74.91 22.29 74.8 22 74.75 21.8C74.62 21.2 74.57 21.04 74.37 20.59C74.17 20.17 74.04 19.79 73.98 19.46C73.96 19.38 73.87 19.11 73.78 18.87C73.69 18.62 73.59 18.3 73.55 18.16C73.51 18.03 73.41 17.77 73.31 17.61C73.09 17.23 73 16.91 73 16.52C73 16.23 73.01 16.21 73.11 16.09C73.32 15.88 73.62 15.85 73.91 16.02C74.04 16.1 74.49 16.75 74.62 17.05C74.67 17.14 74.73 17.43 74.77 17.68C74.84 18.09 74.88 18.2 75.07 18.56C75.27 18.96 75.35 19.22 75.42 19.77C75.43 19.87 75.5 20.07 75.57 20.22C75.87 20.84 76.22 20.95 76.45 20.51C76.49 20.41 76.62 20.01 76.73 19.61C76.98 18.72 77.08 18.43 77.34 17.83C77.45 17.57 77.61 17.16 77.68 16.91C77.89 16.15 78.13 15.92 78.66 15.95C78.91 15.96 78.94 15.97 79.04 16.09C79.17 16.23 79.19 16.43 79.1 16.74C79.07 16.85 79.01 17.07 78.98 17.25C78.89 17.7 78.82 17.88 78.61 18.22C78.41 18.54 78.39 18.62 78.29 19.26C78.26 19.52 78.21 19.66 78.05 19.95C77.94 20.17 77.83 20.45 77.77 20.7C77.71 20.92 77.57 21.31 77.46 21.58C77.34 21.84 77.2 22.21 77.14 22.41C77.01 22.84 76.93 23.01 76.74 23.21C76.55 23.42 76.34 23.53 76.05 23.55C75.86 23.56 75.78 23.55 75.64 23.47Z"/><path fill-rule="evenodd" d="M83.43 23.49C83.33 23.45 83.16 23.36 83.05 23.3C82.95 23.23 82.7 23.11 82.5 23.03C82.18 22.91 82.08 22.85 81.76 22.56C81.37 22.21 81.28 22.09 81.17 21.7C81.13 21.57 81.04 21.3 80.95 21.11C80.77 20.69 80.68 20.18 80.68 19.63C80.68 19.01 80.74 18.76 81.02 18.05C81.33 17.26 81.4 17.14 81.69 16.86C81.99 16.59 82.76 16.06 82.99 15.97C83.24 15.88 84.39 15.8 84.79 15.86C85.27 15.93 85.62 16.13 86.22 16.69C86.41 16.87 86.5 17 86.62 17.24C86.87 17.77 86.97 18.07 87.04 18.43C87.15 19.06 87.05 19.39 86.7 19.54C86.46 19.65 85.88 19.67 84.88 19.61C84.29 19.58 83.96 19.57 83.55 19.61C82.77 19.67 82.61 19.71 82.43 19.88C82.3 20.01 82.29 20.05 82.29 20.23C82.29 20.48 82.52 21.16 82.7 21.43C82.83 21.64 83.3 21.99 83.73 22.18C84.01 22.32 84.33 22.32 84.6 22.2C84.81 22.11 85.32 21.61 85.6 21.24C85.81 20.96 86.09 20.81 86.43 20.81C86.69 20.8 86.83 20.89 86.95 21.1C87.05 21.3 87.02 21.55 86.82 21.93C86.69 22.2 86.61 22.32 86.32 22.58C86.02 22.86 85.91 22.94 85.49 23.14C84.74 23.5 84.64 23.53 84.1 23.54C83.71 23.55 83.6 23.55 83.43 23.49ZM85.02 18.49C85.16 18.43 85.29 18.25 85.32 18.09C85.37 17.82 84.98 17.34 84.58 17.2C84.44 17.15 84.25 17.13 83.96 17.13C83.46 17.13 83.24 17.21 82.97 17.5C82.62 17.87 82.55 18.18 82.74 18.41C82.89 18.57 82.98 18.57 84.04 18.56C84.69 18.55 84.95 18.54 85.02 18.49Z"/><path fill-rule="evenodd" d="M90.02 23.26C89.88 23.2 89.7 22.98 89.64 22.78C89.58 22.58 89.57 22.28 89.57 19.53C89.57 17.24 89.59 16.46 89.62 16.34C89.72 16.02 90.05 15.85 90.38 15.94C90.61 16 90.75 16.16 90.81 16.44C90.87 16.74 90.98 16.98 91.07 17.01C91.18 17.04 91.3 16.98 91.5 16.82C91.6 16.74 91.79 16.61 91.93 16.54C92.08 16.45 92.33 16.3 92.5 16.18C92.84 15.95 92.96 15.91 93.43 15.88C93.71 15.85 93.79 15.86 93.95 15.93C94.2 16.04 94.3 16.26 94.28 16.62C94.25 17.05 94.05 17.21 93.43 17.32C93.03 17.39 92.5 17.59 92.2 17.78C91.95 17.94 91.56 18.43 91.26 18.98C90.83 19.75 90.87 19.55 90.85 21.2L90.82 22.64L90.71 22.86C90.64 23.01 90.56 23.12 90.47 23.17C90.33 23.25 90.12 23.3 90.02 23.26Z"/><path fill-rule="evenodd" d="M100.46 23.52C100.36 23.5 100.08 23.38 99.84 23.26C99.43 23.06 99.35 23 99.01 22.66C98.8 22.46 98.61 22.23 98.57 22.16C98.44 21.91 98.42 21.63 98.41 19.63C98.41 17.69 98.4 17.63 98.32 17.45C98.2 17.19 98.09 17.14 97.47 17.11C97.19 17.09 96.89 17.06 96.8 17.04C96.47 16.95 96.28 16.67 96.36 16.4C96.46 16.04 96.64 15.95 97.4 15.88C98.35 15.77 98.36 15.77 98.39 14.7C98.41 13.92 98.44 13.82 98.62 13.65C98.75 13.54 99.18 13.52 99.37 13.62C99.62 13.76 99.65 13.87 99.69 14.68C99.73 15.51 99.76 15.61 100 15.74C100.15 15.82 100.23 15.84 100.89 15.86C101.71 15.89 101.91 15.94 102.07 16.18C102.18 16.36 102.16 16.71 102.02 16.86C101.82 17.07 101.75 17.09 100.9 17.11C100.03 17.13 100 17.14 99.81 17.42C99.69 17.6 99.67 17.89 99.69 19.71C99.7 21.23 99.7 21.32 99.78 21.49C99.88 21.69 100.3 22.11 100.54 22.23C100.77 22.34 101.15 22.33 101.5 22.2C102.21 21.94 102.17 21.95 102.32 22.01C102.67 22.16 102.66 22.79 102.29 23.16C102.12 23.33 101.94 23.43 101.66 23.48C101.33 23.54 100.66 23.56 100.46 23.52Z"/></svg>';

/* ---- data.js ---- */
/* Master lists and records of the desk. They start empty and are filled from the server (live.js).
   The names and shapes are those of the approved preview, so the screen code is the same code. */
const TRADES=[],TX={},ETYPES=[],ETX={},PRESETS=[],EXTRAS=[],DEFAULT_TRADES=[],DTYPES=[],PH={};
function seed(){return {set:{approval:true,clientConfirm:true,lim:{open:2,q:1,bill:3,stuck:7,remind:2},sending:false,number:''},staff:[],agencies:[],projects:[],drawings:[],visits:[],points:[],bills:[],wa:[],
 features:{},mytasks:[],today:[],company:'',prefix:'/odoo',admin:false,seq:{lid:0,did:0,ptid:0,bid:0,vid:0,pid:0,q:0}}}

/* ---- core.js ---- */
/* Core: helpers, icons, store, the project picture and the operations every screen calls. */
let BASE=Date.UTC(2026,10,18);const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],DOW=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const MONF=['January','February','March','April','May','June','July','August','September','October','November','December'];
const dt=o=>new Date(BASE+o*864e5);
const fd=o=>{const d=dt(o);return d.getUTCDate()+' '+MON[d.getUTCMonth()]};
const fdw=o=>DOW[dt(o).getUTCDay()]+' '+fd(o);
const dueW=o=>o==null?'no date':o===0?'today':o===1?'tomorrow':o===-1?'yesterday':o>1&&o<7?DOW[dt(o).getUTCDay()]:fd(o);
const days=n=>n<=0?'today':n===1?'1 day':n+' days';
/* a date typed the short way, day month year: "25 11 26", "25/11", "251126" → days from today; null when it is not a date */
const parseDMY=s=>{s=String(s||'').trim();const m=s.match(/^(\d{1,2})[\s\/.\-]+(\d{1,2})(?:[\s\/.\-]+(\d{2}|\d{4}))?$/)||s.match(/^(\d{2})(\d{2})(\d{2}|\d{4})?$/);if(!m)return null;
 let y=m[3]?+m[3]:dt(0).getUTCFullYear();if(y<100)y+=2000;const d=Date.UTC(y,+m[2]-1,+m[1]),c=new Date(d);if(c.getUTCDate()!==+m[1]||c.getUTCMonth()!==+m[2]-1)return null;return Math.round((d-BASE)/864e5)};
const fdmy=o=>{const d=dt(o),z=n=>String(n).padStart(2,'0');return z(d.getUTCDate())+' '+z(d.getUTCMonth()+1)+' '+String(d.getUTCFullYear()).slice(2)};
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Math.round(n||0).toLocaleString('en-IN');
const plural=(n,w,pl)=>n+' '+(n===1?w:(pl||w+'s'));
let NOW='10:42 am';

const IC={vcam:'<path d="M3 7.5A1.5 1.5 0 0 1 4.5 6h9A1.5 1.5 0 0 1 15 7.5v9a1.5 1.5 0 0 1-1.5 1.5h-9A1.5 1.5 0 0 1 3 16.5z"/><path d="m15 10.5 5.2-3a.5.5 0 0 1 .8.4v8.2a.5.5 0 0 1-.8.4l-5.2-3z"/>',home:'<path d="m3 11 9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',folder:'<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>',
 dwg:'<path d="M3 21 14 3l3 5-8 13z"/><path d="M9 21h12M7 14h6"/>',mom:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 2h6v4H9zM9 11h6M9 15h4"/>',
 bill:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',review:'<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',setup:'<path d="M4 6h10M18 6h2M4 12h3M11 12h9M4 18h12M20 18h0"/><circle cx="16" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
 check:'<path d="m5 12 5 5 9-10"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',plus:'<path d="M12 5v14M5 12h14"/>',chev:'<path d="m9 6 6 6-6 6"/>',back:'<path d="m15 6-6 6 6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',
 send:'<path d="m21 3-9 18-3-8-8-3z"/>',wa:'<path d="M4 20l1.4-4.2A8 8 0 1 1 8.3 18.6z"/><path d="M9 9c.4 2.4 2.6 4.6 5 5l1.2-1.3 1.8.9-.5 1.6c-3.6.4-8.3-4-8-8.2l1.6-.4.8 1.8z" stroke-width="1.2"/>',
 cam:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',alert:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h0"/>',
 pause:'<path d="M9 5v14M15 5v14"/>',play:'<path d="M7 4v16l13-8z"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
 file:'<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4M9 13h6M9 17h6"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 21a7 7 0 0 1 14 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6 6 0 0 1 4 6.5"/>',
 bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6 3 8 3 8H3s3-2 3-8M10 21h4"/>',phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
 link:'<path d="M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',grid:'<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
 more:'<circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
 off:'<path d="M3 3l18 18M8.5 16.5a5 5 0 0 1 7 0M5 13a10 10 0 0 1 3-2M19 13a10 10 0 0 0-5-2.7M2 9a15 15 0 0 1 4-2.6M22 9a15 15 0 0 0-9-3.9M12 20h0"/>',
 rupee:'<path d="M7 4h10M7 9h10M7 14l8 7M7 14h3a5 5 0 0 0 0-10"/>',globe:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',edit:'<path d="M4 20h4L20 8l-4-4L4 16z"/>',
 pin:'<path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',flag:'<path d="M5 22V4h12l-2 4 2 4H5"/>',refresh:'<path d="M20 12a8 8 0 1 1-2.500-5.800L20 8M20 3v5h-5"/>',
 list:'<path d="M8 6h12M8 12h12M8 18h12M4 6h0M4 12h0M4 18h0"/>',out:'<path d="M10 4H5v16h5M15 8l4 4-4 4M19 12H9"/>',star:'<path d="m12 3 2.700 5.700 6.300.800-4.600 4.300 1.200 6.200L12 17l-5.600 3 1.200-6.200L3 9.500l6.300-.800z"/>',
 hand:'<path d="M8 12V5a1.500 1.500 0 0 1 3 0v6M11 10V4a1.500 1.500 0 0 1 3 0v6M14 10V6a1.500 1.500 0 0 1 3 0v8a7 7 0 0 1-7 7c-3 0-4.500-1.500-6-4l-2-3.500a1.500 1.500 0 0 1 2.500-1.500L8 14"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7h0"/>',layers:'<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>',tool:'<path d="M14 6a4 4 0 0 0 5 5l-9 9a2 2 0 0 1-3-3z"/><path d="M14 6l3-3 4 4-3 3"/>'};
IC.sun='<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.900 4.900l1.400 1.400M17.700 17.700l1.400 1.400M2 12h2M20 12h2M4.900 19.100l1.400-1.400M17.700 6.300l1.400-1.400"/>';IC.moon='<path d="M20 14.500A8 8 0 1 1 9.500 4a6.500 6.500 0 0 0 10.500 10.500z"/>';
IC.chat='<path d="M4 5h16v11H10l-5 4v-4H4z"/><path d="M8 9h8M8 12.500h5"/>';IC.cal='<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>';
const ic=(n,c)=>`<svg class="i ${c||''}" viewBox="0 0 24 24" aria-hidden="true">${IC[n]||IC.info}</svg>`;

/* ---------- store ---------- */
let DB=seed();
const newDev=(id,phone)=>({id,phone,f:{},sheet:null,sec:'today',pid:1,ptab:'picture',nt:'revert',stack:[{s:'today'}],signed:false});
const UI={theme:'light',pal:'emerald',jump:0,view:'desk',user:'s3',agency:'a5',clientPid:1,lang:{agency:'gu',client:'en'},offline:false,outbox:[],linkMode:false,panel:null,guide:0,
 devs:{desk:newDev('desk',false),staff:newDev('staff',true),agency:newDev('agency',true),client:newDev('client',true),wa:newDev('wa',true)}};
UI.devs.agency.stack=[{s:'home'}];UI.devs.client.stack=[{s:'home'}];UI.devs.wa.chat=null;

const pOf=id=>DB.projects.find(p=>p.id==id);
const stf=id=>DB.staff.find(s=>s.id===id)||{n:'Office',roles:[]};
const agOf=id=>DB.agencies.find(a=>a.id===id);
const agN=id=>(agOf(id)||{n:'Undecided'}).n;
const me=()=>stf(UI.user);
const has=(u,r)=>u.roles.includes(r);
const isOwner=()=>has(me(),'owner');
const isPrincipal=()=>has(me(),'principal')||has(me(),'owner');
/* Access: what a person may do, one tick each (the office ticks them per person; a role brings its usual ones).
   The server sends each person's ticks as acc; the preview's invented staff take their roles' usual ones. */
const ACCK=[['allprojects','Every project'],['projects','Set up projects'],['grid','Work grid'],['drawings','Drawings'],['approve','Approve drawings'],['mom','MOM and points'],['agencies','Agencies'],['bills','Bills'],['money','Amounts and payments'],['setup','Setup'],['whatsapp','WhatsApp']];
const ACCROLE={owner:ACCK.map(x=>x[0]),principal:['allprojects','projects','grid','drawings','approve','mom','agencies','bills','money','setup'],designer:['grid','drawings','mom'],coordinator:['grid','drawings','mom','agencies']};
const accOf=u=>u&&u.acc?u.acc:[...new Set(((u&&u.roles)||[]).flatMap(r=>ACCROLE[r]||[]))];
const can=k=>accOf(me()).includes(k);
/* who may change the drawing sets and the agencies: "Setup" or "Set up projects" */
const canMasters=()=>can('setup')||can('projects');
/* a new room or zone type (New Project › Site): the principal consultant, a coordinator or an administrator (15 Dec 2026) */
const canRoomTypes=()=>{const u=me();return !!(u&&['owner','principal','coordinator'].some(r=>has(u,r)))||!!DB.admin};
/* the greeting follows the clock: morning till 12, afternoon till 5 pm, then evening */
const greet=()=>{const h=new Date().getHours();return h<12?'Good morning':h<17?'Good afternoon':'Good evening'};
const canStorage=()=>{const u=me();return !!(u&&(has(u,'owner')||has(u,'principal')))||!!DB.admin};
const canSec=s=>s==='bills'?can('bills')||can('money'):s==='setup'?can('setup')||can('projects')||can('agencies'):s==='storage'?canStorage():true;
/* Storage (30 Nov 2026): what each site's files take. Kept apart from DB, which a refresh replaces; the desk fills it from the server */
const STORE={sum:null,files:{}};let STORE_LOAD=null;
const STK=[['photo','Photos'],['video','Videos'],['voice','Voice notes'],['drawing','Drawings'],['bill','Bills'],['file','Other files']];
const mb=n=>n>=1048576?(n/1048576).toFixed(n>=104857600?0:1)+' MB':Math.max(1,Math.round((n||0)/1024))+' KB';
const planOf=(p,t)=>p.plan.find(x=>x.t===t);
const lineAg=(p,l)=>l.ag||(planOf(p,l.t)||{}).ag||null;
const entN=(p,id)=>(p.ents.find(e=>e.id===id)||{n:''}).n;
const dOf=id=>DB.drawings.find(d=>d.id===id);
const sheetNo=d=>d.code+'-'+String(d.no).padStart(2,'0');
const cur=d=>d.revs[d.revs.length-1];
const ptOf=id=>DB.points.find(x=>x.id===id);
/* photos: the preview draws a placeholder; the desk and the app show the real one (they replace these two) */
let phOf=(kind,x,after)=>`<span class="ph ${after?'aft':''}"></span>`;
/* the photo just taken for a field, as an address the page can show; the desk and the app give the real one */
let pickedImg=k=>'';
/* the file chosen for a button, as it shows on the button; the desk and the app draw a video their own way */
let pickedTag=k=>`<img alt="" src="${pickedImg(k)}">`;
let pickedVid=k=>false;
let ptPhoto=(x,after)=>`<span class="ph full ${after?'aft':''}"></span>`;
/* questions on drawings nobody has answered yet, on the projects I see */
const openQs=()=>{const ps=myProjects().map(p=>p.id);return DB.drawings.filter(d=>ps.includes(d.pid)).reduce((n,d)=>n+d.q.filter(q=>!q.ans).length,0)};
const myPids=()=>myProjects().map(p=>p.id);
/* The conversations about drawings: one thread per drawing and asker (an agency, or the client). Those with a question
   waiting come first, the longest wait on top; then the others, the latest word first. */
function qThreads(pids){const out=[];DB.drawings.filter(d=>pids.includes(d.pid)).forEach(d=>{const by={};d.q.forEach(q=>{(by[q.by]=by[q.by]||[]).push(q)});
  Object.keys(by).forEach(k=>{const qs=by[k],open=qs.filter(q=>!q.ans);out.push({id:d.id+'|'+k,d,by:k,qs,open:open.length,since:open.length?open[0].on:null,
   lastOn:Math.max(...qs.map(q=>q.ansOn!=null?q.ansOn:q.on)),lastTs:Math.max(...qs.map(q=>q.ansTs||q.ts||0))})})});
 return out.sort((a,b)=>(b.open>0)-(a.open>0)||(a.open?a.since-b.since:0)||b.lastOn-a.lastOn||b.lastTs-a.lastTs)}
const thOf=id=>qThreads(DB.projects.map(p=>p.id)).find(t=>t.id===id);
const thName=t=>t.by==='client'?(pOf(t.d.pid).client.n||'Client'):agN(t.by);
/* a thread as it was said: each question, each answer, and what the office wrote in between. One answer given to
   several questions at once shows once, after the last of them. */
function thMsgs(t){const m=[];t.qs.forEach((q,i)=>{if(q.text||q.photo)m.push({k:'in',q,text:q.text,on:q.on,at:q.at||'',ts:q.ts||0,i});
  if(q.ans){const same=t.qs.slice(i+1).some(x=>x.ans===q.ans&&x.ansBy===q.ansBy&&q.ansTs!=null&&x.ansTs!=null&&Math.abs(x.ansTs-q.ansTs)<=120);
   if(!same)m.push({k:'out',q,text:q.ans,on:q.ansOn,at:q.ansAt||'',ts:q.ansTs||q.ts||0,i})}});
 return m.sort((a,b)=>(a.ts-b.ts)||(a.i-b.i)||((a.k==='out')-(b.k==='out')))}
/* my notifications that I have not looked at yet */
const newNotes=()=>(DB.notes||[]).filter(n=>!n.seen).length;
const billOf=id=>DB.bills.find(b=>b.id===id);
const visOf=id=>DB.visits.find(v=>v.id===id);
const paid=b=>b.pay.reduce((s,x)=>s+x.amount,0);
const roleLabel=u=>u.roles.map(r=>({owner:'Owner',principal:'Principal',designer:'Designer',coordinator:'Coordinator'}[r])).join(' · ');
const partyName=(p,x)=>x.kind==='agency'?agN(x.party):x.kind==='client'?p.client.n||'Client':x.kind==='staff'?stf(x.party).n:x.party;
const partyKey=x=>x.kind==='agency'?x.party:x.kind==='client'?'client':x.kind==='staff'?x.party:'v:'+x.party;
/* who may see a project: owners and the principal see all; others by team; a project not yet onboarded stays visible as today */
let canSee=(u,p)=>has(u,'owner')||has(u,'principal')||!p.onb||p.designers.includes(u.id)||p.coords.includes(u.id);
const myProjects=()=>DB.projects.filter(p=>canSee(me(),p)&&!p.done);
/* sites marked completed (owner's request, 30 Nov 2026): off every list, found with the Completed filter */
const doneProjects=()=>DB.projects.filter(p=>canSee(me(),p)&&p.done);
let agProjects=a=>DB.projects.filter(p=>p.onb&&p.plan.some(x=>x.ag===a)||p.lines.some(l=>l.ag===a));

const LS={ns:['Not started','ns'],wait:['Waiting','wait'],work:['Working','work'],done:['Done','done']};
const DS={to_draw:['To draw','plain'],in_progress:['In progress','work'],awaiting:['Awaiting approval','wait'],approved:['Approved · to release','gold'],released:['Released','ok']};
const BS={asked:['Asked','plain'],submitted:['Submitted','work'],returned:['Returned','bad'],accepted:['Accepted','gold'],part_paid:['Part paid','wait'],paid:['Paid','ok']};
const STATUS={ok:['On track','ok'],attention:['Needs attention','wait'],stuck:['Stuck','bad']};
const CAUSE={drawing:'a drawing',client:'the client',trade:'another trade',material:'material',other:'another cause'};

/* ---------- the project picture: computed on reading, nothing stored (phase1_adoption §5.10, §7.1) ---------- */
function waitText(p,l){if(l.cause==='drawing'){const d=dOf(l.ref);return d?sheetNo(d)+' '+d.title:'a drawing'}
 if(l.cause==='client'){const d=dOf(l.ref),x=ptOf(l.ref);return 'client: '+(d?'approve '+d.title:x?x.text:'a decision')}
 if(l.cause==='trade')return (TX[l.ref]||{n:'another trade'}).n+(planOf(p,l.ref)&&planOf(p,l.ref).ag?' ('+agN(planOf(p,l.ref).ag)+')':'');
 return (l.cause==='material'?'material':'other')+(l.note?': '+l.note:'')}
function picture(p){
 const lim=DB.set.lim,L=p.lines,dws=DB.drawings.filter(d=>d.pid===p.id),rel=dws.filter(d=>d.st==='released');
 const pts=DB.points.filter(x=>x.pid===p.id),bills=DB.bills.filter(b=>b.pid===p.id),office=[...p.coords];
 const B=[],lineLabel=l=>entN(p,l.e)+' · '+TX[l.t].n;
 const push=b=>B.push(b);
 /* B1 a trade is undecided past its decide-by date */
 p.plan.filter(x=>!x.ag&&x.by!=null&&x.by<0).forEach(x=>push({k:'B1',crit:true,text:TX[x.t].n+' agency undecided',holds:plural(L.filter(l=>l.t===x.t).length,'work line'),actor:p.coords.map(s=>stf(s).n).join(', ')||'Coordinator',who:p.coords,age:-x.by,act:['assign',p.id+'|'+x.t,'Assign']}));
 /* B2 a work line waits for a drawing · B3 a required drawing is past its due date and not released */
 dws.filter(d=>d.st!=='released').forEach(d=>{const w=L.filter(l=>l.st==='wait'&&l.cause==='drawing'&&l.ref===d.id);if(!w.length&&d.due>=0)return;
  const age=Math.max(-d.due,...w.map(l=>l.since||0),0),appr=d.st==='awaiting',ag=d.t&&planOf(p,d.t)&&planOf(p,d.t).ag;
  push({k:w.length?'B2':'B3',text:sheetNo(d)+' '+d.title+' not released',holds:w.length?plural(w.length,'work line')+' waiting'+(ag?' · '+agN(ag):''):'lines of '+(d.t?TX[d.t].n:'all trades'),
   actor:appr?stf(p.principal).n+' (approve)':stf(d.ds).n,who:[appr?p.principal:d.ds],age,act:appr?['approve',d.id,'Approve']:d.st==='approved'?['release',d.id,'Release']:['dwg',d.id,'Open']})});
 /* B4 a client item is open past its date */
 rel.forEach(d=>{const r=cur(d);if(r.client&&r.client.dec==='pending'&&-r.relOn>=2){const w=L.filter(l=>l.st==='wait'&&l.cause==='client'&&l.ref===d.id);
  push({k:'B4',text:'Client: approve '+d.title+' rev '+r.n,holds:w.length?w.map(lineLabel).join(', '):'the drawings that follow it',actor:p.client.n||'Client',who:p.coords,age:-r.relOn,act:['remind','client|'+p.id+'|Please have a look at '+d.title+' and give your go-ahead.','Remind']})}});
 pts.filter(x=>x.kind==='client'&&x.st==='open'&&x.confirmed&&x.due<0).forEach(x=>push({k:'B4',text:'Client: '+x.text,holds:entN(p,x.e)||'the site',actor:p.client.n||'Client',who:p.coords,age:-x.due,act:['remind','client|'+p.id+'|'+x.text,'Remind']}));
 /* B5 waits for another trade · B6 waits for material or another cause */
 L.filter(l=>l.st==='wait'&&['trade','material','other'].includes(l.cause)).forEach(l=>{const tr=l.cause==='trade',ag=tr&&planOf(p,l.ref)&&planOf(p,l.ref).ag;
  push({k:tr?'B5':'B6',text:lineLabel(l)+' waits for '+waitText(p,l),holds:'this line',actor:tr?(ag?agN(ag):TX[l.ref].n):p.coords.map(s=>stf(s).n)[0]||'Coordinator',who:p.coords,age:l.since||0,act:tr&&ag?['remind',ag+'|'+p.id+'|'+entN(p,l.e)+': '+TX[l.t].n+' is waiting for your work.','Remind']:['cell',p.id+'|'+l.id,'Open']})});
 /* B7 a MOM point is past its due date */
 pts.filter(x=>x.kind!=='client'&&x.st==='open'&&x.due<0).forEach(x=>push({k:'B7',text:partyName(p,x)+': point '+x.n+' past its date',sub:x.text,holds:(entN(p,x.e)||'the site')+(x.t?' · '+TX[x.t].n:''),actor:partyName(p,x),who:p.coords,age:-x.due,
  act:x.kind==='agency'?['remind',x.party+'|'+p.id+'|Point '+x.n+': '+x.text,'Remind']:['closept',x.id,'Close']}));
 /* B8 a released drawing is not opened by an agency after N days */
 rel.forEach(d=>cur(d).rc.filter(r=>r.to!=='client'&&r.opened==null&&-r.sent>=lim.open).forEach(r=>push({k:'B8',text:agN(r.to)+' has not opened '+sheetNo(d)+' '+d.title,holds:'its '+(d.t?TX[d.t].n:'')+' lines',actor:(stf(p.coords[0]).n)+' (chase)',who:p.coords,age:-r.sent,act:['remind',r.to+'|'+p.id+'|Please open '+sheetNo(d)+' '+d.title+'.','Remind']})));
 /* B9 a question on a drawing is unanswered after N working days */
 dws.forEach(d=>d.q.filter(q=>!q.ans&&-q.on>lim.q-1&&-q.on>=lim.q).forEach(q=>push({k:'B9',text:'Question on '+sheetNo(d)+' unanswered',sub:'“'+q.text+'” · '+q.byName,holds:q.by==='client'?'the client':agN(q.by)+'’s lines',actor:stf(d.ds).n,who:[d.ds],age:-q.on,act:['dwg',d.id,'Answer']})));
 /* B10 a bill is submitted and not reviewed after N days */
 bills.filter(b=>b.st==='submitted'&&-b.subOn>=lim.bill).forEach(b=>push({k:'B10',text:'Bill from '+agN(b.ag)+' not reviewed',holds:b.what,actor:'Office',who:office,age:-b.subOn,act:['bill',b.id,'Review']}));
 B.sort((a,b)=>(b.crit?999:b.age)-(a.crit?999:a.age));

 const N={revert:[],agencies:[],client:[]},R=o=>N.revert.push(Object.assign({pid:p.id},o));
 dws.forEach(d=>{const w=L.filter(l=>l.st==='wait'&&l.cause==='drawing'&&l.ref===d.id),ag=d.t&&planOf(p,d.t)&&planOf(p,d.t).ag,wt=w.length?(ag?agN(ag):plural(w.length,'line'))+' waiting · '+days(Math.max(...w.map(l=>l.since||0))):'';
  if(d.st==='to_draw'||d.st==='in_progress'){const ch=d.revs.length>1;R({sec:ch?'change':'draw',who:[d.ds],whoN:stf(d.ds).n,text:(ch?'Revise ':'Draw and send ')+sheetNo(d)+' '+d.title,sub:'due '+dueW(d.due)+(ch?' · client asked for a change':''),warn:wt,late:d.due<0,act:['dwg',d.id,'Open']})}
  if(d.st==='awaiting')R({sec:'approve',who:[p.principal],whoN:stf(p.principal).n,text:'Approve '+sheetNo(d)+' '+d.title+' rev '+cur(d).n,sub:'sent by '+stf(cur(d).sentBy).n+' · '+(cur(d).sentOn===0?'today':fd(cur(d).sentOn)),warn:wt,act:['approve',d.id,'Approve']});
  if(d.st==='approved')R({sec:'release',who:[d.ds,p.principal],whoN:stf(d.ds).n,text:'Release '+sheetNo(d)+' '+d.title+' rev '+cur(d).n,sub:'approved by '+stf(cur(d).apprBy).n,warn:wt,act:['release',d.id,'Release']});
  d.q.filter(q=>!q.ans).forEach(q=>R({sec:'question',who:[d.ds],whoN:stf(d.ds).n,text:'Answer on '+sheetNo(d)+' '+d.title,sub:'“'+q.text+'” · '+q.byName+(q.photo?' · photo':''),late:-q.on>=lim.q,act:['dwg',d.id,'Answer']}))});
 p.plan.filter(x=>!x.ag).forEach(x=>R({sec:'decide',who:p.coords,whoN:p.coords.map(s=>stf(s).n)[0]||'Coordinator',text:'Decide the '+TX[x.t].n.toLowerCase()+' agency',sub:x.by!=null?'decide by '+fd(x.by)+' · holds '+plural(L.filter(l=>l.t===x.t).length,'line'):'',late:x.by!=null&&x.by<0,act:['assign',p.id+'|'+x.t,'Assign']}));
 bills.filter(b=>b.st==='submitted').forEach(b=>R({sec:'bill',who:office,whoN:'Office',text:'Review the bill from '+agN(b.ag),sub:b.what+' · submitted '+fd(b.subOn),late:-b.subOn>=lim.bill,act:['bill',b.id,'Review']}));
 pts.filter(x=>x.st==='open'&&x.rev==='check').forEach(x=>R({sec:'check',who:[...new Set([x.by,...p.coords])],whoN:'Office',text:'Check point '+x.n+': '+partyName(p,x)+' marked it done',sub:x.text,act:['ptview',x.id,'Check']}));
 pts.filter(x=>x.kind==='client'&&x.st==='open'&&!x.confirmed).forEach(x=>R({sec:'confirm',who:office,whoN:'Office',text:'Confirm client point '+x.n+' before the client sees it',sub:x.text,act:['confirmpt',x.id,'Confirm']}));
 pts.filter(x=>x.kind==='staff'&&x.st==='open').forEach(x=>R({sec:'point',who:[x.party],whoN:stf(x.party).n,text:x.text,sub:'point '+x.n+' · by '+dueW(x.due),late:x.due<0,act:['closept',x.id,'Close']}));
 rel.forEach(d=>cur(d).rc.filter(r=>r.to!=='client'&&r.opened==null&&-r.sent>=lim.open).forEach(r=>R({sec:'chase',who:p.coords,whoN:p.coords.map(s=>stf(s).n)[0]||'Coordinator',text:'Chase '+agN(r.to)+' to open '+sheetNo(d),sub:'released '+days(-r.sent)+' ago, not opened',late:true,act:['remind',r.to+'|'+p.id+'|Please open '+sheetNo(d)+' '+d.title+'.','Remind']})));
 [...new Set(p.plan.filter(x=>x.ag).map(x=>x.ag))].forEach(a=>{const ls=L.filter(l=>lineAg(p,l)===a),op=pts.filter(x=>x.kind==='agency'&&x.party===a&&x.st==='open'),od=op.filter(x=>x.due<0).length,c=s=>ls.filter(l=>l.st===s).length;
  const un=rel.filter(d=>cur(d).rc.some(r=>r.to===a&&r.opened==null)),w=ls.find(l=>l.st==='wait'),nx=op.slice().sort((x,y)=>x.due-y.due)[0];
  N.agencies.push({ag:a,name:agN(a),trades:p.plan.filter(x=>x.ag===a).map(x=>TX[x.t].n).join(', '),pts:op.length,od,lines:ls.length,done:c('done'),work:c('work'),wait:c('wait'),
   sub:un.length?'has not opened '+un.map(sheetNo).join(', '):w?'waiting for '+waitText(p,w):nx?'next: '+nx.text+', by '+dueW(nx.due):c('work')?plural(c('work'),'line')+' in hand':'',unopened:un.length,
   rem:un.length?'Please open '+un.map(d=>sheetNo(d)+' '+d.title).join(', ')+'.':nx?'Point '+nx.n+': '+nx.text+' (by '+dueW(nx.due)+')':'Please share where the work stands at '+p.name+'.'})});
 rel.forEach(d=>{const r=cur(d);if(r.client&&r.client.dec==='pending')N.client.push({text:'Approve '+d.title+' rev '+r.n,sub:'sent '+days(-r.relOn)+' ago',late:-r.relOn>=2,rem:'Please have a look at '+d.title+' and give your go-ahead.',dwg:d.id})});
 pts.filter(x=>x.kind==='client'&&x.st==='open'&&x.confirmed).forEach(x=>N.client.push({text:x.text,sub:'by '+dueW(x.due),late:x.due<0,rem:x.text,pt:x.id}));

 const apply=L.length,done=L.filter(l=>l.st==='done').length,working=L.filter(l=>l.st==='work').length,waiting=L.filter(l=>l.st==='wait').length;
 const closed=pts.filter(x=>x.st==='closed').length,open=pts.filter(x=>x.st==='open'),tradesWithRel=new Set(rel.map(d=>d.t));
 const noDwg=L.filter(l=>l.st==='work'&&dws.some(d=>d.t===l.t)&&!tradesWithRel.has(l.t));
 const status=!p.onb?'ok':B.some(b=>b.crit||b.age>=lim.stuck)?'stuck':B.length?'attention':'ok';
 return {progress:{ag:[p.plan.filter(x=>x.ag).length,p.plan.length],dr:[rel.length,dws.length],wk:[done,apply,working,waiting],pt:[closed,pts.length,open.length,open.filter(x=>x.due<0).length]},
  week:{rel:rel.filter(d=>cur(d).relOn>-7).length,started:L.filter(l=>l.startOn!=null&&l.startOn>-7).length,done:L.filter(l=>l.doneOn!=null&&l.doneOn>-7).length,closed:pts.filter(x=>x.st==='closed'&&x.closedOn>-7).length},
  blockers:B,next:N,status,noDwg};
}
/* Today: the same items, filtered to the signed-in person, across projects */
function todayFor(u){const out=[];DB.projects.filter(p=>p.onb&&canSee(u,p)).forEach(p=>{const pic=picture(p);
  pic.next.revert.forEach(n=>{if(n.who.includes(u.id)||(n.whoN==='Office'&&has(u,'owner')))out.push(Object.assign({p},n))});
  if(p.coords.includes(u.id))pic.next.client.filter(n=>n.late).forEach(n=>out.push({p,pid:p.id,sec:'client',text:'Chase '+(p.client.n||'the client')+': '+n.text,sub:n.sub,late:true,act:['remind','client|'+p.id+'|'+n.rem,'Remind']}))});
 return out}
const SECC={approve:'brz',draw:'work',change:'wait',release:'ok',question:'work',decide:'bad',confirm:'wait',check:'brz',bill:'brz',chase:'ok',client:'work',point:'brz'};
const SECS=[['approve','To approve','check'],['draw','To draw','dwg'],['change','Change asked','edit'],['release','To release','send'],['question','Questions','info'],['decide','Agencies to decide','users'],['confirm','Client points to confirm','eye'],['check','Points to check','cam'],['bill','Bills to review','bill'],['chase','To chase','wa'],['client','Waiting on a client','user'],['point','My open points','mom']];

/* ---------- messages (rvt.notify): only this function sends ---------- */
const TPL={
 drawing_released:{en:'New drawing · {site}: {sheet} {title} · rev {rev}. Tap the link to open.',gu:'નવું ડ્રોઇંગ · {site}: {sheet} {title} · રિવિઝન {rev}. ખોલવા માટે લિંક દબાવો.',hi:'नई ड्रॉइंग · {site}: {sheet} {title} · रिविज़न {rev}. खोलने के लिए लिंक दबाएँ।'},
 drawing_client:{en:'{site}: your {title} (rev {rev}) is ready. Please have a look and give your go-ahead.',gu:'{site}: તમારું {title} (રિવિઝન {rev}) તૈયાર છે. કૃપા કરીને જોઈને મંજૂરી આપશો.',hi:'{site}: आपकी {title} (रिविज़न {rev}) तैयार है। कृपया देखकर मंज़ूरी दें।'},
 mom_party_pdf:{en:'MOM · {site} · Visit {no} · {date}: {count} for you. PDF attached.',gu:'મિનિટ્સ · {site} · મુલાકાત {no} · {date}: તમારા માટે {count}. PDF જોડેલ છે.',hi:'MOM · {site} · विज़िट {no} · {date}: आपके लिए {count}. PDF संलग्न है।'},
 client_item:{en:'{site}: we need your go-ahead on “{text}”, by {date}.',gu:'{site}: “{text}” માટે આપની મંજૂરી જોઈએ છે, {date} સુધીમાં.',hi:'{site}: “{text}” के लिए आपकी मंज़ूरी चाहिए, {date} तक।'},
 bill_asked:{en:'Please upload your bill · {site} · {what}.',gu:'કૃપા કરીને તમારું બિલ અપલોડ કરો · {site} · {what}.',hi:'कृपया अपना बिल अपलोड करें · {site} · {what}.'},
 bill_returned:{en:'Your bill for {site} needs a correction: {reason}',gu:'{site} ના બિલમાં સુધારો જોઈએ છે: {reason}',hi:'{site} के बिल में सुधार चाहिए: {reason}'},
 bill_accepted:{en:'Your bill for {site} ({what}) is accepted.',gu:'{site} નું તમારું બિલ ({what}) સ્વીકારાયું છે.',hi:'{site} का आपका बिल ({what}) स्वीकार हो गया है।'},
 bill_paid:{en:'Payment recorded on your bill · {site} · {what}: {state}.',gu:'તમારા બિલ પર ચુકવણી નોંધાઈ · {site} · {what}: {state}.',hi:'आपके बिल पर भुगतान दर्ज हुआ · {site} · {what}: {state}.'},
 invite:{en:'{site}: Revert has added you. Open the app with this number to see your drawings and points.',gu:'{site}: Revert એ તમને ઉમેર્યા છે. તમારા ડ્રોઇંગ અને મુદ્દા જોવા આ નંબરથી એપ ખોલો.',hi:'{site}: Revert ने आपको जोड़ा है। अपनी ड्रॉइंग और बिंदु देखने के लिए इस नंबर से ऐप खोलें।'},
 remind:{en:'Reminder · {site}: {text}',gu:'યાદ અપાવવા · {site}: {text}',hi:'याद दिलाने के लिए · {site}: {text}'},
 otp:{en:'{code} is your Revert sign-in code. It is valid for 10 minutes.',gu:'{code} તમારો Revert સાઇન-ઇન કોડ છે. 10 મિનિટ માટે માન્ય.',hi:'{code} आपका Revert साइन-इन कोड है। 10 मिनट के लिए मान्य।'}};
function notify(ev,to,vars,doc){ /* to: agency id | 'client:<pid>' */
 let name,ph,lang='en';
 if(String(to).startsWith('client:')){const p=pOf(to.split(':')[1]),c=p.client.contacts[0];name=c.n;ph=c.ph;lang=UI.lang.client==='gu'?'gu':'en'}
 else{const a=agOf(to);if(!a)return;name=a.n;ph=a.people[0].ph;lang=a.lang}
 const t=(TPL[ev]||{})[lang]||(TPL[ev]||{}).en||'{text}';
 DB.wa.unshift({to,name,ph,text:t.replace(/\{(\w+)\}/g,(m,k)=>vars[k]!=null?vars[k]:''),doc:doc||null,on:0,at:NOW,ev,held:!DB.set.sending,fresh:true});
 if(DB.set.sending){const tx=DB.wa[0].text;if(to===UI.agency&&UI.devs.agency.signed)push('agency','Revert Architects',tx);if(String(to)==='client:'+UI.clientPid&&(UI.devs.client.signed||UI.linkMode))push('client','Revert Architects',tx)}
}
/* push: the same events also reach the phone as a notification (FCM in the app) */
function push(id,title,text){const d=UI.devs[id];d.push={t:title,x:text};clearTimeout(d.pt);d.pt=setTimeout(()=>{d.push=null;document.querySelectorAll('.dv-'+id+' .pushb').forEach(e=>e.remove())},4200)}
function pushStaff(text,who){if(UI.devs.staff.signed&&(who.includes(UI.user)||isOwner()))push('staff','Revert',text)}

/* ---------- operations (each one maps to a model method in the plan) ---------- */
const OP={
 /* the conversation on a point: a line, a photo or a voice note */
 pointSay(x,m){x.msgs=x.msgs||[];const o=Object.assign({id:'pm'+Date.now(),on:0,at:NOW,ts:Math.floor(Date.now()/1000),text:'',secs:0,file:m.k!=='text',pending:true},m);x.msgs.push(o);return o},
 /* a stage of a trade's work, offered on every line of the trade */
 /* Setup › Drawing sets and Agencies (3 Dec 2026): add, change, archive and restore. Archived ones stay for the names on
    earlier projects; they are never offered to choose. */
 dtSave(o){let x=o.id!=null&&o.id!==''?DTYPES.find(d=>String(d.id)===String(o.id)):null;if(!x){x={id:'dt'+Date.now().toString(36),arch:false};DTYPES.push(x)}
  Object.assign(x,{code:o.code,n:o.n,t:o.t||'',client:!!o.client,appr:!!(o.client&&o.appr),off:+o.off||0});return x},
 dtArch(id,on){const x=DTYPES.find(d=>String(d.id)===String(id));if(x)x.arch=!!on;return x},
 agSave(o){let g=o.id?agOf(o.id):null;if(!g){g={id:'a'+Date.now().toString(36),arch:false};DB.agencies.push(g)}
  Object.assign(g,{n:o.n,tr:o.tr.slice(),lang:o.lang||'gu',people:o.people.map(p=>({id:p.id||null,n:p.n,ph:p.ph}))});return g},
 agArch(id,on){const g=agOf(id);if(g)g.arch=!!on;return g},
 /* New Project › Site (15 Dec 2026): a room or zone type, saved for every later project; it sorts just above "Other room" */
 etAdd(o){const t={n:o.n,kind:o.kind||'any',tr:(o.tr||[]).slice(),own:true},i=ETYPES.findIndex(x=>x.n==='Other room');ETYPES.splice(i<0?ETYPES.length:i,0,t);ETX[t.n]=t;return t},
 addPhase(t,n){const ph={id:'ph'+Date.now().toString(36),n};(PH[t]=PH[t]||[]).push(ph);return ph},
 delPhase(t,id){PH[t]=(PH[t]||[]).filter(x=>String(x.id)!==String(id));if(!PH[t].length)delete PH[t]},
 /* a finished site leaves the lists; it can be opened again */
 complete(p,on){p.done=!!on;p.doneOn=on?0:null;p.doneBy=on?UI.user:null},
 /* files of a completed site removed to save space: the records stay, the files go */
 storageFree(pid,ids){const fs=STORE.files[pid]||[],gone=fs.filter(x=>ids.includes(x.id)),freed=gone.reduce((n,x)=>n+x.size,0);STORE.files[pid]=fs.filter(x=>!ids.includes(x.id));
  const row=(STORE.sum&&STORE.sum.projects||[]).find(x=>x.id===pid);if(row){gone.forEach(x=>{row.k[x.k]=Math.max(0,(row.k[x.k]||0)-x.size)});row.total=Math.max(0,row.total-freed);STORE.sum.total=Math.max(0,STORE.sum.total-freed)}return freed},
 setLine(p,l,st,x){x=x||{};const was=l.st;Object.assign(l,{st,cause:st==='wait'?x.cause:null,ref:st==='wait'?x.ref||null:null,note:st==='wait'?x.note||'':'',since:st==='wait'?0:null});
  if(x.ph!==undefined)l.ph=x.ph||null;
  if(st==='work'&&was!=='work')l.startOn=0;if(st==='done')l.doneOn=0;else l.doneOn=null},
 assign(p,t,ag,by){const pl=planOf(p,t);pl.ag=ag||null;pl.by=ag?null:(by==null?7:by);pl.people=ag?[0]:[]},
 sendForApproval(d,note){const r=cur(d);r.note=note||r.note;r.sentBy=UI.user;r.sentOn=0;r.file=true;
  if(DB.set.approval){r.st='awaiting';d.st='awaiting'}else{r.st='approved';r.apprBy=UI.user;r.apprOn=0;d.st='approved'}},
 approve(d){const r=cur(d);r.st='approved';r.apprBy=UI.user;r.apprOn=0;d.st='approved'},
 sendBack(d,note){const r=cur(d);r.st='draft';r.back=note;d.st='in_progress'},
 release(d,to){const p=pOf(d.pid),r=cur(d);d.revs.slice(0,-1).forEach(x=>{if(x.st==='released')x.st='superseded'});
  Object.assign(r,{st:'released',relBy:UI.user,relOn:0,rc:to.map(k=>({to:k,sent:0,opened:null})),client:to.includes('client')&&d.needsApproval?{dec:'pending'}:null});d.st='released';
  to.forEach(k=>{const doc={k:'dwg',id:d.id,label:sheetNo(d)+' '+d.title+' · rev '+r.n};
   if(k==='client')notify('drawing_client','client:'+p.id,{site:p.name,title:d.title,rev:r.n},doc);else notify('drawing_released',k,{site:p.name,sheet:sheetNo(d),title:d.title,rev:r.n},doc)});
  const freed=p.lines.filter(l=>l.st==='wait'&&l.cause==='drawing'&&l.ref===d.id);freed.forEach(l=>OP.setLine(p,l,'ns'));return freed.length},
 open(d,who){const r=cur(d).rc.find(x=>x.to===who);if(r&&r.opened==null){r.opened=0;r.at=NOW;return true}return false},
 clientDecide(d,dec,note,name){const p=pOf(d.pid),r=cur(d);r.client={dec,by:name,on:0,at:NOW,note:note||''};
  if(dec==='approved')p.lines.filter(l=>l.st==='wait'&&l.cause==='client'&&l.ref===d.id).forEach(l=>OP.setLine(p,l,'ns'));
  else{d.revs.push({n:r.n+1,st:'draft',note:'Change asked by the client: '+note,rc:[]});d.st='in_progress';d.due=Math.max(d.due,3)}},
 ask(d,by,byName,text,photo,via){d.q.push({id:'q'+(++DB.seq.q),by,byName,via:via||'app',text,photo:!!photo,on:0,at:NOW,ts:Math.floor(Date.now()/1000),ans:null})},
 answer(d,qid,text){const q=d.q.find(x=>x.id===qid);q.ans=text;q.ansBy=UI.user;q.ansOn=0;q.ansAt=NOW;q.ansTs=Math.floor(Date.now()/1000)},
 /* a line from the office in the thread with one party, when no question of theirs is waiting */
 say(d,by,text){const ts=Math.floor(Date.now()/1000);d.q.push({id:'q'+(++DB.seq.q),by,byName:by==='client'?pOf(d.pid).client.n:agN(by),via:'revert',text:'',photo:false,on:0,at:NOW,ts,ans:text,ansBy:UI.user,ansOn:0,ansAt:NOW,ansTs:ts})},
 addPoint(o){const p=pOf(o.pid),n=Math.max(0,...DB.points.filter(x=>x.pid===p.id).map(x=>x.n))+1;
  const x=Object.assign({id:'pt'+(++DB.seq.ptid),n,vid:null,t:null,e:null,dwg:null,photo:false,st:'open',closedBy:null,closedOn:null,note:'',sent:0,fresh:true,by:UI.user,pending:false,on:0,doneBy:null,cphoto:false},o);
  x.confirmed=x.kind!=='client'||!DB.set.clientConfirm;if(x.kind==='agency'&&!x.t){const pl=p.plan.find(q=>q.ag===x.party);x.t=pl?pl.t:null}DB.points.push(x);return x},
 /* closed by the office itself. A point the agency marked done keeps the agency's note and photo unless the office gives its own. */
 closePoint(x,note,photo,by){const chk=x.rev==='check';Object.assign(x,{st:'closed',closedBy:by||UI.user,closedOn:0,note:note||(chk?x.note:''),cphoto:!!photo||(chk&&x.cphoto),doneBy:chk?x.doneBy:null,rev:null})},
 reopenPoint(x){Object.assign(x,{st:'open',closedBy:null,closedOn:null,note:'',cphoto:false,doneBy:null,rev:null,doneOn:null})},
 /* The agency marks its own point done, with a photo of the finished work. That does not close it: the office looks at
    the photo beside the one taken when the point was raised, and either confirms it (solvePoint) or asks for a change
    with a note (changePoint); the agency then does it and marks the point done again with a new photo. */
 agencyDone(x,note,photo,name){Object.assign(x,{rev:'check',doneOn:0,note:note||'',cphoto:!!photo,doneBy:name||''})},
 solvePoint(x){Object.assign(x,{st:'closed',closedBy:UI.user,closedOn:0,rev:null})},
 changePoint(x,note){Object.assign(x,{st:'open',closedBy:null,closedOn:null,rev:'change',chg:note,chgBy:UI.user,chgOn:0,chgN:(x.chgN||0)+1})},
 confirmPoint(x){const p=pOf(x.pid);x.confirmed=true;x.sent=1;x.fresh=false;notify('client_item','client:'+p.id,{site:p.name,text:x.text,date:fd(x.due)})},
 sendParty(v,key){const p=pOf(v.pid),ps=DB.points.filter(x=>x.vid===v.id&&partyKey(x)===key&&x.st==='open');if(!ps.length)return 0;
  const fresh=ps.filter(x=>x.fresh).length;ps.forEach(x=>{x.sent++;x.fresh=false});
  if(agOf(key))notify('mom_party_pdf',key,{site:p.name,no:v.no,date:fd(v.date),count:plural(ps.length,'point')+(fresh&&fresh<ps.length?' ('+fresh+' new)':'')},{k:'mom',vid:v.id,party:key,label:'MOM · Visit '+v.no+' · '+agN(key)+'.pdf'});
  return ps.length},
 askBill(o){const p=pOf(o.pid),b=Object.assign({id:'b'+(++DB.seq.bid),askedBy:UI.user,askedOn:0,no:'',date:null,amount:null,billedTo:p.billedTo,st:'asked',subOn:null,reason:'',pay:[]},o);DB.bills.push(b);
  notify('bill_asked',b.ag,{site:p.name,what:b.what});return b},
 uploadBill(b,o){Object.assign(b,o,{st:'submitted',subOn:0,date:0,reason:''})},
 reviewBill(b,ok,reason){const p=pOf(b.pid);if(ok){b.st='accepted';notify('bill_accepted',b.ag,{site:p.name,what:b.what})}else{b.st='returned';b.reason=reason;notify('bill_returned',b.ag,{site:p.name,reason})}},
 pay(b,o){const p=pOf(b.pid);b.pay.push(Object.assign({on:0,proof:false},o));b.st=paid(b)>=b.amount?'paid':'part_paid';notify('bill_paid',b.ag,{site:p.name,what:b.what,state:BS[b.st][0]})},
 remind(to,pid,text){const p=pOf(pid);notify('remind',to==='client'?'client:'+pid:to,{site:p.name,text})},
 seenNotes(){(DB.notes||[]).forEach(n=>{n.seen=true})},
 access(u,k,on){},
};

/* ---------- words the agency and the client read (en · gu · hi). Gujarati and Hindi need a native check before release. ---------- */
const STR={
 hello:{en:'Hello',gu:'નમસ્તે',hi:'नमस्ते'},points:{en:'Your points',gu:'તમારા મુદ્દા',hi:'आपके बिंदु'},newdw:{en:'New drawings',gu:'નવા ડ્રોઇંગ',hi:'नई ड्रॉइंग'},asks:{en:'Revert asks',gu:'Revert ની વિનંતી',hi:'Revert का अनुरोध'},
 upload:{en:'Upload your bill',gu:'તમારું બિલ અપલોડ કરો',hi:'अपना बिल अपलोड करें'},home:{en:'Home',gu:'હોમ',hi:'होम'},sites:{en:'My sites',gu:'મારી સાઇટ',hi:'मेरी साइट'},drawings:{en:'Drawings',gu:'ડ્રોઇંગ',hi:'ड्रॉइंग'},bills:{en:'Bills',gu:'બિલ',hi:'बिल'},
 by:{en:'by',gu:'સુધીમાં',hi:'तक'},open:{en:'Open',gu:'ખોલો',hi:'खोलें'},allclear:{en:'Nothing pending right now.',gu:'અત્યારે કંઈ બાકી નથી.',hi:'अभी कुछ बाकी नहीं है।'},
 ask:{en:'Ask a question',gu:'પ્રશ્ન પૂછો',hi:'सवाल पूछें'},send:{en:'Send',gu:'મોકલો',hi:'भेजें'},rev:{en:'Revision',gu:'રિવિઝન',hi:'रिविज़न'},current:{en:'Current revision',gu:'હાલનું રિવિઝન',hi:'वर्तमान रिविज़न'},
 ns:{en:'Not started',gu:'શરૂ નથી',hi:'शुरू नहीं'},wait:{en:'Waiting',gu:'રાહ જોવાય છે',hi:'प्रतीक्षा में'},work:{en:'Working',gu:'કામ ચાલુ',hi:'काम चालू'},done:{en:'Done',gu:'પૂર્ણ',hi:'पूरा'},
 asked:{en:'Asked',gu:'માંગેલ',hi:'माँगा गया'},submitted:{en:'Submitted',gu:'મોકલેલ',hi:'भेजा गया'},returned:{en:'Returned',gu:'પરત',hi:'वापस'},accepted:{en:'Accepted',gu:'સ્વીકાર્ય',hi:'स्वीकृत'},part_paid:{en:'Part paid',gu:'અંશતઃ ચૂકવેલ',hi:'आंशिक भुगतान'},paid:{en:'Paid',gu:'ચૂકવેલ',hi:'भुगतान हुआ'},
 rooms:{en:'Your work here',gu:'અહીં તમારું કામ',hi:'यहाँ आपका काम'},amount:{en:'Bill amount',gu:'બિલની રકમ',hi:'बिल राशि'},billno:{en:'Bill number',gu:'બિલ નંબર',hi:'बिल नंबर'},photo:{en:'Photo of the bill',gu:'બિલનો ફોટો',hi:'बिल की फ़ोटो'},
 submit:{en:'Submit bill',gu:'બિલ મોકલો',hi:'बिल भेजें'},nobills:{en:'Bills appear here when Revert asks for one.',gu:'Revert બિલ માંગે ત્યારે અહીં દેખાશે.',hi:'Revert के माँगने पर बिल यहाँ दिखेंगे।'},
 lang:{en:'Language',gu:'ભાષા',hi:'भाषा'},signout:{en:'Sign out',gu:'સાઇન આઉટ',hi:'साइन आउट'},mobile:{en:'Mobile number',gu:'મોબાઇલ નંબર',hi:'मोबाइल नंबर'},getcode:{en:'Send code on WhatsApp',gu:'WhatsApp પર કોડ મોકલો',hi:'WhatsApp पर कोड भेजें'},
 code:{en:'Enter the 4-digit code',gu:'4 આંકડાનો કોડ લખો',hi:'4 अंकों का कोड लिखें'},signin:{en:'Sign in',gu:'સાઇન ઇન',hi:'साइन इन'},new:{en:'new',gu:'નવું',hi:'नया'},yourq:{en:'Your question',gu:'તમારો પ્રશ્ન',hi:'आपका सवाल'},
 reason:{en:'Reason',gu:'કારણ',hi:'कारण'},again:{en:'Upload again',gu:'ફરી અપલોડ કરો',hi:'फिर अपलोड करें'},waiting4:{en:'Waiting for',gu:'રાહ',hi:'प्रतीक्षा'},noq:{en:'Type your question',gu:'તમારો પ્રશ્ન લખો',hi:'अपना सवाल लिखें'},
 c_wait:{en:'Waiting for you',gu:'તમારી રાહ જોઈ રહ્યું છે',hi:'आपकी प्रतीक्षा में'},c_dw:{en:'Your drawings',gu:'તમારા ડ્રોઇંગ',hi:'आपकी ड्रॉइंग'},c_none:{en:'Nothing needed from you right now.',gu:'અત્યારે તમારી પાસેથી કંઈ જોઈતું નથી.',hi:'अभी आपसे कुछ नहीं चाहिए।'},
 c_approve:{en:'Approve',gu:'મંજૂર કરો',hi:'मंज़ूर करें'},c_change:{en:'Ask for a change',gu:'ફેરફાર માટે કહો',hi:'बदलाव के लिए कहें'},c_approved:{en:'Approved by you',gu:'તમે મંજૂર કર્યું',hi:'आपने मंज़ूर किया'},c_note:{en:'What would you like changed?',gu:'શું ફેરફાર કરવો છે?',hi:'क्या बदलना चाहेंगे?'},
 before:{en:'Before',gu:'પહેલાં',hi:'पहले'},after:{en:'After',gu:'પછી',hi:'बाद में'},pt_photo:{en:'Photo',gu:'ફોટો',hi:'फ़ोटो'},pt_done:{en:'Mark as done',gu:'કામ પૂરું થયું',hi:'काम पूरा हुआ'},
 pt_proof:{en:'Add a photo or video of the finished work',gu:'પૂરા થયેલા કામનો ફોટો કે વીડિયો ઉમેરો',hi:'पूरे हुए काम की फ़ोटो या वीडियो जोड़ें'},pt_note:{en:'Note (optional)',gu:'નોંધ (જરૂરી નથી)',hi:'नोट (ज़रूरी नहीं)'},
 pt_chg:{en:'Revert asks for a change',gu:'Revert એ ફેરફાર માંગ્યો છે',hi:'Revert ने बदलाव माँगा है'},pt_wait:{en:'Sent to Revert. They will check the photo.',gu:'Revert ને મોકલાયું. તેઓ ફોટો તપાસશે.',hi:'Revert को भेजा गया। वे फ़ोटो जाँचेंगे।'},
 pt_waitl:{en:'Waiting for Revert to check',gu:'Revert ની તપાસ બાકી',hi:'Revert की जाँच बाकी'},pt_again:{en:'Mark as done again',gu:'ફરી પૂર્ણ તરીકે નોંધો',hi:'फिर से पूरा दर्ज करें'},pt_sentp:{en:'sent',gu:'મોકલાયું',hi:'भेजा गया'},
 pt_sent:{en:'Marked done. Revert will have a look.',gu:'પૂર્ણ તરીકે નોંધાયું. Revert જોઈ લેશે.',hi:'पूरा दर्ज हुआ। Revert देख लेगा।'},pt_closed:{en:'Done recently',gu:'હાલમાં પૂરા થયેલા',hi:'हाल में पूरे हुए'},
 pt_room:{en:'Room',gu:'રૂમ',hi:'कमरा'},pt_site:{en:'Whole site',gu:'આખી સાઇટ',hi:'पूरी साइट'},pt_from:{en:'From Revert',gu:'Revert તરફથી',hi:'Revert की ओर से'},pt_no:{en:'Point',gu:'મુદ્દો',hi:'बिंदु'},
 q_photo:{en:'Photo attached',gu:'ફોટો જોડાયો',hi:'फ़ोटो जुड़ी'},q_hint:{en:'Type here, or send a photo',gu:'અહીં લખો, અથવા ફોટો મોકલો',hi:'यहाँ लिखें, या फ़ोटो भेजें'},q_only:{en:'Photo',gu:'ફોટો',hi:'फ़ोटो'},
 pm_title:{en:'Conversation',gu:'વાતચીત',hi:'बातचीत'},pm_none:{en:'No message yet. Write, send a photo or a voice note.',gu:'હજુ કોઈ સંદેશ નથી. લખો, ફોટો કે વોઇસ નોટ મોકલો.',hi:'अभी कोई संदेश नहीं। लिखें, फ़ोटो या वॉइस नोट भेजें।'},
 pm_type:{en:'Write a message',gu:'સંદેશ લખો',hi:'संदेश लिखें'},pm_send:{en:'Send',gu:'મોકલો',hi:'भेजें'},pm_voice:{en:'Voice note',gu:'વોઇસ નોટ',hi:'वॉइस नोट'},pm_photo:{en:'Photo or video',gu:'ફોટો કે વીડિયો',hi:'फ़ोटो या वीडियो'},pm_gone:{en:'removed to save space',gu:'જગ્યા બચાવવા કાઢી નાખ્યું',hi:'जगह बचाने के लिए हटाया'},pm_vid:{en:'Video',gu:'વીડિયો',hi:'वीडियो'},pm_sending:{en:'sending…',gu:'મોકલાય છે…',hi:'भेजा जा रहा है…'},
 pm_rec:{en:'Recording…',gu:'રેકોર્ડ થાય છે…',hi:'रिकॉर्ड हो रहा है…'},pm_cancel:{en:'Cancel',gu:'રદ કરો',hi:'रद्द करें'},pm_nomic:{en:'This device cannot record here.',gu:'આ ફોન અહીં રેકોર્ડ કરી શકતો નથી.',hi:'यह फ़ोन यहाँ रिकॉर्ड नहीं कर सकता।'},
 pm_denied:{en:'Allow the microphone to send a voice note.',gu:'વોઇસ નોટ માટે માઇક્રોફોનની પરવાનગી આપો.',hi:'वॉइस नोट के लिए माइक्रोफ़ोन की अनुमति दें।'},pm_empty:{en:'Write something, or add a photo.',gu:'કંઈક લખો અથવા ફોટો ઉમેરો.',hi:'कुछ लिखें या फ़ोटो जोड़ें।'},
 c_look:{en:'Please have a look',gu:'કૃપા કરીને જુઓ',hi:'कृपया देखें'},c_done:{en:'Mark as done',gu:'થઈ ગયું',hi:'हो गया'},c_hi:{en:'Welcome',gu:'સ્વાગત છે',hi:'स्वागत है'},c_sub:{en:'Your home, one step at a time.',gu:'તમારું ઘર, એક એક પગલે.',hi:'आपका घर, एक-एक क़दम।'}};
const tr=(k,l)=>(STR[k]||{})[l]||(STR[k]||{}).en||k;
/* an agency in a choice: its name and the person one calls there */
const agLbl=a=>{if(!a)return '';const pp=(a.people||[])[0];return a.n+(pp&&pp.n&&pp.n.toLowerCase()!==String(a.n).toLowerCase()?' · '+pp.n:'')};
/* a phase of a trade's work, by its id (Setup > Trades) */
const phN=(t,id)=>{const x=(PH[t]||[]).find(y=>String(y.id)===String(id));return x?x.n:''};
/* a line in its trade's stages: the one it is at, its number, how many there are; the ones before it are done */
const stageOf=l=>{const phs=PH[l.t]||[];if(!phs.length)return null;const i=phs.findIndex(x=>String(x.id)===String(l.ph));return {phs,i,n:phs.length,name:i>=0?phs[i].n:''}};
const stageTxt=l=>{const g=stageOf(l);if(!g)return '';if(l.st==='done')return 'all '+g.n+' stages done';if(g.i<0||l.st==='ns')return '';return g.name+' · stage '+(g.i+1)+' of '+g.n};
const secsTxt=n=>{n=Math.max(0,Math.round(n||0));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')};
/* a voice note, recorded in the browser or the app's web view, one at a time */
const VOICE={on:false,pt:null,secs:0,rec:null,chunks:[],stream:null,timer:null,t0:0,
 start(pt,ok,bad){if(this.on)return;const md=navigator.mediaDevices;if(!md||!md.getUserMedia||typeof MediaRecorder==='undefined')return bad('nomic');
  md.getUserMedia({audio:true}).then(stream=>{const types=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus'],type=types.find(t=>MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(t))||'';
   const rec=type?new MediaRecorder(stream,{mimeType:type}):new MediaRecorder(stream);Object.assign(this,{on:true,pt,secs:0,rec,chunks:[],stream,t0:Date.now()});
   rec.ondataavailable=e=>{if(e.data&&e.data.size)this.chunks.push(e.data)};rec.start(500);
   this.timer=setInterval(()=>{this.secs=(Date.now()-this.t0)/1000;const el=document.querySelector('[data-rec]');if(el)el.textContent=secsTxt(this.secs);if(this.secs>=180)this.stop(this._done)},250);ok()}).catch(()=>bad('denied'))},
 stop(done){if(!this.on)return;this._done=done;const rec=this.rec,secs=(Date.now()-this.t0)/1000;clearInterval(this.timer);
  rec.onstop=()=>{const blob=new Blob(this.chunks,{type:rec.mimeType||'audio/webm'});this.reset();if(!done||!blob.size)return;
   const r=new FileReader();r.onload=()=>done({b64:String(r.result).split(',')[1]||'',mime:blob.type||'audio/webm',secs:Math.max(1,Math.round(secs)),url:URL.createObjectURL(blob)});r.readAsDataURL(blob)};
  try{rec.stop()}catch(e){this.reset()}},
 reset(){try{(this.stream&&this.stream.getTracks()||[]).forEach(t=>t.stop())}catch(e){}clearInterval(this.timer);Object.assign(this,{on:false,pt:null,secs:0,rec:null,chunks:[],stream:null,_done:null})}};

/* ---------- Home › Action required (4 Dec 2026): cards like Google Keep's; on the server each card is a standard activity.
   A person sees the cards given to them and the cards they gave someone; done ones stay under Done for 30 days. ---------- */
IC.tack='<path d="M12 17v5"/><path d="M9 10.8a2 2 0 0 1-1.1 1.8l-1.8.9A2 2 0 0 0 5 15.2v.8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.8a2 2 0 0 0-1.1-1.8l-1.8-.9A2 2 0 0 1 15 10.8V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z"/>';
IC.pal='<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4c0-4.4-4-7.7-9-7.7z"/><circle cx="7.5" cy="11.5" r="1.1"/><circle cx="10" cy="7.5" r="1.1"/><circle cx="14.5" cy="7.5" r="1.1"/>';
const ACOL=['sand','sage','sky','rose','lilac','mint','lemon','clay'];
const ATY={todo:['To-do','check'],call:['Call','phone'],meet:['Meeting','users'],mail:['E-mail','send'],doc:['Document','file']};
const actOf=id=>(DB.acts||[]).find(x=>x.id===id);
const actTy=x=>ATY[x.ty]?ATY[x.ty][0]:(x.tyn||'Activity');
const actIc=x=>ATY[x.ty]?ATY[x.ty][1]:'clock';
const actMine=x=>x.to===UI.user||x.by===UI.user;
const actNo=x=>{const n=parseInt(String(x.id).slice(2),10);return isNaN(n)?1e12:n};
/* the names on a card, as a person reads them (staff first, else the name the server sent) */
const actName=(id,n)=>{const o=stf(id);return o.id?o.full||o.n:(n||'Office')};
/* what the search looks in: the words, the list, what it is about, the kind, the two people */
const actHay=x=>[x.t,x.tx,(x.ck||[]).map(c=>c.t).join(' '),x.link&&x.link.n,actTy(x),actName(x.to,x.ton),actName(x.by,x.byn)].join(' ').toLowerCase();
const actDay=x=>x.done?x.doneOn:x.due;
/* the time now, as the cards show it (3:05 pm), for a card made or done on this screen until the server answers */
const clockNow=()=>{const d=new Date(),h=d.getHours();return ((h%12)||12)+':'+String(d.getMinutes()).padStart(2,'0')+' '+(h<12?'am':'pm')};
/* "today, 3:05 pm" / "2 Dec, 11:20 am" */
const actWhen=(o,t)=>o==null?'':dueW(o)+(t?', '+t:'');
/* the board as chosen: whose (one's own, or one person's whole log), the words searched, the dates. Those who see
   every project get everyone's cards from the server: a search or a person opens them; the board stays one's own */
function actView(dev){const u=UI.user,F=dev.f,p=F.kp&&stf(F.kp).id?F.kp:'',q=String(F.ksq||'').trim().toLowerCase(),kd=F.kd||'';
 let xs=DB.acts||[];xs=p?xs.filter(x=>x.to===p||x.by===p):q?xs:xs.filter(actMine);
 if(q)xs=xs.filter(x=>actHay(x).includes(q));
 if(kd==='late')xs=xs.filter(x=>!x.done&&x.due<0);
 else if(kd==='today')xs=xs.filter(x=>actDay(x)===0);
 else if(kd==='week')xs=xs.filter(x=>x.done?x.doneOn!=null&&x.doneOn>=-7&&x.doneOn<=0:x.due>=0&&x.due<=7);
 else if(kd==='custom'){const a=F.kd_fr_c?parseDMY(F.kd_fr_t):null,b=F.kd_to_c?parseDMY(F.kd_to_t):null;xs=xs.filter(x=>{const v=actDay(x);return v!=null&&(a==null||v>=a)&&(b==null||v<=b)})}
 return {xs,s:p||u,p,q,kd}}
/* one tab of it: open (pinned first, then by date, late first), for / given by the person, done (newest first), or
   the whole log (open, then done) */
function actsOf(f,V){const s=V.s,all=V.xs,byOpen=(a,b)=>((b.pin?1:0)-(a.pin?1:0))||(a.due-b.due)||(actNo(b)-actNo(a)),
  byDone=(a,b)=>((b.doneOn==null?-1e9:b.doneOn)-(a.doneOn==null?-1e9:a.doneOn))||(actNo(b)-actNo(a));
 if(f==='done')return all.filter(x=>x.done).sort(byDone);
 if(f==='log')return [...all.filter(x=>!x.done).sort(byOpen),...all.filter(x=>x.done).sort(byDone)];
 return all.filter(x=>!x.done&&(f==='me'?x.to===s:f==='gave'?x.to!==s&&x.by===s:true)).sort(byOpen)}
Object.assign(OP,{
 actSave(o){let x=o.id?actOf(o.id):null;if(!x){x={id:'acn'+Date.now().toString(36),by:UI.user,at:0,atT:clockNow(),done:false,doneOn:null,doneT:'',fb:'',pin:!!o.pin,ed:true};(DB.acts=DB.acts||[]).push(x)}
  Object.assign(x,{t:o.t||'',tx:o.tx||'',ck:(o.ck||[]).filter(c=>String(c.t||'').trim()).map(c=>({t:String(c.t).trim(),on:!!c.on})),due:+o.due||0,to:o.to||UI.user,ty:o.ty||'todo',col:o.col||'',link:o.link||null});return x},
 actDone(id,fb,nx){const x=actOf(id);if(!x)return x;
  /* Done & reschedule: the same card again on the new day, given by the same person */
  if(nx!=null)(DB.acts=DB.acts||[]).push(Object.assign({},x,{id:'acn'+Date.now().toString(36),due:+nx,at:0,atT:clockNow(),ck:(x.ck||[]).map(c=>({...c})),done:false,doneOn:null,doneT:'',fb:''}));
  Object.assign(x,{done:true,doneOn:0,doneT:clockNow(),fb:fb||''});return x},
 actReopen(id){const x=actOf(id);if(x)Object.assign(x,{done:false,doneOn:null,doneT:''});return x},
 actDel(id){DB.acts=(DB.acts||[]).filter(x=>x.id!==id)},
 actPin(id,on){const x=actOf(id);if(x)x.pin=!!on;return x},
 actCol(id,col){const x=actOf(id);if(x)x.col=col||'';return x},
 actCheck(id,i,on){const x=actOf(id);if(x&&x.ck[i])x.ck[i].on=!!on;return x},
});

/* ---- draw.js ---- */
/* The architect's graphics. Everything here is drawn from records, never decoration for its own sake:
   tick rulers (one tick per real item), elevations that get inked from the ground up as work completes,
   the living plan (rooms fill in as their trades finish), drawing sheets with a revision mark, keynote bubbles.
   Flutter: each of these is one CustomPainter; the draw-in animation is a PathMetric sweep.
   Everything is vector, so it stays sharp at any pixel density, a 4K screen or projector included. */
let GID=0;
function ticks(a,b,cls,work){const n=Math.min(b,36),k=b?n/b:0,on=Math.round(a*k),hf=Math.min(n-on,Math.round((work||0)*k));let h='';
 for(let i=0;i<n;i++)h+=`<i class="${i<on?'on':i<on+hf?'hf':''}" style="--i:${i}"></i>`;
 return `<span class="tkb ${cls||''}" role="img" aria-label="${a} of ${b}">${h||'<i></i>'}</span>`}

const CIRC=(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0-${2*r} 0`;
/* ---------- elevations ----------
   Each site is a fine line elevation on the sheet. All of it is there as dashed construction lines; the part that is
   built is inked from the ground up to a datum line that stands at the share of work done. A point of light runs
   along the inked lines. Flutter: one CustomPainter; the draw-in and the running light are PathMetric sweeps. */
const ELEV={
 home:{top:16,p:['M6 100H194','M40 100V62H128V100','M56 62V30H150V62H128','M52 30H154M52 30V26H154V30','M72 26V16H92V26','M52 100V74H66V100',
  'M76 70H120V92H76ZM90.7 70V92M105.3 70V92','M66 38H112V54H66ZM81.3 38V54M96.7 38V54','M124 38H142V54H124Z','M128 72H180V75H128M175 75V100',
  'M22 100V80',CIRC(22,69,11),'M186 100V91',CIRC(186,85,6)]},
 office:{top:2,p:['M6 100H194','M30 100V78H170V100','M52 78V16H148V78','M48 16H152','M52 28.4H148M52 40.8H148M52 53.2H148M52 65.6H148','M68 16V78M84 16V78M100 16V78M116 16V78M132 16V78',
  'M88 16V8H118V16M103 8V2','M92 100V84H108V100M100 84V100','M84 82H116','M38 84H84V96H38ZM116 84H162V96H116Z','M184 100V86',CIRC(184,78,8),'M16 100V91',CIRC(16,85,6)]},
 clinic:{top:14,p:['M6 100H194','M28 100V58H172V100','M24 58H176','M60 58V34H140V58','M56 34H144','M88 100V72H112V100M100 72V100','M80 70H120V66H80Z',
  'M38 68H70V88H38ZM54 68V88','M130 68H162V88H130ZM146 68V88','M70 41H96V52H70ZM104 41H130V52H104Z',CIRC(100,23,8),'M100 18.5V27.5M95.5 23H104.5','M14 100V84',CIRC(14,76,8)]}};
/* p = share built (0..1), or null for a site that is not set up yet (construction lines only) */
function elev(kind,p,o){o=o||{};const E=ELEV[kind]||ELEV.home,on=p!=null,k=on?Math.max(0,Math.min(1,p)):0,id='ev'+(++GID),y=100-(100-E.top)*k,part=k>0&&k<1;
 const gh=E.p.map(d=>`<path d="${d}"/>`).join(''),ink=E.p.map((d,i)=>`<path d="${d}" pathLength="1" style="--i:${i}"/>`).join('');
 return `<svg class="elev ${o.cls||''}" viewBox="0 0 200 106" aria-hidden="true"><defs><clipPath id="${id}"><rect x="0" y="${(y-.8).toFixed(1)}" width="200" height="${(107-y).toFixed(1)}"/></clipPath></defs><g class="eg">${gh}</g>${k>0?`<g clip-path="url(#${id})"><g class="ei">${ink}</g>${o.still?'':`<g class="el">${ink}</g>`}</g>`:''}${part?`<g class="ed" style="--dy:${(100-y).toFixed(1)}px"><path d="M2 ${y.toFixed(1)}H190"/><path class="edm" d="M190 ${(y-6).toFixed(1)}h8l-4 6z"/></g>`:''}</svg>`}
/* three elevations side by side, fully inked: the backdrop of the splash and of the sign-in pages */
const skyline=()=>`<div class="skyl" aria-hidden="true">${['home','office','clinic'].map(k=>elev(k,1,{still:1})).join('')}</div>`;
/* the wordmark with unit-length paths, so the splash can draw it line by line before filling it */
const LOGOD=LOGO.replace(/<path /g,'<path pathLength="1" ');

/* ---------- the living plan ---------- */
const RW={'Living room':3,'Dining':2,'Kitchen':2.2,'Master bedroom':2.6,'Bedroom':2.2,'Toilet':1.1,'Pooja room':1.1,'Balcony / wash area':1.4,'Passage / foyer':1.3,'Balcony':1.4,'Wash area':1.1,'Passage':1.3,'Foyer':1.2,'Backyard':2.4,'Garden':2.6,'Staircase':1.2,'Garden / backyard':2.6,
 'Cabin':1.7,'Conference / board room':2.6,'Workstation area':3.2,'Reception / waiting':2.2,'Pantry':1.4,'Server / store room':1.1,'Consulting room':2.1,'Procedure room':2.1,'Lab':1.7,'Other room':1.6};
function planRects(p){const rooms=p.ents.filter(e=>e.ty!=='Whole site'),n=rooms.length;if(!n)return [];
 const wt=e=>RW[e.ty]||1.6,R=n<=2?1:n<=5?2:n<=10?3:4,tot=rooms.reduce((s,e)=>s+wt(e),0),rows=[];let cur=[],acc=0;
 rooms.forEach((e,i)=>{cur.push(e);acc+=wt(e);const left=n-i-1,need=R-rows.length-1;if(need>0&&left>0&&(acc>=tot/R*.86||left<=need)){rows.push(cur);cur=[];acc=0}});if(cur.length)rows.push(cur);
 const X=16,Y=16,W=328,H=[0,112,168,216,256][rows.length],hs=rows.map(r=>Math.sqrt(r.reduce((s,e)=>s+wt(e),0))),hT=hs.reduce((a,b)=>a+b,0),out=[];let y=Y;
 rows.forEach((r,ri)=>{const h=H*hs[ri]/hT,rt=r.reduce((s,e)=>s+wt(e),0);let x=X;r.forEach(e=>{const w=W*wt(e)/rt;out.push({e,x,y,w,h,top:ri===0,bot:ri===rows.length-1});x+=w});y+=h});return out}
function roomState(ls){const d=ls.filter(l=>l.st==='done').length;return !ls.length?'na':d===ls.length?'done':ls.some(l=>l.st==='wait')?'wait':ls.some(l=>l.st!=='ns')?'work':'ns'}
function planView(p,dev,o){o=o||{};const rs=planRects(p),ws=p.ents.find(e=>e.ty==='Whole site'),id='pl'+(++GID);if(!rs.length&&!ws)return empty('No rooms yet. Open Project configuration to add them.','grid');
 const bot=rs.length?Math.max(...rs.map(r=>r.y+r.h)):16,H=bot+(ws?50:22),linesOf=e=>p.lines.filter(l=>l.e===e.id&&(!o.ag||lineAg(p,l)===o.ag));
 const dots=(ls,x,y)=>ls.map((l,k)=>`<circle class="pd ${l.st==='ns'&&!lineAg(p,l)?'und':l.st}" cx="${(x+k*9).toFixed(1)}" cy="${y.toFixed(1)}" r="3"/>`).join('');
 const act=e=>o.ro?'':`data-a="room" data-v="${p.id}|${e.id}" role="button" tabindex="0"`;
 const rooms=rs.map((r,i)=>{const ls=linesOf(r.e),st=roomState(ls),done=ls.filter(l=>l.st==='done').length,out=/^(Garden|Backyard)/.test(r.e.ty),op=o.ag?0:DB.points.filter(x=>x.pid===p.id&&x.st==='open'&&x.e===r.e.id).length;
  const fill=st==='work'?`url(#${id}w)`:st==='wait'?`url(#${id}a)`:null,cx=r.x+r.w/2,dx=r.x+11,yb=r.y+r.h,per=Math.max(6,Math.floor((r.w-14)/5.4)),words=r.e.n.toUpperCase().split(' '),tl=[''];
  words.forEach(w=>{const c=tl[tl.length-1];if((c+' '+w).trim().length>per&&c&&tl.length<2)tl.push(w);else tl[tl.length-1]=(c+' '+w).trim()});
  const door=r.bot&&!r.top?`M${dx} ${r.y}v12M${dx} ${r.y+12}a12 12 0 0 0 12-12`:`M${dx} ${yb}v-12M${dx} ${yb-12}a12 12 0 0 1 12 12`;
  const win=(r.top?`M${cx-13} ${r.y+3.500}h26`:'')+(r.bot?`M${cx-13} ${yb-3.500}h26`:'');
  return `<g class="rm ${st}${out?' out':''}${ls.length?'':' off'}" ${ls.length?act(r.e):''} style="--i:${i}"><title>${esc(r.e.n)}: ${ls.length?done+' of '+ls.length+' trades done':'no work here'}</title>
   <rect class="rf" x="${r.x.toFixed(1)}" y="${r.y.toFixed(1)}" width="${r.w.toFixed(1)}" height="${r.h.toFixed(1)}" ${fill?`style="fill:${fill}"`:''}/><rect class="rb" x="${r.x.toFixed(1)}" y="${r.y.toFixed(1)}" width="${r.w.toFixed(1)}" height="${r.h.toFixed(1)}"/>
   ${out?`<path class="pt" d="${CIRC(r.x+r.w-22,r.y+24,9)}${CIRC(r.x+r.w-44,r.y+r.h-22,7)}"/>`:`<path class="pt" d="${door}${win}"/>`}
   ${tl.map((t,k)=>`<text class="pn" x="${(r.x+8).toFixed(1)}" y="${(r.y+17+k*10.500).toFixed(1)}">${esc(t.length>per+2?t.slice(0,per+1)+'…':t)}</text>`).join('')}
   ${dots(ls,r.x+11,yb-(r.bot&&!r.top?11:24))}${ls.length?`<text class="pc" x="${(r.x+r.w-8).toFixed(1)}" y="${(yb-8).toFixed(1)}">${done}/${ls.length}</text>`:''}
   ${st==='done'?`<path class="pk" d="M${cx-6} ${r.y+r.h/2+2}l4.500 4.500 9-10"/>`:''}${op?`<circle class="kc" cx="${(r.x+r.w-13).toFixed(1)}" cy="${(r.y+13).toFixed(1)}" r="8"/><text class="kt" x="${(r.x+r.w-13).toFixed(1)}" y="${(r.y+16.200).toFixed(1)}">${op}</text>`:''}</g>`}).join('');
 let site='';if(ws){const ls=linesOf(ws),done=ls.filter(l=>l.st==='done').length,y=bot+12;
  site=`<g class="rm ws ${roomState(ls)}" ${ls.length?act(ws):''}><rect class="sb" x="6" y="6" width="348" height="${(bot+2).toFixed(1)}" rx="3"/><rect class="rf" x="16" y="${y}" width="${Math.max(150,96+ls.length*9+34)}" height="26" rx="13"/>
   <text class="pn" x="28" y="${y+16.500}">WHOLE SITE</text>${dots(ls,100,y+13)}<text class="pc" x="${Math.max(150,96+ls.length*9+34)+6}" y="${y+16.500}">${done}/${ls.length}</text></g>`}
 return `<div class="planw"><svg class="plan2" viewBox="0 0 360 ${H.toFixed(0)}" role="group" aria-label="Plan of ${esc(p.name)}"><defs>
   <pattern id="${id}w" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect class="hb w" width="6" height="6"/><path class="hl w" d="M0 0V6"/>${RM()?'':'<animateTransform attributeName="patternTransform" type="translate" from="0 0" to="6 0" dur="1.5s" repeatCount="indefinite" additive="sum"/>'}</pattern>
   <pattern id="${id}a" width="7" height="7" patternUnits="userSpaceOnUse"><rect class="hb a" width="7" height="7"/><circle class="hd a" cx="2" cy="2" r="1"/></pattern></defs>
  ${site}${rs.length?`<rect class="ow" x="16" y="16" width="328" height="${(bot-16).toFixed(1)}"/>`:''}${rooms}
  <g class="pnorth" transform="translate(334 ${(H-24).toFixed(0)})"><path d="M0 14V-6M-5 2 0-8 5 2"/><text x="0" y="-11">N</text></g><text class="nts" x="318" y="${(H-10).toFixed(0)}">N.T.S.</text></svg></div>`}
const planLegend=()=>`<div class="legend"><span><i class="sw done"></i>done</span><span><i class="sw work"></i>working</span><span><i class="sw wait"></i>waiting</span><span><i class="sw ns"></i>not started</span><span><i class="sw und"></i>agency undecided</span><span><b class="kn sm">2</b>open points</span></div>`;

/* ---------- sheets and keynotes ---------- */
const sht=(d,cls)=>{const r=cur(d);return `<span class="sht ${cls||''}">${planSVG(d)}<b class="sht-no">${sheetNo(d)}</b>${d.st==='released'||r.n>1?`<i class="rev" title="revision ${r.n}">${r.n}</i>`:''}</span>`};
const kn=(n,cls)=>`<span class="kn ${cls||''}">${n}</span>`;

/* ---- blocks.js ---- */
/* Shared blocks: the same pieces are used by the desk and by the staff app, so the two can never differ in function. */
const pill=(t,c,i)=>`<span class="pill ${c||'plain'}">${i?ic(i):''}${esc(t)}</span>`;
const Bt=(label,a,v,cls,icon)=>`<button type="button" class="btn ${cls||''}" data-a="${a}"${v!=null?` data-v="${esc(v)}"`:''}>${icon?ic(icon):''}${label?`<span>${esc(label)}</span>`:''}</button>`;
const actB=(act,cls)=>act?Bt(act[2],act[0],act[1],cls||'sm',act[0]==='remind'?'wa':null):'';
const ini=n=>String(n).replace(/^(Mr\.|Mrs\.|Dr\.|Ar\.)\s*/,'').split(/\s+/).slice(0,2).map(w=>w[0]||'').join('').toUpperCase();
const hue=n=>{let h=0;for(const c of String(n))h=(h*31+c.charCodeAt(0))%5;return h};
const av=(n,c)=>`<span class="av h${hue(n)} ${c||''}" title="${esc(n)}">${esc(ini(n))}</span>`;
const empty=(t,i)=>`<div class="empty">${ic(i||'check')}<span>${esc(t)}</span></div>`;
const card=(title,right,body,cls)=>`<section class="card ${cls||''}"><header class="hd"><h3>${title}</h3>${right||''}</header>${body}</section>`;
const fin=(dev,k,ph,num)=>`<input class="inp" id="${dev.id}_${k}" data-m="${k}" value="${esc(dev.f[k]==null?'':dev.f[k])}" placeholder="${esc(ph||'')}" ${num?'inputmode="numeric"':''} autocomplete="off">`;
const fsel=(dev,k,opts,ph)=>`<select class="inp" id="${dev.id}_${k}" data-m="${k}" data-r="1">${ph?`<option value="">${esc(ph)}</option>`:''}${opts.map(o=>`<option value="${esc(o[0])}" ${String(dev.f[k])===String(o[0])?'selected':''}>${esc(o[1])}</option>`).join('')}</select>`;
const chips=(dev,k,opts,cls)=>`<div class="chips ${cls||''}">${opts.map(o=>`<button type="button" class="chip" data-a="set" data-v="${esc(k+'='+o[0])}" aria-pressed="${String(dev.f[k])===String(o[0])}">${o[2]?ic(o[2]):''}${esc(o[1])}</button>`).join('')}</div>`;
const fld=(label,inner,hint)=>`<div class="fld"><label>${esc(label)}</label>${inner}${hint?`<small>${esc(hint)}</small>`:''}</div>`;
const tog=(dev,k,label,icon)=>`<button type="button" class="chip tg" data-a="tog" data-v="${k}" aria-pressed="${!!dev.f[k]}">${ic(icon||'check')}${esc(label)}</button>`;
const dueCls=(o,st)=>st==='closed'?'mu':o<0?'c-bad':o<=1?'c-wait':'c-ink2';
/* a date: quick choices, or any other day from the calendar (where it can also be typed as day month year) */
const DMYHINT='Type the date as day month year, for example 25 11 26.';
function dueChips(dev,k,opts,cls){const f=dev.f,o=f[k+'_c']?parseDMY(f[k+'_t']):null,own=o!=null,yr=own&&dt(o).getUTCFullYear()!==dt(0).getUTCFullYear()?' '+dt(o).getUTCFullYear():'';
 /* in a row that scrolls sideways the calendar comes first, so it is never out of sight */
 const quick=opts.map(x=>`<button type="button" class="chip" data-a="set" data-v="${k}=${x[0]}" aria-pressed="${!own&&String(f[k])===String(x[0])}">${esc(x[1])}</button>`).join(''),other=`<button type="button" class="chip calc" data-a="cal" data-v="f|${k}" aria-pressed="${own}" aria-label="Choose the date from the calendar">${ic('cal')}${own?esc(fd(o))+yr:'Date'}</button>`,side=/scroll/.test(cls||'');
 return `<div class="duew"><div class="chips ${cls||''}">${side?other+quick:quick+other}</div></div>`}
/* a photo for a field: one clear button to take it; once taken it shows, and a tap removes it */
const photoTile=(dev,k,label,done)=>{const on=!!dev.f[k],src=on?pickedImg(k):'';return `<button type="button" class="drop pht ${on?'on':''}" data-a="tog" data-v="${k}" aria-pressed="${on}">${src?pickedTag(k):ic(on?'check':'cam')}<span>${on?esc(pickedVid(k)?'Video added':done||'Photo added')+'<small>tap to remove it</small>':esc(label)}</span></button>`};
const dueOf=(f,k)=>{if(f[k+'_c']){const o=parseDMY(f[k+'_t']);return o==null?NaN:o}return +f[k]};
const forLabel=(p,k,vendor)=>k==='vendor'?(vendor||'Vendor'):k==='client'?(p.client.n||'Client'):agOf(k)?agN(k):k?(stf(k).full||stf(k).n):'Choose';
const areaLabel=(p,id)=>id==null?'Choose the room':id===''?'Whole site':entN(p,id)||'Choose the room';
const pickBtn=(dev,src,key,pid,label,icon,vendor)=>`<button type="button" class="pickb ${src==='area'&&dev.f[key]==null?'need':''}" data-a="pick" data-v="${src}|${key}|${pid}|${vendor||''}">${ic(icon)}<span><small>${src==='area'?'Area':'For'}</small><b>${esc(label)}</b></span>${ic('down')}</button>`;
/* a point's photos: the one taken when it was raised and, once it is done, the one taken after */
const ptBA=(x,L)=>!x.photo&&!x.cphoto?'':`<div class="ba ${x.photo&&x.cphoto?'pair':''}">${x.photo?`<figure><figcaption>${x.cphoto?tr('before',L):tr('pt_photo',L)}${x.on!=null?' · '+fd(x.on):''}</figcaption>${ptPhoto(x,0)}</figure>`:''}${x.cphoto?`<figure><figcaption>${tr('after',L)}${x.doneOn!=null?' · '+fd(x.doneOn):x.closedOn!=null?' · '+fd(x.closedOn):''}</figcaption>${ptPhoto(x,1)}</figure>`:''}</div>`;
const sitePts=p=>DB.points.filter(x=>x.pid===p.id&&x.st==='open'&&!x.e);
const pbar=(a,b,c)=>`<div class="bar ${c||''}"><i style="width:${b?Math.round(a/b*100):0}%"></i></div>`;
const money=(n,cls)=>can('money')?`<b class="num ${cls||''}">${inr(n)}</b>`:`<span class="lockd" title="Amounts are shown to the people given access to them">${ic('lock')}hidden</span>`;
const stPill=p=>{const s=STATUS[picture(p).status];return pill(s[0],s[1])};
const LI={ns:'',wait:'pause',work:'play',done:'check'};
const kpi=(label,val,cls)=>`<div class="kpi ${cls?'k-'+cls:''}"><div class="lbl">${label}</div><b class="num ${cls||''}" data-cu="${val}">${val}</b></div>`;

/* ---------- a site, drawn: its elevation is inked as far as the work is done ---------- */
function siteCard(p,dev,cls){const pic=picture(p),g=pic.progress,s=STATUS[pic.status],share=p.onb?(g.wk[1]?g.wk[0]/g.wk[1]:0):null;
 return `<button type="button" class="site ${cls||''}" data-a="proj" data-v="${p.id}" ${dev&&dev.pid===p.id&&cls==='row'?'aria-current="true"':''}><div class="site-art">${elev(p.kind,share)}${p.onb?pill(s[0],s[1]):pill('to configure','gold')}</div>
  <div class="m"><h3>${esc(p.name)}</h3><p class="t2">${esc(p.label)} · ${esc(p.area)}</p>${p.onb?`${ticks(g.wk[0],g.wk[1],'ok',g.wk[2])}<div class="site-m"><span><b>${g.wk[0]}</b> of ${g.wk[1]} done</span><span><b>${g.pt[2]}</b> open</span>${pic.blockers.length?`<span class="c-bad"><b>${pic.blockers.length}</b> blocked</span>`:'<span class="c-ok">clear</span>'}</div>`:'<p class="t2">Runs the earlier way. Open it to configure.</p>'}</div></button>`}

/* ---------- to do: one list, filtered by chips with live counts ---------- */
function todoList(dev,items){if(!items.length)return `<div class="card">${empty('All clear. Nothing waits for you.')}</div>`;
 const secs=SECS.filter(s=>items.some(n=>n.sec===s[0])),f=secs.some(s=>s[0]===dev.tf)?dev.tf:'all',list=items.filter(n=>f==='all'||n.sec===f);
 return `<div class="chips scroll todo-f"><button type="button" class="chip" data-a="ui" data-v="tf=all" aria-pressed="${f==='all'}">All<b>${items.length}</b></button>${secs.map(s=>`<button type="button" class="chip" data-a="ui" data-v="tf=${s[0]}" aria-pressed="${f===s[0]}">${s[1]}<b>${items.filter(n=>n.sec===s[0]).length}</b></button>`).join('')}</div>
  <div class="tlist">${list.map(n=>{const s=SECS.find(x=>x[0]===n.sec);return `<article class="todo"><span class="mi ${SECC[n.sec]||''}">${ic(s[2])}</span><div class="m"><div class="lbl">${s[1]}${n.late?' · <span class="c-bad">late</span>':''}</div><h4>${esc(n.text)}</h4>
   <p class="t2"><b class="c-gold">${esc(n.p.name)}</b>${n.sub?' · '+esc(n.sub):''}</p>${n.warn?`<p class="t2 c-wait">${ic('alert')}${esc(n.warn)}</p>`:''}</div><div class="r">${actB(n.act,'sm gold')}</div></article>`}).join('')}</div>`}

/* ---------- project picture ---------- */
function measures(pic){const g=pic.progress,m=(l,a,b,x,c,w)=>`<div class="ms"><div class="lbl">${l}</div><div class="msn num"><b data-cu="${a}">${a}</b><span>of ${b}</span></div>${ticks(a,b,c,w)}<div class="msx">${x||'&nbsp;'}</div></div>`;
 return `<div class="mss">${m('Agencies decided',g.ag[0],g.ag[1],g.ag[1]-g.ag[0]?`<span class="c-bad">${g.ag[1]-g.ag[0]} undecided</span>`:'<span class="c-ok">all decided</span>','brz')}
  ${m('Drawings released',g.dr[0],g.dr[1],`<span class="c-ink2">${g.dr[1]-g.dr[0]} to go</span>`,'brz')}
  ${m('Work lines done',g.wk[0],g.wk[1],`<span class="c-work">${g.wk[2]} working</span>${g.wk[3]?` · <span class="c-wait">${g.wk[3]} waiting</span>`:''}`,'ok',g.wk[2])}
  ${m('Points closed',g.pt[0],g.pt[1],`<span class="c-ink2">${g.pt[2]} open</span>${g.pt[3]?` · <span class="c-bad">${g.pt[3]} past date</span>`:''}`,'ok')}</div>`}
function blockerRows(pic,dev){return pic.blockers.length?pic.blockers.map(b=>{const crit=b.crit||b.age>=DB.set.lim.stuck;return `<div class="rw blkr"><span class="ageb ${crit?'crit':''}"><b>${b.age}</b><i>${b.age===1?'day':'days'}</i></span><div class="m"><div class="t1">${esc(b.text)}</div>${b.sub?`<div class="t2">${esc(b.sub)}</div>`:''}
   <div class="t2"><span class="tag">${b.k}</span> holds <b>${esc(b.holds)}</b> · to act: <b class="c-gold">${esc(b.actor)}</b></div></div><div class="r">${actB(b.act)}</div></div>`}).join(''):empty('Nothing is blocked.')}
function nextRows(p,pic,dev){const k=dev.nt||'revert';
 if(k==='revert')return pic.next.revert.length?pic.next.revert.map(n=>`<div class="rw nx"><div class="m"><div class="who">${av(n.whoN,'sm')}${esc(n.whoN)}</div><div class="t1"><span class="tx">${esc(n.text)}</span></div><div class="t2">${esc(n.sub||'')}${n.warn?` · <span class="c-wait">${ic('alert')}${esc(n.warn)}</span>`:''}</div></div><div class="r">${n.late?pill('late','bad'):''}${actB(n.act)}</div></div>`).join(''):empty('Nothing waits on Revert.');
 if(k==='agencies')return pic.next.agencies.length?pic.next.agencies.map(n=>`<div class="rw"><div class="m"><div class="t1">${esc(n.name)} <span class="mu f12">· ${esc(n.trades)}</span></div><div class="t2"><b class="${n.od?'c-bad':'c-ink2'}">${plural(n.pts,'open point')}${n.od?' ('+n.od+' past date)':''}</b> · ${n.lines} lines: <span class="c-ok">${n.done} done</span>, <span class="c-work">${n.work} working</span>${n.wait?`, <span class="c-wait">${n.wait} waiting</span>`:''}</div>${n.sub?`<div class="t2 ${n.unopened?'c-bad':''}">${esc(n.sub)}</div>`:''}</div><div class="r">${Bt('Remind','remind',n.ag+'|'+p.id+'|'+n.rem,'sm wa','wa')}</div></div>`).join(''):empty('No agency is decided yet.','users');
 return pic.next.client.length?pic.next.client.map(n=>`<div class="rw"><div class="m"><div class="t1">${esc(n.text)}</div><div class="t2 ${n.late?'c-wait':''}">${esc(n.sub)}</div></div><div class="r">${Bt('Remind','remind','client|'+p.id+'|'+n.rem,'sm wa','wa')}${n.pt?Bt('Mark received','closept',n.pt,'sm'):''}</div></div>`).join(''):empty('Nothing is waiting on the client.')}
function statusCard(p,pic){const s=STATUS[pic.status],g=pic.progress,share=g.wk[1]?g.wk[0]/g.wk[1]:0,bl=pic.blockers;
 return `<section class="ink"><div class="tbr"><span>Project status</span><span>${bl.length?plural(bl.length,'blocker'):'no blocker'}</span></div><div class="ink-b"><div class="m"><span class="pill ${s[1]} lg"><i class="sdot"></i>${s[0]}</span>
  <p>${bl.length?esc(bl.slice(0,2).map(b=>b.text).join(' · '))+(bl.length>2?' · +'+(bl.length-2)+' more':''):'No blocker. Work, drawings and points are moving.'}</p></div>${elev(p.kind,share,{cls:'lg'})}</div></section>`}
function workView(p,dev){const v=dev.wv==='grid'?'grid':'plan';
 return card('Work',`<div class="seg sm"><button data-a="ui" data-v="wv=plan" aria-pressed="${v==='plan'}">${ic('layers')}Plan</button><button data-a="ui" data-v="wv=grid" aria-pressed="${v==='grid'}">${ic('grid')}Schedule</button></div>`,
  (v==='plan'?`<p class="t2 hint">Each room shows its trades as dots. Tap a room to change them.</p>${planView(p,dev)}${planLegend()}`:`<p class="t2 hint">Rooms down, trades across. Tap a cell to change it.</p>${gridBlock(p,dev)}`)+siteNote(p))}
/* points raised for the whole site carry no room, so no cell can show them: they are named under the plan */
function siteNote(p){const s=sitePts(p);if(!s.length)return '';const by={};s.forEach(x=>{const k=partyName(p,x);by[k]=(by[k]||0)+1});
 return `<button type="button" class="note wait lkn" data-a="sheet" data-v="sitepts|${p.id}">${ic('flag')}<span><b>${plural(s.length,'open point')} for the whole site</b>, not tied to one room: ${esc(Object.keys(by).map(k=>k+' '+by[k]).join(' · '))}</span>${ic('chev')}</button>`}
function pictureBlock(p,dev){const pic=picture(p),w=pic.week,nt=dev.nt||'revert';
 const tabs=[['revert','Revert'],['agencies','Agencies'],['client','Client']].map(t=>`<button data-a="ui" data-v="nt=${t[0]}" aria-pressed="${nt===t[0]}">${t[1]}<i>${pic.next[t[0]].length}</i></button>`).join('');
 return `<div class="stack">${statusCard(p,pic)}
  ${card('Progress','<span class="mu f12">one tick per item, counted from records</span>',measures(pic)+`<div class="week">${ic('refresh')}<span>This week</span> <b>${w.rel}</b> drawings released · <b>${w.started}</b> lines started · <b>${w.done}</b> lines done · <b>${w.closed}</b> points closed</div>`)}
  <div class="two">${card('Blockers',`<span class="cnt ${pic.blockers.length?'bad':''}">${pic.blockers.length}</span>`,`<div class="rows">${blockerRows(pic,dev)}</div>`)}
  ${card('Next actions',`<div class="seg sm">${tabs}</div>`,`<div class="rows">${nextRows(p,pic,dev)}</div>`)}</div>
  ${workView(p,dev)}${pic.noDwg.length?`<div class="note wait">${ic('alert')}Working without a drawing: ${esc([...new Set(pic.noDwg.map(l=>TX[l.t].n))].join(', '))} has work in hand but no released drawing yet.</div>`:''}
  <div class="actbar">${Bt('Start MOM','startmom',p.id,'gold','mom')}${Bt('Raise point','raise',p.id,'','plus')}${Bt('Ask for bill','askbill',p.id,'','bill')}</div></div>`}

/* ---------- schedule: rooms × trades ---------- */
function entState(p,e){const ls=p.lines.filter(l=>l.e===e.id),d=ls.filter(l=>l.st==='done').length;return !ls.length?['—','mu']:d===ls.length?['done','c-ok']:ls.some(l=>l.st!=='ns')?[d+' of '+ls.length+' done','c-work']:['not started','mu']}
function gridBlock(p,dev,ro){const tr=p.plan.map(x=>x.t);if(!p.ents.length)return empty('No rooms yet. Open Project configuration to add them.','grid');
 const head=tr.map(t=>{const pl=planOf(p,t);return `<th><div class="gh">${esc(TX[t].s)}</div><div class="ga ${pl.ag?'':'und'}">${pl.ag?esc(agN(pl.ag).split(' ')[0]):'undecided'}</div></th>`}).join('');
 const rows=p.ents.map(e=>{const es=entState(p,e);return `<tr><th><div class="ge">${esc(e.n)}</div><div class="gs ${es[1]}">${es[0]}</div></th>${tr.map(t=>{const l=p.lines.find(x=>x.e===e.id&&x.t===t);if(!l)return '<td><span class="c na">·</span></td>';
   const und=!lineAg(p,l),op=DB.points.filter(x=>x.pid===p.id&&x.st==='open'&&x.e===e.id&&x.t===t).length,cls=l.st==='ns'&&und?'und':l.st;
   return `<td><button type="button" class="c ${cls}" ${ro?'disabled':`data-a="cell" data-v="${p.id}|${l.id}"`} title="${esc(e.n+' · '+TX[t].n+': '+(und&&l.st==='ns'?'agency undecided':LS[l.st][0])+(stageTxt(l)?' · '+stageTxt(l):'')+(l.st==='wait'?' for '+waitText(p,l):''))}">${cls==='und'?ic('alert'):LI[l.st]?ic(LI[l.st]):'<i class="ring"></i>'}${op?kn(op,'dot'):''}${(()=>{const g=stageOf(l);return g&&g.i>=0&&(l.st==='work'||l.st==='wait')?`<i class="stgb">${g.i+1}/${g.n}</i>`:''})()}</button></td>`}).join('')}</tr>`}).join('');
 return `<div class="gw" data-sc="grid${p.id}"><table class="gr"><thead><tr><th></th>${head}</tr></thead><tbody>${rows}</tbody></table></div>${planLegend()}`}
function byAgency(p){return [...new Set(p.plan.filter(x=>x.ag).map(x=>x.ag))].map(a=>{const ls=p.lines.filter(l=>lineAg(p,l)===a),c=s=>ls.filter(l=>l.st===s).length;
  return `<div class="rw"><div class="m"><div class="t1">${esc(agN(a))}</div>${ticks(c('done'),ls.length,'ok',c('work'))}<div class="t2">${plural(new Set(ls.map(l=>l.e)).size,'room')} · <span class="c-ok">${c('done')} done</span> · <span class="c-work">${c('work')} working</span> · <span class="c-wait">${c('wait')} waiting</span> · ${c('ns')} not started</div></div></div>`}).join('')}

/* ---------- drawings ---------- */
function planSVG(d){let s=0;for(const c of d.code+d.title)s=(s*33+c.charCodeAt(0))%997;const el=/^(CD|KD|WE|TE|DD|CS|ST)$/.test(d.code),ce=/^(FC|FCS|LT)$/.test(d.code),ee=/^(EL|SB|LC|AV|AC)$/.test(d.code);
 const k='stroke="currentColor" fill="none"';let g='';
 if(el){const n=3+s%3;g=`<rect x="40" y="40" width="320" height="200" ${k} stroke-width="2.200"/>`;for(let i=1;i<n;i++)g+=`<path d="M${40+i*320/n} 40v200" ${k}/>`;g+=`<path d="M40 90h320" ${k}/>`;for(let i=0;i<n;i++)g+=`<circle cx="${40+(i+.5)*320/n+18}" cy="165" r="3" ${k}/>`;g+=`<path d="M40 262h320M40 256v12M360 256v12M20 40v200M14 40h12M14 240h12" ${k} stroke-width=".800"/><text x="200" y="278" class="dim">${2400+s%5*150}</text><text x="12" y="144" class="dim" transform="rotate(-90 12 144)">2400</text>`}
 else{const x=140+s%80,y=120+s%50;g=`<path d="M40 40h320v200H40z" ${k} stroke-width="3"/><path d="M${x} 40v${y-40}M40 ${y}h${x-70}M${x-30} ${y}h30M${x} ${y}h${360-x-60}M${x+90} ${y}v${240-y}" ${k} stroke-width="2"/>
  <path d="M${x-70} ${y}a40 40 0 0 1 40 -40" ${k} stroke-width=".800" stroke-dasharray="3 3"/><path d="M40 262h320M40 256v12M360 256v12" ${k} stroke-width=".800"/><text x="200" y="278" class="dim">${9600+s%7*200}</text>`;
  if(ce)g+=`<rect x="60" y="60" width="${x-80}" height="${y-80}" ${k} stroke-dasharray="6 4"/><rect x="${x+20}" y="60" width="${320-x}" height="${y-80}" ${k} stroke-dasharray="6 4"/><rect x="60" y="${y+20}" width="${x+10}" height="${200-y}" ${k} stroke-dasharray="6 4"/>`;
  if(ee)for(let i=0;i<9;i++)g+=`<circle cx="${60+(s*(i+3)*17)%280}" cy="${55+(s*(i+5)*13)%170}" r="4" ${k}/><path d="M${60+(s*(i+3)*17)%280-4} ${55+(s*(i+5)*13)%170}h8" ${k}/>`;
  if(!ce&&!ee)g+=`<rect x="56" y="56" width="50" height="26" ${k}/><rect x="${x+30}" y="60" width="70" height="40" ${k}/><circle cx="${x+65}" cy="${y+60}" r="18" ${k}/><rect x="60" y="${y+30}" width="60" height="34" ${k}/>`}
 return `<svg viewBox="0 0 400 290" class="plan" aria-hidden="true">${g}</svg>`}
function dwgPaper(d,rev){const p=pOf(d.pid),r=rev||cur(d),st=r.st==='released'?'RELEASED':r.st==='superseded'?'SUPERSEDED':r.st==='approved'?'APPROVED':'NOT RELEASED';
 return `<div class="paper"><div class="stamp ${r.st}">${st}<small>REV ${r.n}${r.relOn!=null?' · '+fd(r.relOn):''}</small></div>${planSVG(d)}
  <div class="tblock"><div class="tb-logo">${LOGO}</div><div><span>Project</span><b>${esc(p.name)}</b></div><div><span>Drawing</span><b>${esc(d.title)}</b></div><div><span>Sheet</span><b class="mono">${sheetNo(d)}</b></div><div><span>Rev</span><b class="mono">${r.n}</b></div><div><span>Drawn</span><b>${esc(stf(d.ds).n)}</b></div><div><span>Checked</span><b>${r.apprBy?esc(stf(r.apprBy).n):'—'}</b></div></div></div>`}
function dwgRow(d,dev,showP){const p=pOf(d.pid),r=cur(d),s=DS[d.st],w=p.lines.filter(l=>l.st==='wait'&&l.cause==='drawing'&&l.ref===d.id).length,un=d.st==='released'?r.rc.filter(x=>x.opened==null).length:0,q=d.q.filter(x=>!x.ans).length;
 return `<button type="button" class="rw lk" data-a="dwg" data-v="${d.id}">${sht(d)}<div class="m"><div class="t1"><span class="tx">${esc(d.title)}</span></div>
  <div class="t2">${showP?esc(p.name)+' · ':''}${d.t?esc(TX[d.t].n):'General'} · ${esc(stf(d.ds).n)}${d.st!=='released'?` · <span class="${d.due<0?'c-bad':d.due<=1?'c-wait':''}">due ${dueW(d.due)}</span>`:` · released ${fd(r.relOn)}`}</div>
  ${w||un||q?`<div class="t2">${w?`<span class="c-wait">${ic('pause')}${plural(w,'line')} waiting</span> `:''}${un?`<span class="c-bad">${ic('eye')}${un} not opened</span> `:''}${q?`<span class="c-work">${ic('info')}${plural(q,'question')}</span>`:''}</div>`:''}</div>
  <div class="r">${pill(s[0],s[1])}</div></button>`}
function dwgDetail(d,dev){const p=pOf(d.pid),r=cur(d),s=DS[d.st],w=p.lines.filter(l=>l.st==='wait'&&l.cause==='drawing'&&l.ref===d.id);
 let act='';
 if(d.st==='to_draw')act=Bt('Start drawing','dstart',d.id,'','edit')+Bt(DB.set.approval?'Upload PDF and send for approval':'Upload PDF and release','sheet','sendappr|'+d.id,'gold','send');
 if(d.st==='in_progress')act=Bt(DB.set.approval?'Upload PDF and send for approval':'Upload PDF and release','sheet','sendappr|'+d.id,'gold','send');
 if(d.st==='awaiting')act=can('approve')?Bt('View PDF','view',d.id,'','eye')+Bt('Approve','approve',d.id,'gold','check'):Bt('View PDF','view',d.id,'','eye')+`<span class="note wait in">${ic('clock')}Waiting for ${esc(stf(p.principal).n)} to approve</span>`;
 if(d.st==='approved')act=Bt('View PDF','view',d.id,'','eye')+Bt('Release','release',d.id,'gold','send');
 if(d.st==='released')act=Bt('View PDF','view',d.id,'','eye')+Bt('New revision','newrev',d.id,'','plus');
 const rc=d.st==='released'?r.rc.map(x=>{const cl=x.to==='client',nm=cl?p.client.n||'Client':agN(x.to);return `<div class="rw"><div class="m"><div class="t1">${av(nm,'sm')}<span>${esc(nm)}</span>${cl?pill('client','gold'):''}</div><div class="t2">sent ${fd(x.sent)} on WhatsApp and in the app</div></div><div class="r">${x.opened!=null?`<span class="c-ok f12 b">${ic('check')}opened ${fd(x.opened)}</span>`:`<span class="c-bad f12 b">not opened</span>${Bt('Remind','remind',(cl?'client':x.to)+'|'+p.id+'|Please open '+sheetNo(d)+' '+d.title+'.','sm wa','wa')}`}</div></div>`}).join(''):'';
 const cd=r.client?(r.client.dec==='pending'?`<div class="note wait">${ic('clock')}Client approval pending since ${fd(r.relOn)}.</div>`:r.client.dec==='approved'?`<div class="note ok">${ic('check')}<span>Approved by <b>${esc(r.client.by)}</b> on ${fdw(r.client.on)}, ${r.client.at}. The tap is the record; no signature.</span></div>`:''):'';
 const revs=d.revs.slice().reverse().map(x=>`<div class="tl ${x.st}"><i class="rev">${x.n}</i><div><div class="t1">Revision ${x.n} ${pill({draft:'Draft',awaiting:'Awaiting approval',approved:'Approved',released:'Released',superseded:'Superseded'}[x.st],{draft:'plain',awaiting:'wait',approved:'gold',released:'ok',superseded:'plain'}[x.st])}</div>
   <div class="t2">${x.note?esc(x.note)+'<br>':''}${x.back?'<span class="c-bad">Sent back: '+esc(x.back)+'</span><br>':''}${x.sentBy?'sent by '+esc(stf(x.sentBy).n)+' '+fd(x.sentOn):''}${x.apprBy&&x.apprOn!=null?' · approved by '+esc(stf(x.apprBy).n)+' '+fd(x.apprOn):''}${x.relOn!=null?' · released '+fd(x.relOn):''}</div>
   ${x.client&&x.client.dec==='change'?`<div class="note bad sm">${ic('edit')}<span>Change asked by ${esc(x.client.by)} on ${fd(x.client.on)}, ${x.client.at}: “${esc(x.client.note)}”</span></div>`:''}</div></div>`).join('');
 /* the questions on this drawing, one thread per asker, as the Questions section shows them: answered here, or opened there */
 const qs=qThreads([d.pid]).filter(t=>t.d.id===d.id).map(t=>`<div class="q thq"><div class="thqh"><b>${esc(thName(t))}</b>${t.open?pill(t.open>1?t.open+' to answer':'to answer','bad'):''}${Bt('Open as a chat','thread',t.id,'sm ghost','chat')}</div>${thBubbles(t)}
   ${t.open?`<div class="qa">${fin(dev,thKey(t.id),'Type the answer…')}${Bt('Answer','thsend',t.id,'sm gold')}</div>`:''}</div>`).join('');
 const nq=d.q.filter(q=>!q.ans).length,qcard=card('Questions'+(nq?` <span class="cnt bad">${nq} to answer</span>`:''),Bt('Log a question from a call','sheet','logq|'+d.id,'sm ghost','plus'),qs||empty('No question on this drawing.','info'),nq?'hot':'');
 return `<div class="stack dd"><div class="ddh"><button type="button" class="shtb" data-a="view" data-v="${d.id}" aria-label="View the sheet">${sht(d,'md')}</button><div class="m"><div class="lbl">${sheetNo(d)} · ${d.t?esc(TX[d.t].n):'General set'}</div><h2 class="serif">${esc(d.title)}</h2><div class="t2">${esc(p.name)} · drawn by ${esc(stf(d.ds).n)} · ${d.st==='released'?'released '+fd(r.relOn):'due '+fdw(d.due)}</div>
   <div class="chips ro">${pill(s[0],s[1])}${d.forClient?pill('for client','gold'):''}${d.needsApproval?pill('client approves','plain'):''}</div></div></div>
  <div class="actbar">${act}</div>${nq?qcard:''}
  ${w.length?`<div class="note wait">${ic('pause')}<span><b>${plural(w.length,'work line')} waiting</b> for this drawing: ${esc(w.map(l=>entN(p,l.e)+' ('+TX[l.t].s+')').join(', '))}</span></div>`:''}${cd}
  ${d.st==='released'?card('Sent to',`<span class="mu f12">${r.rc.filter(x=>x.opened!=null).length} of ${r.rc.length} opened</span>`,`<div class="rows">${rc}</div>`):''}
  ${nq?'':qcard}
  ${card('Revisions',`<span class="mu f12">receivers only ever see the current one</span>`,`<div class="tls">${revs}</div>`)}</div>`}

/* ---------- points and MOM ---------- */
/* a point's photos as small pictures: the one taken when it was raised and, once it is closed, the one taken after.
   On the desk the larger picture shows while the pointer rests on one; on a phone a tap opens it. */
const ptThumbs=x=>x.photo||x.cphoto?`<span class="pths">${x.photo?phOf('point',x):''}${x.cphoto?phOf('point',x,1):''}</span>`:'';
/* the desk's log of points: one line per point, as the MOM register was always kept (number, visit, area, what, for whom,
   who raised it and when, by when, the photo, where it stands), with the photo to look at without opening anything */
function ptTable(list,dev,o){o=o||{};if(!list.length)return empty('Nothing here.');
 const line=x=>{const p=pOf(x.pid),v=x.vid?visOf(x.vid):null,open=x.st==='open',late=open&&x.due!=null&&x.due<0;
  return `<tr class="${x.st}"><td class="ar">${kn(x.n)}</td><td class="nw">${v?'Visit '+v.no:x.legacy?'earlier':'office'}</td>${o.proj?`<td>${esc(p.name)}</td>`:''}<td>${x.e?esc(entN(p,x.e)):'<span class="mu">Whole site</span>'}${x.t&&TX[x.t]?`<div class="t2">${esc(TX[x.t].n)}</div>`:''}</td>
   <td class="ptc"><span class="lkm" role="button" tabindex="0" data-a="ptview" data-v="${x.id}"><span class="tx">${esc(x.text)}</span></span>${x.fresh&&open&&x.vid&&x.kind!=='staff'?' '+pill('new','gold'):''}${!open&&x.note?`<div class="t2 c-ok">${esc(x.note)}</div>`:open&&x.rev==='check'?`<div class="t2 c-gold">marked done${x.doneOn!=null?' '+fd(x.doneOn):''}${x.note?': '+esc(x.note):''}</div>`:open&&x.rev==='change'?`<div class="t2 c-bad">change asked: ${esc(x.chg)}</div>`:open&&x.kind==='client'&&!x.confirmed?'<div class="t2 c-wait">not shown to the client until the office confirms</div>':x.pending?'<div class="t2 c-wait">saved on the phone · waiting to go</div>':''}</td>
   <td><b class="pty k-${x.kind}">${esc(partyName(p,x))}</b></td><td>${x.by?esc(stf(x.by).n):''}</td><td class="nw">${x.on!=null?fd(x.on):v?fd(v.date):''}</td>
   <td class="nw">${open?`<span class="due ${dueCls(x.due)}">${dueW(x.due)}</span>`:x.closedOn!=null?`<span class="mu">closed ${fd(x.closedOn)}</span>`:''}</td><td>${ptThumbs(x)}</td>
   <td>${open?(x.kind==='client'&&!x.confirmed?pill('to confirm','wait'):x.rev==='check'?pill('to check','gold','cam'):x.rev==='change'?pill('change asked','bad'):late?pill('past date','bad'):pill('open','work')):pill(x.doneBy?'done':'closed','ok','check')}${x.doneBy&&x.rev!=='change'?`<div class="t2">${esc(x.doneBy)}</div>`:''}</td>
   <td class="ar nw">${!open||o.ro?'':x.kind==='client'&&!x.confirmed?Bt('Confirm','confirmpt',x.id,'sm gold'):x.rev==='check'?Bt('Check','ptview',x.id,'sm gold','eye'):Bt('Close','closept',x.id,'sm')}</td></tr>`};
 return `<div class="tw"><table class="tb ptlog"><thead><tr><th class="ar">No</th><th>Visit</th>${o.proj?'<th>Project</th>':''}<th>Area</th><th>Point</th><th>For</th><th>Raised by</th><th>On</th><th>Due</th><th>Photo</th><th>Status</th><th></th></tr></thead><tbody>${list.map(line).join('')}</tbody></table></div>`}
/* the same points: a log table on the desk, rows on a phone */
const ptList=(list,dev,o)=>dev&&!dev.phone?ptTable(list,dev,o):`<div class="rows">${list.map(x=>ptRow(x,dev,o)).join('')||empty('Nothing here.')}</div>`;
function ptRow(x,dev,o){o=o||{};const p=pOf(x.pid),nm=partyName(p,x),v=x.vid?visOf(x.vid):null;
 return `<div class="rw pt ${x.st}">${kn(x.n)}<div class="m lkm" role="button" tabindex="0" data-a="ptview" data-v="${x.id}"><div class="t1"><span class="tx">${esc(x.text)}</span></div>
  <div class="t2">${x.fresh&&x.st==='open'&&x.vid&&x.kind!=='staff'?pill('new','gold')+' ':''}<b class="pty k-${x.kind}">${esc(nm)}</b>${x.e?' · '+esc(entN(p,x.e)):''}${o.proj?' · '+esc(p.name):''}${v?' · visit '+v.no:x.legacy?'':' · raised from the office'}${x.legacy?' · moved from the earlier MOM':''}</div>
  ${x.st==='closed'?`<div class="t2 c-ok">${ic('check')}${x.doneBy?'done by '+esc(x.doneBy)+' · ':'closed '}${fd(x.closedOn)}${x.note?' · '+esc(x.note):''}${x.photo&&x.cphoto?' · before and after':''}</div>`:x.rev==='check'?`<div class="t2 c-gold">${ic('cam')}marked done${x.doneBy?' by '+esc(x.doneBy):''}${x.doneOn!=null?' · '+fd(x.doneOn):''} · look and decide</div>`:x.rev==='change'?`<div class="t2 c-bad">${ic('refresh')}change asked: ${esc(x.chg)}</div>`:x.kind==='client'&&!x.confirmed?`<div class="t2 c-wait">${ic('eye')}not shown to the client until the office confirms</div>`:x.pending?`<div class="t2 c-wait">${ic('off')}saved on the phone · waiting to go</div>`:''}</div>
  <div class="r">${ptThumbs(x)}${x.st==='open'?`<span class="due ${dueCls(x.due)}">${dueW(x.due)}</span>${x.sent&&x.kind!=='staff'?`<span class="tick" title="sent">${ic('check')}${ic('check')}</span>`:''}${o.ro?'':x.kind==='client'&&!x.confirmed?Bt('Confirm','confirmpt',x.id,'sm gold'):x.rev==='check'?Bt('Check','ptview',x.id,'sm gold'):Bt('Close','closept',x.id,'sm')}`:''}</div></div>`}
function forOptions(p){const o=[...new Set(p.plan.filter(x=>x.ag).map(x=>x.ag))].map(a=>[a,agN(a).split(' ')[0],'agency']);o.push(['client','Client','client']);
 [...new Set([p.principal,...p.designers,...p.coords])].forEach(s=>o.push([s,stf(s).n,'staff']));return o}
function momCapture(v,dev){const p=pOf(v.pid),f=dev.f,opts=forOptions(p);if(f.m_vendor)opts.push(['vendor',f.m_vendor,'vendor']);if(!opts.some(o=>o[0]===f.m_for))f.m_for=opts[0][0];if(f.m_due==null)f.m_due=2;if(f.m_area&&!p.ents.some(e=>e.id===f.m_area))f.m_area=null;
 const here=DB.points.filter(x=>x.vid===v.id),earlier=DB.points.filter(x=>x.pid===p.id&&x.st==='open'&&x.vid!==v.id&&!(x.kind==='staff')),grp={};
 earlier.forEach(x=>{const k=partyName(p,x);(grp[k]=grp[k]||[]).push(x)});
 const sendKeys=[...new Set(here.filter(x=>x.st==='open'&&x.kind==='agency').map(x=>x.party))],freshOf=k=>here.filter(x=>x.party===k&&x.st==='open'&&x.fresh).length,allOf=k=>here.filter(x=>x.party===k&&x.st==='open').length;
 const pend=here.filter(x=>x.pending).length+UI.outbox.length;
 return `<div class="momc"><div class="momh"><div><div class="lbl">Visit ${v.no} · ${fdw(v.date)}</div><h2 class="serif">${esc(p.name)}</h2></div>${UI.offline?`<span class="pill wait">${ic('off')}offline · ${pend} waiting to go</span>`:`<span class="pill ok">${ic('check')}saved</span>`}</div>
  ${earlier.length?`<details class="earlier" ${f.m_early===false?'':'open'}><summary><span class="lbl">Open from earlier</span><span class="f12">${Object.keys(grp).map(k=>`${esc(k.replace(/^(Mr\.|Mrs\.|Dr\.)\s*/,'').split(' ')[0])} <b>${grp[k].length}</b>`).join(' · ')}</span></summary>${ptList(earlier,dev)}</details>`:''}
  <div class="lbl mt">This visit · ${plural(here.length,'point')}</div>${here.length?ptList(here,dev):`<div class="rows"><div class="empty sm">${ic('mom')}<span>Write the first point below. Under ten seconds each.</span></div></div>`}
  <div class="dock"><div class="composer"><div class="pickrow">${pickBtn(dev,'for','m_for',p.id,forLabel(p,f.m_for,f.m_vendor),'user',v.id)}${pickBtn(dev,'area','m_area',p.id,areaLabel(p,f.m_area),'pin')}</div>
   <p class="keep">${ic('lock')}<span>Both stay for the next points, until you change them.</span></p>
   <div class="ctext">${fin(dev,'m_text','Type or speak the point…')}<button type="button" class="camb ${f.m_photo?'on':''}" data-a="tog" data-v="m_photo" aria-label="${f.m_photo?'Added: tap to remove it':'Photo or video'}" aria-pressed="${!!f.m_photo}">${f.m_photo&&pickedImg('m_photo')?pickedTag('m_photo'):ic(f.m_photo?'check':'cam')}<span>${f.m_photo?'Added':'Photo · video'}</span></button></div>
   <div class="cr dt"><span class="lbl">Due</span>${dueChips(dev,'m_due',[[0,'Today'],[1,'Tmrw'],[2,dueW(2)],[5,dueW(5)],[7,fd(7)]],'scroll')}${Bt('Add','addpt',v.id,'gold','plus')}</div></div>
  <div class="sendbar"><span class="lbl">Send on WhatsApp</span><div class="chips">${sendKeys.map(k=>`<button type="button" class="btn sm wa" data-a="sendparty" data-v="${v.id}|${k}">${ic('wa')}<span>${esc(agN(k).split(' ')[0])} (${freshOf(k)||allOf(k)})${freshOf(k)?'':' ✓'}</span></button>`).join('')||'<span class="mu f12">Points for an agency appear here to send.</span>'}
   ${sendKeys.length>1?Bt('All','sendall',v.id,'sm wa','send'):''}${Bt('PDF','pdf','mom|'+v.id+'|all','sm ghost','file')}${v.st==='open'?Bt('Finish visit','finishvisit',v.id,'sm pri','check'):''}</div></div></div></div>`}
/* ---------- visits, by date ----------
   All of them, the latest first; or one day, chosen from the calendar: the visits held that day and, with them, the
   visits whose points fall due that day, so the person on site opens that visit and closes what was promised for today. */
function visitRow(v,dev,o){o=o||{};const p=pOf(v.pid),n=DB.points.filter(q=>q.vid===v.id),op=n.filter(q=>q.st==='open'),ck=op.filter(q=>q.rev==='check').length,late=op.filter(q=>q.due!=null&&q.due<0).length,dd=o.day!=null?op.filter(q=>q.due===o.day).length:0;
 return `<div class="rw vis"><span class="cal"><i>${MON[dt(v.date).getUTCMonth()]}</i><b>${dt(v.date).getUTCDate()}</b></span><div class="m"><div class="t1">${o.proj?esc(p.name)+' · visit '+v.no:'Visit '+v.no} ${v.st==='open'?pill('open','work'):''}${dd?pill(plural(dd,'point')+' due '+(o.day===0?'today':fd(o.day)),o.day<0?'bad':'wait','clock'):''}</div>
   <div class="t2">${fdw(v.date)}${v.by?' · by '+esc(stf(v.by).n):''} · ${plural(n.length,'point')} · ${op.length} open${ck?` · <b class="c-gold">${ck} to check</b>`:''}${late?` · <b class="c-bad">${late} past date</b>`:''}${o.att&&v.att.length?' · present: '+esc(v.att.join(', ')):''}</div></div>
  <div class="r">${Bt('PDF','pdf','mom|'+v.id+'|all','sm ghost','file')}${Bt('Open','openvisit',v.id,'sm')}</div></div>`}
function visitsCard(dev,pid,right){const pids=pid?[pid]:myPids(),day=dev.vd==null||dev.vd===''?null:+dev.vd,all=DB.visits.filter(v=>pids.includes(v.pid)).sort((a,b)=>b.date-a.date||b.no-a.no);
 const pick=`<div class="chips vdc"><button type="button" class="chip" data-a="ui" data-v="vd=" aria-pressed="${day==null}">All</button><button type="button" class="chip" data-a="ui" data-v="vd=0" aria-pressed="${day===0}">Today</button><button type="button" class="chip calc" data-a="cal" data-v="ui|vd|${pid||0}" aria-pressed="${day!=null&&day!==0}" aria-label="Choose a day from the calendar">${ic('cal')}${day!=null&&day!==0?esc(fdw(day)):'Date'}</button></div>`;
 let body;
 if(day==null){const some=dev.vall?all:all.slice(0,8);body=`<div class="rows">${some.map(v=>visitRow(v,dev,{proj:!pid,att:!!pid})).join('')||empty('No visit yet. Start the first MOM.','mom')}</div>${all.length>some.length?`<button type="button" class="btn sm ghost blk" data-a="ui" data-v="vall=1">${ic('down')}<span>Show all ${all.length} visits</span></button>`:''}`}
 else{const due=DB.points.filter(x=>pids.includes(x.pid)&&x.st==='open'&&x.due===day).sort((a,b)=>a.pid-b.pid||a.n-b.n),held=all.filter(v=>v.date===day),from=all.filter(v=>v.date!==day&&due.some(x=>x.vid===v.id));
  body=`<div class="lbl">Held on ${fdw(day)} ${dt(day).getUTCFullYear()}</div><div class="rows">${held.map(v=>visitRow(v,dev,{proj:!pid,att:!!pid,day})).join('')||`<div class="empty sm">${ic('mom')}<span>No visit on this day.</span></div>`}</div>
   <div class="lbl mt">Due on this day · ${plural(due.length,'point')}</div>${from.length?`<div class="rows">${from.map(v=>visitRow(v,dev,{proj:!pid,day})).join('')}</div>`:''}${due.length?ptList(due,dev,{proj:!pid}):`<div class="rows"><div class="empty sm">${ic('check')}<span>Nothing falls due on this day.</span></div></div>`}`}
 return card('Visits',pick+(right||''),body,'visc')}

/* ---------- questions: every conversation about a drawing, in one place ----------
   A row says who asks, what, and what it is about; the thread says it in full (the project, the drawing, the work it
   belongs to) and is answered where it stands, like a chat. */
function qRow(t,dev,cur){const d=t.d,p=pOf(d.pid),nm=thName(t),ms=thMsgs(t),l=ms[ms.length-1],when=l?(l.on===0?(l.at||'today'):fd(l.on)):'';
 return `<button type="button" class="rw lk qrow ${t.open?'unr':''} ${cur?'cur':''}" data-a="thread" data-v="${esc(t.id)}">${av(nm,'sm')}<div class="m"><div class="t1"><span class="tx">${esc(nm)}</span>${t.open?pill(t.open>1?t.open+' to answer':'to answer','bad'):''}<span class="mu f12 nw qwh">${esc(when)}</span></div>
  <div class="t2 qtx">${l?(l.k==='out'?'<b>Revert:</b> ':'')+esc(l.text||'Photo'):''}</div><div class="t2"><b class="c-gold">${esc(p.name)}</b> · ${sheetNo(d)} ${esc(d.title)}${d.t&&TX[d.t]?' · '+esc(TX[d.t].n):''}</div></div></button>`}
function thInfo(t){const d=t.d,p=pOf(d.pid),r=cur(d),nm=thName(t),who=[...new Set(t.qs.filter(q=>q.via!=='revert'&&q.byName).map(q=>q.byName))].filter(n=>n!==nm).join(', ');
 return `<div class="thinfo"><button type="button" class="shtb" data-a="view" data-v="${d.id}" aria-label="View the sheet">${sht(d,'md')}</button><div class="m"><div class="lbl">Question on a drawing · ${sheetNo(d)}</div><h3>${esc(d.title)}</h3>
  <div class="kv sm"><div><span>Project</span><b>${esc(p.name)}</b></div><div><span>Work</span><b>${d.t&&TX[d.t]?esc(TX[d.t].n):'General set'}${d.e&&entN(p,d.e)?' · '+esc(entN(p,d.e)):''}</b></div>
   <div><span>Asked by</span><b>${esc(nm)}${t.by==='client'?' · client':''}${who?' · '+esc(who):''}</b></div><div><span>Drawing</span><b>revision ${r.n} · ${DS[d.st][0].toLowerCase()}${d.st==='released'&&r.relOn!=null?' '+fd(r.relOn):''}</b></div></div>
  <div class="chips">${Bt('View the sheet','view',d.id,'sm','eye')}${Bt('Open the drawing','dwg',d.id,'sm ghost','dwg')}</div></div></div>`}
const thKey=id=>'th_'+String(id).replace(/\W/g,'_');
const thBubbles=t=>thMsgs(t).map(m=>m.k==='in'?`<div class="qb in"><div class="lbl">${esc(m.q.byName)} · ${m.on===0?'today':fd(m.on)}${m.at?' · '+esc(m.at):''}${m.q.via==='office'?' · logged from a call':''}</div>${esc(m.text)}${m.q.photo?phOf('question',m.q):''}</div>`
   :`<div class="qb out"><div class="lbl">${esc(stf(m.q.ansBy).n)} · ${m.on===0?'today':fd(m.on)}${m.at?' · '+esc(m.at):''}</div>${esc(m.text)}</div>`).join('');
function thView(t,dev){const nm=thName(t),k=thKey(t.id);
 return `<div class="momc chat thv">${thInfo(t)}<div class="q thm">${thBubbles(t)}</div>
  <div class="dock"><div class="composer"><div class="lbl">${t.open?(t.open>1?t.open+' questions wait for your answer':'Answer '+esc(nm)):'Write to '+esc(nm)}</div>
   <div class="ctext">${fin(dev,k,t.open?'Type the answer…':'Type a message…')}<button type="button" class="ib snd" data-a="thsend" data-v="${esc(t.id)}" aria-label="Send">${ic('send')}</button></div></div></div></div>`}
function pdfDoc(kind,a,b,o){ /* mom|vid|party  ·  open|pid  ·  points|pid|party (o.v visit, o.st open or all) */
 let p,title,meta,rows;
 if(kind==='points'){o=o||{};p=pOf(a);const v=o.v?visOf(o.v):null;rows=DB.points.filter(x=>x.pid===p.id&&(!v||x.vid===v.id)&&(b==='all'||partyKey(x)===b)&&(o.st==='all'||x.st==='open'));title=v?'Minutes of meeting':'Points';
  meta=[['Project',p.name],['Visit',v?v.no+' · '+fdw(v.date):'All visits'],['For',b==='all'?'All parties':rows[0]?partyName(p,rows[0]):''],[o.st==='all'?'Points':'Open',rows.length]]}else
 if(kind==='mom'){const v=visOf(a);p=pOf(v.pid);rows=DB.points.filter(x=>x.vid===v.id&&(b==='all'||partyKey(x)===b));title='Minutes of meeting';meta=[['Project',p.name],['Visit',v.no+' · '+fdw(v.date)],['For',b==='all'?'All parties':agN(b)],['Present',v.att.join(', ')]]}
 else{p=pOf(a);rows=DB.points.filter(x=>x.pid===p.id&&x.st==='open');title='Open points';meta=[['Project',p.name],['As on',fdw(0)],['Open',rows.length],['Site',p.area]]}
 return `<div class="pdf"><div class="pdfh"><div class="pl">${LOGO}</div><div><b>${title}</b><span>Revert Architects · Ahmedabad</span></div></div><div class="pdfm">${meta.map(m=>`<div><span>${m[0]}</span><b>${esc(m[1])}</b></div>`).join('')}</div>
  <table><thead><tr><th>No</th><th>Point</th><th>For</th><th>Area</th><th>By</th></tr></thead><tbody>${rows.map(x=>`<tr><td class="mono">${x.n}</td><td>${esc(x.text)}${x.fresh&&x.st==='open'?' <b class="new">NEW</b>':''}${x.photo?phOf('point',x):''}${x.st==='closed'?' <i>(closed)</i>':''}</td><td>${esc(partyName(p,x))}</td><td>${esc(entN(p,x.e))}</td><td class="mono">${fd(x.due)}</td></tr>`).join('')||'<tr><td colspan="5">No points.</td></tr>'}</tbody></table>
  <div class="pdff">A point agreed on site is a MOM point in the app. · Page 1 of 1</div></div>`}

/* ---------- bills ---------- */
function billRow(b,dev,showP){const p=pOf(b.pid),s=BS[b.st];return `<button type="button" class="rw lk" data-a="bill" data-v="${b.id}"><span class="mi">${ic('bill')}</span><div class="m"><div class="t1">${esc(agN(b.ag))}<span class="mu f12"> · ${esc(TX[b.t].n)}</span></div><div class="t2">${showP?esc(p.name)+' · ':''}${esc(b.what)}</div>
  <div class="t2">billed to <b class="${b.billedTo==='client'?'c-gold':'c-work'}">${b.billedTo==='client'?'the client':'Revert'}</b>${b.no?' · '+esc(b.no):''}${b.st==='asked'?' · asked '+fd(b.askedOn):b.subOn!=null?' · submitted '+fd(b.subOn):''}</div></div>
  <div class="r">${b.amount!=null?money(b.amount):''}${pill(s[0],s[1])}</div></button>`}
function moneyView(list){const by={};list.filter(b=>b.amount!=null&&b.st!=='asked'&&b.st!=='returned').forEach(b=>{const k=b.ag,o=by[k]=by[k]||{billed:0,toC:0,toR:0,pC:0,pR:0,rec:0};o.billed+=b.amount;o[b.billedTo==='client'?'toC':'toR']+=b.amount;
   b.pay.forEach(x=>{o[x.by==='client'?'pC':'pR']+=x.amount;if(x.by==='revert'&&b.billedTo==='client')o.rec+=x.amount})});
 const T={billed:0,toC:0,toR:0,pC:0,pR:0,rec:0},ks=Object.keys(by);ks.forEach(k=>Object.keys(T).forEach(f=>T[f]+=by[k][f]));const un=o=>o.billed-o.pC-o.pR;
 if(!ks.length)return empty('No bill is on record yet.','bill');
 return `<div class="kpis in"><div class="kpi"><div class="lbl">Billed</div><b class="num">${inr(T.billed)}</b></div><div class="kpi"><div class="lbl">Paid</div><b class="num c-ok">${inr(T.pC+T.pR)}</b></div><div class="kpi"><div class="lbl">Unpaid</div><b class="num c-bad">${inr(un(T))}</b></div><div class="kpi"><div class="lbl">To recover from clients</div><b class="num c-wait">${inr(T.rec)}</b></div></div>
  <div class="tw"><table class="tb"><thead><tr><th>Agency</th><th class="ar">Billed</th><th class="ar">To client</th><th class="ar">To Revert</th><th class="ar">Paid by client</th><th class="ar">Paid by Revert</th><th class="ar">Unpaid</th><th class="ar">To recover</th></tr></thead><tbody>
  ${ks.map(k=>{const o=by[k];return `<tr><td><b>${esc(agN(k))}</b></td><td class="ar num">${inr(o.billed)}</td><td class="ar num">${inr(o.toC)}</td><td class="ar num">${inr(o.toR)}</td><td class="ar num c-ok">${inr(o.pC)}</td><td class="ar num c-ok">${inr(o.pR)}</td><td class="ar num ${un(o)?'c-bad b':''}">${inr(un(o))}</td><td class="ar num ${o.rec?'c-wait b':''}">${inr(o.rec)}</td></tr>`}).join('')}</tbody></table></div>
  <p class="mu f12">“To recover” = paid by Revert on a bill addressed to the client. A register only; nothing is posted to accounts.</p>`}

/* ---------- the conversation on a point (owner's request, 30 Nov 2026): lines, photos and voice notes, as on WhatsApp.
   The office and the agency of the point write; it stays on the point. pmUrl is where a photo or a voice note is read
   from: the preview keeps it in the page, the desk and the app read it from the server. ---------- */
let pmUrl=function(m,size){return size==='poster'?(m.thumb||''):m.url||''};
const vidTile=(poster,secs,size,attrs,cls,busy)=>`<span class="vtile ${cls||''}" role="button" tabindex="0" ${attrs||''}>${poster?`<img alt="" loading="lazy" src="${esc(poster)}">`:''}<i class="vplay">${busy?'<i class="vspin"></i>':ic('play')}</i><i class="vmeta">${ic('vcam')}${secs?secsTxt(secs):''}${size?(secs?' · ':'')+mb(size):''}</i></span>`;
function ptChat(x,dev,L){L=L||'en';const T=k=>tr(k,L),f=dev.f,mine=dev.id==='agency'?UI.agency:UI.user,rec=VOICE.on&&VOICE.pt===x.id,ms=x.msgs||[];
 const row=m=>{const own=m.by===mine,u=pmUrl(m);return `<div class="pm ${own?'me':''}"><div class="pmb">${own?'':`<div class="pmn">${esc(m.byName||'')}</div>`}
  ${m.k==='photo'?(u?`<button type="button" class="pmph" data-a="pmview" data-v="${x.id}|${m.id}" aria-label="${esc(T('pm_photo'))}"><img alt="" loading="lazy" src="${esc(pmUrl(m,'thumb'))}"></button>`:`<span class="pmph none">${ic('cam')}</span>`):''}
  ${m.k==='voice'?(u?`<audio class="pma" controls preload="none" src="${esc(u)}"></audio>`:`<span class="pma none">${ic('mic')} ${secsTxt(m.secs)}</span>`):''}
  ${m.k==='video'?(u||m.pending?vidTile(m.poster||m.pending?pmUrl(m,'poster'):'',m.secs,m.size||0,u?`data-a="vplay" data-v="pm|${x.id}|${m.id}" aria-label="${esc(T('pm_vid'))}"`:'','pmvt',m.pending&&!u):`<span class="pma none">${ic('vcam')} ${esc(T('pm_vid'))}</span>`):''}
  ${m.k!=='text'&&m.file===false?`<div class="pmw">${esc(T('pm_gone'))}</div>`:''}
  ${m.text?`<div class="pmt">${esc(m.text)}</div>`:''}<div class="pmw">${m.k==='voice'?secsTxt(m.secs)+' · ':''}${m.on==null||m.on===0?'':fd(m.on)+' · '}${esc(m.at||'')}${m.pending?' · '+esc(T('pm_sending')):''}</div></div></div>`};
 return `<div class="pmc"><div class="lbl">${T('pm_title')}${ms.length?' · '+ms.length:''}</div>
  <div class="pml">${ms.length?ms.map(row).join(''):`<p class="mu f12">${T('pm_none')}</p>`}</div>
  ${rec?`<div class="pmrec"><i class="recdot"></i><b class="mono" data-rec>${secsTxt(VOICE.secs)}</b><span class="m">${T('pm_rec')}</span>${Bt(T('pm_cancel'),'voicecancel',x.id,'sm ghost')}${Bt(T('pm_send'),'voicestop',x.id,'sm gold','send')}</div>`
   :`<div class="pmin"><button type="button" class="ib pmpic ${f.pm_photo?'on':''}" data-a="tog" data-v="pm_photo" aria-pressed="${!!f.pm_photo}" aria-label="${esc(T('pm_photo'))}">${f.pm_photo&&pickedImg('pm_photo')?pickedTag('pm_photo'):ic(f.pm_photo?'check':'cam')}</button>
    ${fin(dev,'pm_text',T('pm_type'))}<button type="button" class="ib pmmic" data-a="voicestart" data-v="${x.id}" aria-label="${esc(T('pm_voice'))}" title="${esc(T('pm_voice'))}">${ic('mic')}</button><button type="button" class="ib pmgo" data-a="pmsend" data-v="${x.id}" aria-label="${esc(T('pm_send'))}" title="${esc(T('pm_send'))}">${ic('send')}</button></div>`}</div>`}

/* ---------- Home › Action required: the Keep-style cards ---------- */
const fta=(dev,k,ph,rows)=>`<textarea class="inp ta" id="${dev.id}_${k}" data-m="${k}" rows="${rows||3}" placeholder="${esc(ph||'')}">${esc(dev.f[k]==null?'':dev.f[k])}</textarea>`;
const LKI={project:'folder',task:'folder',drawing:'dwg',agency:'users',client:'user',contact:'user',other:'link'};
function actWho(x){const u=UI.user;if(x.to===u&&x.by===u)return '';
 if(x.to!==u&&x.by!==u){const a=actName(x.by,x.byn),b=actName(x.to,x.ton),f1=n=>String(n).split(' ')[0];
  return `<span class="kc-who" title="Given by ${esc(a)} to ${esc(b)}">${av(b,'sm')}<span>${x.to===x.by?esc(f1(b))+"'s own":esc(f1(a))+' → '+esc(f1(b))}</span></span>`}const mine=x.to===u,o=stf(mine?x.by:x.to),n=o.id?o.n:((mine?x.byn:x.ton)||'Office');
 return `<span class="kc-who" title="${mine?'Given by ':'Given to '}${esc(o.full||n)}">${av(n,'sm')}<span>${mine?'from':'to'} ${esc(String(n).split(' ')[0])}</span></span>`}
/* one card, a row as in To do: what, when, about what, for whom; Edit for the one who made it, Done for both */
function actCard(x,dev){const late=!x.done&&x.due<0,ck=x.ck||[],on=ck.filter(c=>c.on).length,who=actWho(x),party=x.to===UI.user||x.by===UI.user;
 const when=x.done?`<span class="c-ok">done${x.doneOn!=null?' '+esc(actWhen(x.doneOn,x.doneT)):''}</span>`:`<span class="${dueCls(x.due)}">${late?'late · ':''}${esc(dueW(x.due))}</span>`;
 const meta=(x.link?`<button type="button" class="kc-lk" data-a="actlink" data-v="${esc(x.id)}" title="${esc(x.link.url||x.link.n)}">${ic(LKI[x.link.k]||'link')}<span>${esc(x.link.n)}</span></button>`:'')
  +(ck.length?`<span class="kc-ckn ${on===ck.length?'c-ok':''}" title="Checklist">${ic('list')}${on}/${ck.length}</span>`:'')+who
  +(x.at!=null?`<span class="kc-at" title="Made ${esc(fd(x.at))}${x.atT?' at '+esc(x.atT):''}">${ic('clock')}made ${esc(actWhen(x.at,x.atT))}</span>`:'');
 return `<article class="todo kc ${x.col?'k-'+x.col:''} ${x.done?'done':''} ${x.pin&&!x.done?'pinned':''}" data-a="actopen" data-v="${esc(x.id)}" tabindex="0" aria-label="${esc(x.t||x.tx||actTy(x))}">
  <span class="mi kmi">${ic(actIc(x))}</span>
  <div class="m"><div class="lbl">${esc(actTy(x))} · ${when}</div>${x.t?`<h4>${esc(x.t)}</h4>`:''}${x.tx?`<p class="kc-tx">${esc(x.tx)}</p>`:''}
   ${x.done&&x.fb?`<p class="kc-fb">${ic('check')}<span>${esc(x.fb)}</span></p>`:''}${meta?`<div class="kc-f">${meta}</div>`:''}</div>
  <div class="r">${x.done?'':`<button type="button" class="kc-pin" data-a="actpin" data-v="${esc(x.id)}" aria-pressed="${!!x.pin}" aria-label="${x.pin?'Unpin':'Pin to the top'}" title="${x.pin?'Unpin':'Pin to the top'}">${ic('tack')}</button>`}${x.ed&&!x.done?`<button type="button" class="ib sm kc-ed" data-a="actedit" data-v="${esc(x.id)}" aria-label="Edit" title="Edit">${ic('edit')}</button>`:''}${!party?'':x.done?Bt('Open again','actreopen',x.id,'sm ghost','refresh'):Bt('Done','actdone',x.id,'sm gold','check')}</div>
 </article>`}
/* the block on Home: the quick note line, the filters, the cards. cap: how many before "Show all"; full: its own screen (phone) */
function actBlock(dev,cap,full){const u=UI.user,F=dev.f,V=actView(dev),xs=V.xs,open=xs.filter(x=>!x.done),s=V.s,P=V.p?stf(V.p):null,pn=P?String(P.n).split(' ')[0]:'';
 const f=['all','me','gave','done','log'].includes(F.kf)?F.kf:'all',list=actsOf(f,V);
 const n={all:open.length,me:open.filter(x=>x.to===s).length,gave:open.filter(x=>x.to!==s&&x.by===s).length,done:xs.filter(x=>x.done).length,log:xs.length};
 const lim=cap&&!F.kall?cap:1e9,sh=list.slice(0,lim),sp=f==='log'?[]:sh.filter(x=>x.pin&&!x.done),so=sh.filter(x=>!sp.includes(x)),grid=xs=>`<div class="kgrid">${xs.map(x=>actCard(x,dev)).join('')}</div>`;
 const due=(DB.acts||[]).filter(x=>!x.done&&x.to===u&&x.due<=0).length;
 /* the search: a person's name offers that person (their whole log); any other word searches the cards */
 const q=String(F.ksq||''),qq=q.trim().toLowerCase(),people=qq&&!P?DB.staff.filter(x=>String(x.full||x.n).toLowerCase().includes(qq)).slice(0,6):[];
 const dOpen=!!(F.kdo||F.kd),dates=[['','Any date'],...(f==='done'?[]:[['late','Late']]),['today','Today'],['week',f==='done'?'Last 7 days':f==='log'?'7 days':'Next 7 days'],['custom','Custom']];
 const tabs=[['all','Open'],['me',P?'For '+pn:'For me'],['gave',P?pn+' gave':'I gave'],['done','Done'],['log','Log']];
 const filtered=!!(P||qq||F.kd);
 return `<section class="kblk">${full?'':`<div class="sech"><h3>Action required</h3>${due?pill(due+' due','bad'):''}<span class="kgap"></span>${Bt('New','actnew','','sm','plus')}</div>`}
  <div class="kq"><input class="inp" id="${dev.id}_kq" data-m="kq" value="${esc(F.kq||'')}" placeholder="Take a note…" autocomplete="off" enterkeyhint="done"><button type="button" class="ib sm" data-a="actnew" data-v="list" aria-label="New list" title="New list">${ic('list')}</button><button type="button" class="btn sm gold" data-a="actquick" title="Adds it for today, for you">${ic('plus')}<span>Add</span></button></div>
  <div class="ksr"><div class="ksq">${ic('search')}${P?`<button type="button" class="kpt" data-a="actp" data-v="" title="Back to my own cards">${av(P.n,'sm')}<span>${esc(P.full||P.n)}</span>${ic('x')}</button>`:''}<input class="inp" id="${dev.id}_ksq" data-m="ksq" data-ri="1" value="${esc(q)}" placeholder="${P?'Search '+esc(pn)+"'s cards":'Search a person or a word'}" autocomplete="off" enterkeyhint="search" aria-label="Search the cards">${q?`<button type="button" class="ib sm" data-a="set" data-v="ksq=" aria-label="Clear the search" title="Clear">${ic('x')}</button>`:''}</div>
   <button type="button" class="ib sm kdb" data-a="tog" data-v="kdo" aria-pressed="${dOpen}" aria-label="Filter by date" title="Filter by date">${ic('cal')}${F.kd?'<i class="kdd"></i>':''}</button></div>
  ${people.length?`<div class="chips scroll kpp"><span class="lbl">Person</span>${people.map(x=>`<button type="button" class="chip" data-a="actp" data-v="${esc(x.id)}" title="Every card for or by ${esc(x.full||x.n)}">${av(x.n,'sm')}${esc(x.full||x.n)}</button>`).join('')}</div>`:''}
  ${dOpen?`<div class="kdf"><div class="chips scroll">${dates.map(d=>`<button type="button" class="chip" data-a="set" data-v="kd=${d[0]}" aria-pressed="${(F.kd||'')===d[0]}">${d[1]}</button>`).join('')}</div>${F.kd==='custom'?`<div class="kdr"><span class="mu">From</span>${dueChips(dev,'kd_fr',[],'')}<span class="mu">to</span>${dueChips(dev,'kd_to',[],'')}</div>`:''}</div>`:''}
  <div class="chips scroll kf">${tabs.map(c=>`<button type="button" class="chip" data-a="set" data-v="kf=${c[0]}" aria-pressed="${f===c[0]}">${esc(c[1])}<b>${n[c[0]]}</b></button>`).join('')}</div>
  ${list.length?(sp.length&&so.length?`<div class="lbl kl">${ic('tack')}Pinned</div>${grid(sp)}<div class="lbl kl">Others</div>${grid(so)}`:grid(sh)):`<div class="card kempty">${empty(filtered?'Nothing matches. Clear the search or the date.':f==='done'?'Nothing done in the last year.':f==='gave'?'You have not given anyone a card yet.':f==='me'?'Nothing for you. Write a note above to add one.':'Nothing here yet. Write a note above: Enter adds it for today.','edit')}</div>`}
  ${list.length>lim?`<button type="button" class="btn ghost blk sm kall" data-a="actall">${ic('down')}<span>Show all ${list.length}</span></button>`:cap&&F.kall&&list.length>cap?`<button type="button" class="btn ghost blk sm kall" data-a="actall">${ic('chev')}<span>Show fewer</span></button>`:''}</section>`}

/* ---- sheets.js ---- */
/* Dialogs (desk) / bottom sheets (phone), and the onboarding wizard. */
const SHEETS={};
const cancelB=()=>Bt('Cancel','close',null,'ghost');

SHEETS.cell=(dev,s)=>{const p=pOf(s.pid),l=p.lines.find(x=>x.id===s.lid),f=dev.f,pl=planOf(p,l.t);
 const dws=DB.drawings.filter(d=>d.pid===p.id&&d.st!=='released').sort((a,b)=>(b.t===l.t)-(a.t===l.t)).map(d=>[d.id,sheetNo(d)+' '+d.title+' · '+DS[d.st][0]]);
 const ci=[...DB.drawings.filter(d=>d.pid===p.id&&d.st==='released'&&cur(d).client&&cur(d).client.dec==='pending').map(d=>[d.id,'Approve '+d.title]),...DB.points.filter(x=>x.pid===p.id&&x.kind==='client'&&x.st==='open').map(x=>[x.id,x.text])];
 const pts=DB.points.filter(x=>x.pid===p.id&&x.st==='open'&&x.e===l.e&&x.t===l.t);
 let cause='';const phs=PH[l.t]||[];
 if(phs.length){const cur=phs.findIndex(x=>String(x.id)===String(f.c_ph)),st=f.c_st,why=st==='wait'&&f.c_cause?' · '+({drawing:'a drawing',client:'the client',trade:'another trade',material:'material',other:'other'}[f.c_cause]||''):'';
  cause+=`<div class="lbl mt">Stages of the work · tap the one it is at</div><div class="stg-list">${phs.map((x,i)=>{
   const s=st==='done'?'done':st==='ns'||cur<0?'todo':i<cur?'done':i===cur?(st==='wait'?'wait':'work'):'todo';
   const word={done:'done',work:'started · working now',wait:'waiting'+why,todo:'not started'}[s];
   return `<button type="button" class="stg ${s} ${i===cur&&st!=='done'&&st!=='ns'?'cur':''}" data-a="stagepick" data-v="${x.id}" aria-pressed="${i===cur}"><span class="stg-i">${s==='done'?ic('check'):i+1}</span><span class="stg-n">${esc(x.n)}</span><span class="stg-s">${word}</span></button>`}).join('')}</div>
  <p class="mu f12 stg-help">${st==='done'?'Done: every stage is finished.':cur<0||st==='ns'?'Tap a stage to start it. The stages before it count as done.':st==='wait'?`Waiting at <b>${esc(phs[cur].n)}</b>${cur?'; '+esc(phs.slice(0,cur).map(x=>x.n).join(', '))+' done':''}. Say below what it waits for.`:`Working on <b>${esc(phs[cur].n)}</b>${cur?'; '+esc(phs.slice(0,cur).map(x=>x.n).join(', '))+' done':''}. If it cannot go on (material missing), tap Waiting.`}</p>`}
 if(f.c_st==='wait'){cause+=fld('Waiting for what? One tap, so the picture can say who must act',chips(dev,'c_cause',[['drawing','A drawing','dwg'],['client','The client','user'],['trade','Another trade','users'],['material','Material','layers'],['other','Other','more']]));
  if(f.c_cause==='drawing')cause+=fld('Which drawing',fsel(dev,'c_ref',dws,'Choose the drawing'),dws.length?'':'Every drawing of this project is released.');
  if(f.c_cause==='client')cause+=fld('Which client item',fsel(dev,'c_ref',ci,'Choose, or raise a new one below'))+fld('Or raise a new item for the client',fin(dev,'c_new','e.g. Choose the wardrobe laminate'));
  if(f.c_cause==='trade')cause+=fld('Which trade',fsel(dev,'c_ref',p.plan.filter(x=>x.t!==l.t).map(x=>[x.t,TX[x.t].n+(x.ag?' · '+agN(x.ag):' · undecided')]),'Choose the trade'));
  if(f.c_cause==='material'||f.c_cause==='other')cause+=fld('Note',fin(dev,'c_note',f.c_cause==='material'?'Which material, from whom':'What is it waiting for'))}
 return {title:entN(p,l.e)+' · '+TX[l.t].n,sub:p.name,body:`<div class="stseg">${['ns','work','wait','done'].map(k=>`<button type="button" class="c-btn ${k}" data-a="set" data-v="c_st=${k}" aria-pressed="${f.c_st===k}">${LI[k]?ic(LI[k]):'<i class="ring"></i>'}<span>${LS[k][0]}</span></button>`).join('')}</div>${cause}
  ${fld('Agency on this line',fsel(dev,'c_ag',DB.agencies.filter(a=>!a.arch&&a.tr.includes(l.t)||a.id===f.c_ag||a.id===pl.ag).map(a=>[a.id,agLbl(a)+(a.tr.includes(l.t)?'':' (other trade)')]),pl.ag?'As the project: '+agN(pl.ag):'Undecided for the project'),'Change it only when this room has a different agency, e.g. a second carpenter for the kitchen.')}
  ${pts.length?`<div class="lbl mt">Open points on this cell</div><div class="rows">${pts.map(x=>ptRow(x,dev)).join('')}</div>`:''}`,foot:cancelB()+Bt('Save','savecell',s.pid+'|'+s.lid,'gold','check')}};

SHEETS.room=(dev,s)=>{const p=pOf(s.pid),e=p.ents.find(x=>x.id===s.eid),ls=p.lines.filter(l=>l.e===e.id),pts=DB.points.filter(x=>x.pid===p.id&&x.st==='open'&&x.e===e.id),done=ls.filter(l=>l.st==='done').length;
 return {title:e.n,sub:p.name+' · '+done+' of '+ls.length+' trades done',body:`${ticks(done,ls.length,'ok',ls.filter(l=>l.st==='work').length)}<div class="lbl mt">Trades in this room · tap one to change it</div><div class="rows">${ls.map(l=>{const und=!lineAg(p,l);return `<button type="button" class="rw lk" data-a="cell" data-v="${p.id}|${l.id}"><span class="c ${l.st==='ns'&&und?'und':l.st} sm">${l.st==='ns'&&und?ic('alert'):LI[l.st]?ic(LI[l.st]):'<i class="ring"></i>'}</span><div class="m"><div class="t1">${esc(TX[l.t].n)}</div><div class="t2 ${und?'c-bad':''}">${und?'agency undecided':esc(agN(lineAg(p,l)))}${stageTxt(l)?' · <b>'+esc(stageTxt(l))+'</b>':''}${l.st==='wait'?' · <span class="c-wait">waiting for '+esc(waitText(p,l))+'</span>':''}</div></div><div class="r">${pill(LS[l.st][0],LS[l.st][1])}</div></button>`}).join('')}</div>
  ${pts.length?`<div class="lbl mt">Open points here</div><div class="rows">${pts.map(x=>ptRow(x,dev)).join('')}</div>`:''}`,foot:Bt('Raise a point here','raisehere',p.id+'|'+e.id,'','plus')+Bt('Done','close',null,'gold')}};
SHEETS.quick=(dev,s)=>{const ps=myProjects(),f=dev.f,p=pOf(f.q_pid);return {title:'What do you want to do?',sub:'Pick the site, then the act',body:`<div class="chips">${ps.map(x=>`<button type="button" class="chip" data-a="set" data-v="q_pid=${x.id}" aria-pressed="${String(f.q_pid)===String(x.id)}">${esc(x.name)}</button>`).join('')}</div>
  <div class="qgrid"><button type="button" class="qtile" data-a="qgo" data-v="mom"><span class="mi brz">${ic('mom')}</span><div>Start MOM<small>visit ${p?p.visitNo+1:''} · points with photos</small></div></button><button type="button" class="qtile" data-a="qgo" data-v="raise"><span class="mi">${ic('plus')}</span><div>Raise a point<small>from the office, no visit</small></div></button>
  <button type="button" class="qtile" data-a="qgo" data-v="bill" ${p&&p.onb?'':'disabled'}><span class="mi">${ic('bill')}</span><div>Ask for a bill<small>the agency uploads against it</small></div></button><button type="button" class="qtile" data-a="qgo" data-v="new"><span class="mi">${ic('folder')}</span><div>New project<small>onboard in six steps</small></div></button></div>`}};
SHEETS.assign=(dev,s)=>{const p=pOf(s.pid),f=dev.f,a=agOf(f.a_ag),ls=p.lines.filter(l=>l.t===s.t).length,was=(planOf(p,s.t)||{}).ag,tn=TX[s.t].n.toLowerCase();
 /* only the agencies that do this trade; one chosen earlier from another trade stays in the list so it is not lost */
 const list=DB.agencies.filter(x=>!x.arch&&x.tr.includes(s.t)||x.id===was||x.id===f.a_ag).sort((x,y)=>x.n.localeCompare(y.n));
 return {title:'Decide the '+tn+' agency',sub:p.name+' · applies to '+plural(ls,'work line'),body:(list.length?fld('Agency',fsel(dev,'a_ag',list.map(x=>[x.id,agLbl(x)+(x.tr.includes(s.t)?'':' · other trade')]),'Undecided'),'Only the agencies that do '+tn+' are listed.')
   :`<div class="note wait">${ic('users')}<span>No agency does ${esc(tn)} yet. Add one here; all agencies are kept in Setup › Agencies on the desk.</span></div>`)
  +`<div class="chips"><button type="button" class="chip" data-a="newagency" data-v="${s.pid}|${s.t}">${ic('plus')}New ${esc(tn)} agency</button></div>`
  +(a?`<div class="note ok">${ic('wa')}<span>MOM points and drawings for this trade go to <b>${esc(a.people.map(x=>x.n).join(', '))}</b> on WhatsApp, in ${({gu:'Gujarati',hi:'Hindi',en:'English'})[a.lang]}.</span></div>`
   :fld('Decide by',dueChips(dev,'a_by',[[3,fd(3)],[7,fd(7)],[14,fd(14)]]),'Past this date the project shows a blocker to the coordinators and the owner.')),foot:cancelB()+Bt('Save','saveassign',s.pid+'|'+s.t,'gold','check')}};

SHEETS.sendappr=(dev,s)=>{const d=dOf(s.id),f=dev.f,r=cur(d);return {title:(DB.set.approval?'Send for approval · ':'Release · ')+sheetNo(d),sub:d.title+' · revision '+r.n,body:
  `<button type="button" class="drop ${f.sa_file?'on':''}" data-a="tog" data-v="sa_file">${ic(f.sa_file?'file':'plus')}<span>${f.sa_file?`<b>${sheetNo(d)}_rev${r.n}.pdf</b> · 1.4 MB · tap to remove`:'Choose the PDF'}</span></button>`
  +fld('Note for the principal (optional)',fin(dev,'sa_note','What changed, what to check'))+(r.note&&d.revs.length>1?`<div class="note bad">${ic('edit')}${esc(r.note)}</div>`:'')
  +`<div class="note">${ic('info')}${DB.set.approval?'It goes to '+esc(stf(pOf(d.pid).principal).n)+'’s “To approve” list. Nothing reaches an agency or the client before approval.':'“Release needs approval” is off in Setup, so you choose the receivers next.'}</div>`,
  foot:cancelB()+Bt(DB.set.approval?'Send for approval':'Choose receivers','dosend',d.id,'gold','send')}};

SHEETS.approve=(dev,s)=>{const d=dOf(s.id),p=pOf(d.pid),r=cur(d),w=p.lines.filter(l=>l.st==='wait'&&l.cause==='drawing'&&l.ref===d.id);
 return {title:'Approve · '+sheetNo(d)+' '+d.title,sub:p.name+' · revision '+r.n+' · sent by '+stf(r.sentBy).n,wide:true,body:dwgPaper(d)+(r.note?`<div class="note">${ic('info')}${esc(r.note)}</div>`:'')
  +(w.length?`<div class="note wait">${ic('pause')}${plural(w.length,'work line')} waiting for this drawing.</div>`:'')+fld('If it must go back, say why',fin(dev,'ap_note','e.g. Loft depth to match the beam')),
  foot:Bt('Send back','sendback',d.id,'bad ghost')+Bt('Approve','doapprove',d.id,'','check')+Bt('Approve and release','doapprove',d.id+'|rel','gold','send')}};

SHEETS.release=(dev,s)=>{const d=dOf(s.id),p=pOf(d.pid),f=dev.f,own=d.t&&planOf(p,d.t)&&planOf(p,d.t).ag;
 const rows=[...new Set(p.plan.filter(x=>x.ag).map(x=>x.ag))].sort((a,b)=>(b===own)-(a===own)).map(a=>[a,agN(a),p.plan.filter(x=>x.ag===a).map(x=>TX[x.t].n).join(', ')+' · '+agOf(a).people.map(x=>x.n).join(', '),a===own?'this drawing’s trade':'']);
 if(d.forClient&&p.client.n)rows.push(['client',p.client.n,'Client'+(d.needsApproval?' · will be asked to approve':''),'marked for the client']);
 const n=rows.filter(r=>f['rc_'+r[0]]).length;
 return {title:'Release · '+sheetNo(d)+' '+d.title,sub:p.name+' · revision '+cur(d).n,body:`<div class="lbl">Receivers</div><div class="rows">${rows.map(r=>`<button type="button" class="rw lk ck" data-a="tog" data-v="rc_${r[0]}" aria-pressed="${!!f['rc_'+r[0]]}"><i class="box">${ic('check')}</i><div class="m"><div class="t1">${esc(r[1])}${r[3]?pill(r[3],'gold'):''}</div><div class="t2">${esc(r[2])}</div></div></button>`).join('')}</div>
  ${!d.forClient?`<div class="note">${ic('lock')}Not marked for the client, so the client does not receive it.</div>`:''}<div class="note ok">${ic('wa')}Each receiver gets a WhatsApp message with a secure link and a notification in the app. The first opening is recorded.</div>`,
  foot:cancelB()+`<button type="button" class="btn gold" data-a="dorelease" data-v="${d.id}" ${n?'':'disabled'}>${ic('send')}<span>Release to ${n}</span></button>`}};

SHEETS.logq=(dev,s)=>{const d=dOf(s.id),p=pOf(d.pid);return {title:'Log a question from a call',sub:sheetNo(d)+' '+d.title,body:fld('Asked by',fsel(dev,'lq_by',[...[...new Set(p.plan.filter(x=>x.ag).map(x=>x.ag))].map(a=>[a,agN(a)]),...(p.client.n?[['client',p.client.n+' (client)']]:[])],'Choose'))+fld('Question',fin(dev,'lq_text','What did they ask')),foot:cancelB()+Bt('Save','dologq',d.id,'gold','check')}};

SHEETS.point=(dev,s)=>{const p=pOf(s.pid),f=dev.f;return {title:'Raise a point',sub:p.name+' · from the office, without a visit',body:`<div class="pickrow">${pickBtn(dev,'for','rp_for',p.id,forLabel(p,f.rp_for),'user')}${pickBtn(dev,'area','rp_area',p.id,areaLabel(p,f.rp_area),'pin')}</div>`
  +fld('What is needed',fin(dev,'rp_text','e.g. Choose the kitchen platform stone'))+fld('By',dueChips(dev,'rp_due',[[0,'Today'],[1,'Tomorrow'],[2,dueW(2)],[5,dueW(5)],[7,fd(7)]]))
  +fld('Photo of the issue',photoTile(dev,'rp_photo','Photo or video','Photo added'),'It is shown beside the photo of the finished work, as before and after.')+(f.rp_for==='client'&&DB.set.clientConfirm?`<div class="note wait">${ic('eye')}Client points wait for the office to confirm before the client sees them (a setting).</div>`:''),foot:cancelB()+Bt('Add point','doraise',p.id,'gold','plus')}};
SHEETS.vendor=(dev,s)=>({title:'Point for a vendor',sub:'A supplier or anyone outside the project’s agencies',body:fld('Name',fin(dev,'vn','e.g. Asian Tiles')),foot:cancelB()+Bt('Use','dovendor',null,'gold')});
SHEETS.closept=(dev,s)=>{const x=ptOf(s.id),p=pOf(x.pid);return {title:'Close point '+x.n,sub:partyName(p,x)+' · '+x.text,body:fld('Closing note',fin(dev,'cp_note','e.g. Done, checked on site'))+fld('Photo of the finished work',photoTile(dev,'cp_photo','Photo or video','Photo added'))+(x.photo?`<div class="note">${ic('cam')}<span>This point has a photo from when it was raised. A photo added now is shown beside it as before and after.</span></div>`:''),foot:cancelB()+Bt('Close point','doclose',x.id,'gold','check')}};
/* One point, whole: what was asked, of whom, where; the photo taken then and the photo taken when it was done.
   A point the agency marked done is checked here: the two photos side by side, then "Issue solved" or "Change needed". */
SHEETS.ptview=(dev,s)=>{const x=ptOf(s.id);if(!x)return {title:'Point',body:empty('This point is not there any more.','info'),foot:Bt('Close','close',null,'ghost')};
 const p=pOf(x.pid),v=x.vid?visOf(x.vid):null,open=x.st==='open',chk=open&&x.rev==='check',chg=open&&x.rev==='change',ag=x.kind==='agency'&&agOf(x.party),by=x.by?stf(x.by).n:'',who=x.closedBy==='client'?p.client.n:x.closedBy?stf(x.closedBy).n:'';
 return {title:'Point '+x.n,sub:p.name+' · '+(x.e?entN(p,x.e):'whole site'),wide:!!(x.photo&&x.cphoto),
  body:`<p class="ptx">${esc(x.text)}</p><div class="chips ro">${chk?pill('marked done · to check','gold','cam'):chg?pill('change asked','bad','refresh'):open?pill('open','work'):pill('closed','ok','check')}${open&&x.due!=null?`<span class="pill ${x.due<0?'bad':x.due<=1?'wait':'plain'}">${ic('clock')}by ${esc(dueW(x.due))}</span>`:''}${x.kind==='client'&&!x.confirmed?pill('not confirmed yet','wait','eye'):''}${x.pending?pill('waiting to go','wait','off'):''}</div>
   ${chk?`<div class="note gold chkq">${ic('eye')}<span><b>${esc(x.doneBy||partyName(p,x))} marked this done${x.doneOn!=null?(x.doneOn===0?' today':' on '+fd(x.doneOn)):''}.</b> ${x.photo&&x.cphoto?'Look at the two photos, before and after':'Look at the photo of the finished work'}: is it really solved?</span></div>`:''}
   ${chg?`<div class="note bad">${ic('refresh')}<span><b>Change asked${x.chgBy?' by '+esc(stf(x.chgBy).n):''}${x.chgOn!=null?' · '+(x.chgOn===0?'today':fd(x.chgOn)):''}:</b> ${esc(x.chg)}${x.chgN>1?' · sent back '+x.chgN+' times':''}. It is with ${esc(partyName(p,x))} again.</span></div>`:''}
   ${ptBA(x,'en')}<div class="kv"><div><span>For</span><b>${esc(partyName(p,x))}${x.t&&TX[x.t]?' · '+esc(TX[x.t].n):''}</b></div><div><span>Raised</span><b>${by?esc(by)+' · ':''}${x.on!=null?fd(x.on)+' · ':''}${v?'visit '+v.no:x.legacy?'earlier MOM':'from the office'}</b></div>
   ${x.doneBy&&(x.cphoto||!open)?`<div><span>${chg?'Marked done before':'Marked done'}</span><b>${esc(x.doneBy)}${x.doneOn!=null?' · '+fd(x.doneOn):''}</b></div>`:''}${(chk||chg||!open)&&x.note?`<div><span>Note</span><b>${esc(x.note)}</b></div>`:''}
   ${open?'':`<div><span>${x.doneBy?'Confirmed':'Closed'}</span><b>${who?esc(who)+' · ':''}${x.closedOn!=null?fd(x.closedOn):''}</b></div>`}</div>${ag?ptChat(x,dev,'en'):''}`,
  foot:chk?Bt('Back','close',null,'ghost')+Bt('Change needed','ptchange',x.id,'bad','refresh')+Bt('Issue solved','solvept',x.id,'gold','check')
   :open?Bt('Back','close',null,'ghost')+(ag?Bt('Remind','remind',x.party+'|'+p.id+'|Point '+x.n+': '+x.text+(chg?' · change asked: '+x.chg:''),'wa','wa'):'')+(x.kind==='client'&&!x.confirmed?Bt('Confirm','confirmpt',x.id,'gold'):Bt('Mark done','closept',x.id,'gold','check'))
   :Bt('Back','close',null,'ghost')+(x.doneBy&&ag?Bt('Change needed','ptchange',x.id,'','refresh'):Bt('Open again','reopenpt',x.id,'','refresh'))}};
/* not right yet: what has to change goes back to the agency, which does it and marks the point done again */
SHEETS.ptchange=(dev,s)=>{const x=ptOf(s.id);if(!x)return {title:'Point',body:empty('This point is not there any more.','info'),foot:Bt('Close','close',null,'ghost')};const p=pOf(x.pid);
 return {title:'Change needed · point '+x.n,sub:partyName(p,x)+' · '+x.text,body:fld('What has to change',fin(dev,'pc_note','e.g. The gap is still there at the top'),partyName(p,x)+' gets this on WhatsApp and in the app, does it, and marks the point done again with a new photo.'),
  foot:Bt('Back','close',null,'ghost')+Bt('Send back','dochange',x.id,'gold','send')}};
/* A calendar: tap a day, or type it as day month year. It serves the date a point is due by (mode f: a date of the form)
   and the day the visits are looked up by (mode ui: it then marks the days with a visit, and the days points fall due). */
const calMonth=o=>{const a=dt(o),t=dt(0);return (a.getUTCFullYear()-t.getUTCFullYear())*12+a.getUTCMonth()-t.getUTCMonth()};
const calVal=(dev,s)=>{if(s.mode==='ob'){const v=String(s.key).split('.').reduce((o,k)=>o==null?o:o[k],dev.ob);return v==null||v===''||isNaN(+v)?null:+v}if(s.mode==='f'){if(dev.f[s.key+'_c'])return parseDMY(dev.f[s.key+'_t']);const v=dev.f[s.key];return v==null||v===''||isNaN(+v)?null:+v}const v=dev[s.key];return v==null||v===''?null:+v};
function calMarks(pid){const pids=pid?[pid]:myPids(),m={};DB.visits.forEach(v=>{if(pids.includes(v.pid))m[v.date]=(m[v.date]||0)|1});DB.points.forEach(x=>{if(x.st==='open'&&x.due!=null&&pids.includes(x.pid))m[x.due]=(m[x.due]||0)|2});return m}
SHEETS.cal=(dev,s)=>{const typed=dev.f.cal_t||'',to=parseDMY(typed);if(to!=null&&s.seen!==typed){s.seen=typed;s.mo=calMonth(to)}
 const t0=dt(0),first=new Date(Date.UTC(t0.getUTCFullYear(),t0.getUTCMonth()+(s.mo||0),1)),y=first.getUTCFullYear(),m=first.getUTCMonth(),n=new Date(Date.UTC(y,m+1,0)).getUTCDate(),sel=calVal(dev,s),ui=s.mode==='ui',marks=ui?calMarks(s.pid):{};
 let cells='<i></i>'.repeat(first.getUTCDay());
 for(let d=1;d<=n;d++){const o=Math.round((Date.UTC(y,m,d)-BASE)/864e5),mk=marks[o]||0;
  cells+=`<button type="button" class="cd${o===0?' now':''}${o<0?' past':''}${to===o?' typed':''}" data-a="calset" data-v="${o}" aria-pressed="${sel===o}" aria-label="${d} ${MONF[m]} ${y}${mk&1?', a visit':''}${mk&2?', points due':''}"><b>${d}</b>${mk?`<span>${mk&1?'<i class="v"></i>':''}${mk&2?`<i class="d${o<0?' late':''}"></i>`:''}</span>`:''}</button>`}
 return {title:ui?'Visits by date':s.key==='kd_fr'?'From which date':s.key==='kd_to'?'Up to which date':'By which date',sub:ui?'Choose a day: its visits, and the points that fall due on it':'Tap the day, or type it',
  body:`<div class="calw"><div class="calh"><button type="button" class="ib" data-a="calmo" data-v="-1" aria-label="The month before">${ic('back')}</button><b>${MONF[m]} ${y}</b><button type="button" class="ib" data-a="calmo" data-v="1" aria-label="The month after">${ic('chev')}</button></div>
   <div class="calg wd">${DOW.map(w=>`<span>${w}</span>`).join('')}</div><div class="calg">${cells}</div>
   ${ui?`<div class="legend"><span><i class="sw gold"></i>a visit</span><span><i class="sw due"></i>points due</span><span><i class="sw late"></i>past their date</span></div>`:''}
   <div class="dmy"><input class="inp" id="${dev.id}_cal_t" data-m="cal_t" data-ri="1" value="${esc(typed)}" placeholder="dd mm yy" inputmode="numeric" autocomplete="off" aria-label="Date, as day month year"><span class="f12 ${typed&&to==null?'c-bad':'mu'}">${typed&&to!=null?esc(fdw(to))+' '+dt(to).getUTCFullYear():typed?'not a date yet':'or type it: day month year, e.g. 25 11 26'}</span>${to!=null?Bt('Use','calset',to,'sm gold use','check'):''}</div></div>`,
  foot:Bt(s.back?'Back':'Cancel','close',null,'ghost')+(ui&&sel!=null?Bt('All dates','calclear',null,'','x'):'')+Bt('Today','calset',0,'','clock')}};
SHEETS.sitepts=(dev,s)=>{const p=pOf(s.id),list=sitePts(p);return {title:'Points for the whole site',sub:p.name+' · not tied to one room',body:`<div class="rows">${list.map(x=>ptRow(x,dev)).join('')||empty('Nothing here.')}</div>`,foot:Bt('Close','close',null,'ghost')}};
/* one searchable list for a long choice: who a point is for, which room it is in */
function pickOpts(s){const p=pOf(s.pid);if(!p)return [];if(s.src==='area')return [['','Whole site','not tied to one room']].concat(p.ents.map(e=>[e.id,e.n,e.ty&&e.ty!==e.n?e.ty:'']));
 const o=[...new Set(p.plan.filter(x=>x.ag).map(x=>x.ag))].map(a=>[a,agN(a),p.plan.filter(x=>x.ag===a).map(x=>TX[x.t].n).join(', ')]);o.push(['client',p.client.n||'Client','Client']);
 [...new Set([p.principal,...p.designers,...p.coords])].filter(Boolean).forEach(u=>o.push([u,stf(u).full||stf(u).n,'Revert'+(roleLabel(stf(u))?' · '+roleLabel(stf(u)):'')]));return o}
SHEETS.pick=(dev,s)=>{const q=(dev.f.pk_q||'').trim().toLowerCase(),all=pickOpts(s),list=all.filter(o=>!q||(o[1]+' '+o[2]).toLowerCase().includes(q)),now=dev.f[s.key];
 return {title:s.src==='area'?'Which room':'Who is it for',sub:pOf(s.pid).name+' · '+plural(all.length,'choice'),body:`<div class="pksearch">${ic('search')}<input class="inp" id="${dev.id}_pk_q" data-m="pk_q" data-ri="1" value="${esc(dev.f.pk_q||'')}" placeholder="Search" autocomplete="off" aria-label="Search"></div>
  <div class="rows pklist">${list.map(o=>`<button type="button" class="rw lk ck" data-a="pickset" data-v="${esc(o[0])}" aria-pressed="${now!=null&&String(now)===String(o[0])}"><i class="box">${ic('check')}</i><div class="m"><div class="t1">${esc(o[1])}</div>${o[2]?`<div class="t2">${esc(o[2])}</div>`:''}</div></button>`).join('')||empty('Nothing matches.','search')}</div>
  ${s.src==='for'&&s.vendor?`<button type="button" class="btn blk" data-a="sheet" data-v="vendor|${s.vendor}">${ic('plus')}<span>A vendor outside the project</span></button>`:''}`}};
/* notifications: what reached me, newest first; a tap goes to the thing itself */
const NOTEI={drawing_question:'chat',drawing_approval_needed:'check',point_done:'cam',point_change:'refresh',bill_submitted:'bill',drawing_released:'dwg',drawing_client:'dwg',mom_party_pdf:'mom',client_item:'hand',remind:'bell',invite:'user',bill_asked:'bill',bill_returned:'bill',bill_accepted:'bill',bill_paid:'bill'};
SHEETS.notes=(dev,s)=>{const list=DB.notes||[],fresh=s.fresh||[];return {title:'Notifications',sub:fresh.length?plural(fresh.length,'new one')+' since you last looked':'What reached you, newest first',
 body:`<div class="rows">${list.map(n=>`<button type="button" class="rw lk nt ${fresh.includes(n.id)?'unr':''}" data-a="noteopen" data-v="${n.id}"><span class="mi">${ic(NOTEI[n.ev]||'bell')}</span><div class="m"><div class="t1"><span class="tx">${esc(n.text)}</span></div><div class="t2">${n.on===0?'today':fd(n.on)} · ${esc(n.at||'')}${fresh.includes(n.id)?' · <b class="c-bad">new</b>':''}</div></div><div class="r">${n.ref?ic('chev','mu'):''}</div></button>`).join('')||empty('Nothing has reached you yet.','bell')}</div>`,foot:Bt('Close','close',null,'ghost')}};
/* the MOM of a project as a PDF: every visit or one, every party or one agency, open points or all of them */
SHEETS.mompdf=(dev,s)=>{const p=pOf(s.id),f=dev.f,vs=DB.visits.filter(v=>v.pid===p.id).sort((a,b)=>b.no-a.no),pts=DB.points.filter(x=>x.pid===p.id),keys=[...new Set(pts.map(partyKey))];
 const n=pts.filter(x=>(!f.pf_v||x.vid===f.pf_v)&&(!f.pf_p||partyKey(x)===f.pf_p)&&(f.pf_st==='all'||x.st==='open')).length;
 return {title:'MOM as a PDF',sub:p.name,body:fld('Visit',fsel(dev,'pf_v',vs.map(v=>[v.id,'Visit '+v.no+' · '+fdw(v.date)]),'All visits, and points raised from the office'))+fld('For',fsel(dev,'pf_p',keys.map(k=>[k,partyName(p,pts.find(x=>partyKey(x)===k))]).sort((a,b)=>a[1].localeCompare(b[1])),'All parties'),'Choose one agency for its own list.')
  +fld('Points',chips(dev,'pf_st',[['open','Open only'],['all','Open and closed']]))+`<div class="note">${ic('file')}<span><b>${plural(n,'point')}</b> in this PDF, each with its own number in this project. A closed point shows its photo before and after.</span></div>`,foot:cancelB()+Bt('Open the PDF','dopdf',p.id,'gold','file')}};
SHEETS.offerdone=(dev,s)=>{const p=pOf(s.pid),l=p.lines.find(x=>x.id===s.lid);return {title:'Mark the work done?',sub:entN(p,l.e)+' · '+TX[l.t].n,body:`<div class="note ok">${ic('check')}That was the last open point on this cell. If the work itself is finished, mark the line done now.</div>`,foot:Bt('Not yet','close',null,'ghost')+Bt('Mark done','markdone',s.pid+'|'+s.lid,'gold','check')}};

SHEETS.askbill=(dev,s)=>{const f=dev.f,p=pOf(f.ab_pid||s.pid),ags=p?[...new Set(p.plan.filter(x=>x.ag).map(x=>x.ag))]:[];
 return {title:'Ask for a bill',sub:'The agency uploads only against this request. It cannot start one.',body:(s.pid?'':fld('Project',fsel(dev,'ab_pid',myProjects().filter(x=>x.onb).map(x=>[x.id,x.name]),'Choose')))
  +fld('Agency',fsel(dev,'ab_ag',ags.map(a=>[a,agN(a)+' · '+p.plan.filter(x=>x.ag===a).map(x=>TX[x.t].n).join(', ')]),'Choose'))+fld('What is the bill for',fin(dev,'ab_what','e.g. Carpentry, stage 1'))+fld('Up to what amount (optional)',fin(dev,'ab_upto','₹',1))
  +fld('Billed to',chips(dev,'ab_to',[['client','The client'],['revert','Revert']]),p?'Default of this project: '+(p.billedTo==='client'?'the client':'Revert')+'. Change it for this bill if needed.':''),foot:cancelB()+Bt('Ask on WhatsApp','doaskbill',s.pid||'','gold','wa')}};

SHEETS.bill=(dev,s)=>{const b=billOf(s.id),p=pOf(b.pid),f=dev.f,st=BS[b.st],own=can('money'),pd=paid(b);
 let act='',foot='';
 if(b.st==='asked'||b.st==='returned'){act=(b.st==='returned'?`<div class="note bad">${ic('alert')}Returned: ${esc(b.reason)}</div>`:`<div class="note wait">${ic('clock')}Asked ${fd(b.askedOn)}. Waiting for ${esc(agN(b.ag))} to upload.</div>`)
   +`<div class="lbl mt">Upload on the agency’s behalf</div>`+fld('Bill number',fin(dev,'ub_no','e.g. MF/118'))+fld('Amount',fin(dev,'ub_amt','₹',1))+`<div class="chips">${tog(dev,'ub_doc','Photo or PDF of the bill','cam')}</div>`;foot=Bt('Submit bill','doupload',b.id+'|staff','gold','check')}
 if(b.st==='submitted'){act=fld('If it must go back, say why',fin(dev,'rb_reason','e.g. GST number missing'));foot=Bt('Return','doreview',b.id+'|0','bad ghost')+Bt('Accept','doreview',b.id+'|1','gold','check')}
 if((b.st==='accepted'||b.st==='part_paid')){act=own?`<div class="lbl mt">Record a payment · balance ${inr(b.amount-pd)}</div>`+fld('Amount',fin(dev,'py_amt','₹',1))+fld('Paid by',chips(dev,'py_by',[['client','The client'],['revert','Revert']]))+fld('Mode',chips(dev,'py_mode',[['Bank transfer','Bank transfer'],['UPI','UPI'],['Cheque','Cheque'],['Cash','Cash']]))+`<div class="chips">${tog(dev,'py_proof','Attach proof','file')}</div>`
   :`<div class="note">${ic('lock')}Payments are recorded by the people given access to amounts.</div>`;foot=own?Bt('Record payment','dopay',b.id,'gold','rupee'):''}
 return {title:agN(b.ag)+' · '+TX[b.t].n,sub:p.name+' · '+b.what,body:`<div class="kv"><div><span>Status</span>${pill(st[0],st[1])}</div><div><span>Amount</span>${b.amount!=null?money(b.amount):'<span class="mu">not uploaded</span>'}</div>${b.upto?`<div><span>Asked up to</span>${money(b.upto)}</div>`:''}<div><span>Bill</span><b>${b.no?esc(b.no)+' · '+fd(b.date):'—'}</b></div><div><span>Asked by</span><b>${esc(stf(b.askedBy).n)} · ${fd(b.askedOn)}</b></div></div>
  ${fld('Billed to',`<div class="chips">${[['client','The client'],['revert','Revert']].map(o=>`<button type="button" class="chip" data-a="billto" data-v="${b.id}|${o[0]}" aria-pressed="${b.billedTo===o[0]}" ${b.st==='paid'?'disabled':''}>${o[1]}</button>`).join('')}</div>`)}
  ${b.no?`<div class="docrow">${ic('file')}<span><b>${esc(b.no)}.jpg</b> · photographed bill</span></div>`:''}
  ${b.pay.length?`<div class="lbl mt">Payments</div><div class="rows">${b.pay.map(x=>`<div class="rw"><div class="m"><div class="t1">${money(x.amount,'c-ok')}</div><div class="t2">${fd(x.on)} · paid by <b>${x.by==='client'?'the client':'Revert'}</b> · ${esc(x.mode)}${x.proof?' · proof attached':''}${x.by==='revert'&&b.billedTo==='client'?' · <span class="c-wait">to recover from the client</span>':''}</div></div></div>`).join('')}</div>`:''}${act}`,foot:foot||Bt('Close','close',null,'ghost')}};

SHEETS.pdf=(dev,s)=>({title:s.kind==='open'?'Open points PDF':'MOM PDF',sub:s.kind==='points'?'The points of the project, as chosen':'What the party receives on WhatsApp',wide:true,body:pdfDoc(s.kind,s.a,s.b,s),foot:Bt('Close','close',null,'ghost')});
SHEETS.view=(dev,s)=>{const d=dOf(s.id);return {title:sheetNo(d)+' '+d.title,sub:pOf(d.pid).name,wide:true,body:dwgPaper(d),foot:Bt('Close','close',null,'ghost')}};
SHEETS.addtrade=(dev,s)=>({title:'Add a trade',sub:'Setup · trades',body:fld('Name',fin(dev,'nt_n','e.g. Modular kitchen'))+fld('Name in Gujarati',fin(dev,'nt_gu','ગુજરાતી'))+fld('Name in Hindi',fin(dev,'nt_hi','हिंदी')),foot:cancelB()+Bt('Add','doaddtrade',null,'gold','plus')});
SHEETS.addagency=(dev,s)=>({title:'Add an agency',sub:s.back?'It is kept in Setup › Agencies and can be chosen on every project':'Setup · agencies and their people',body:fld('Firm name',fin(dev,'na_n','e.g. Vishwakarma Wood Works'))+fld('Trade',fsel(dev,'na_t',TRADES.map(t=>[t.id,t.n]),'Choose'))+fld('Contact person',fin(dev,'na_p','Name'))+fld('WhatsApp number',fin(dev,'na_ph','98xxx xxxxx',1))+fld('Language',chips(dev,'na_l',[['gu','ગુજરાતી'],['hi','हिंदी'],['en','English']])),foot:cancelB()+Bt('Add','doaddagency',null,'gold','plus')});

/* ---------- New Project › Site (15 Dec 2026): a new room or zone type, and every saved one to pick from ---------- */
const ETKIND=[['home','Home'],['office','Office'],['clinic','Clinic / hospital'],['any','Any site']];
SHEETS.etnew=(dev,s)=>{const tr=dev.f.et_tr||[];return {title:'New room or zone',sub:'Saved for every project · added to this one now',
 body:fld('Name',fin(dev,'et_n','e.g. Walk-in wardrobe'))+fld('Kind of site',chips(dev,'et_k',ETKIND),'Offered first on sites of this kind; every kind can pick it from More.')
  +fld('Trades usually in it',`<div class="chips">${TRADES.map(t=>`<button type="button" class="chip tg sm" data-a="ettr" data-v="${t.id}" aria-pressed="${tr.includes(t.id)}">${ic('check')}${esc(t.n)}</button>`).join('')}</div>`,'Pre-ticked in the Trades step. Setup › Room types changes them later.'),
 foot:cancelB()+Bt('Save and add','doetnew',null,'gold','check')}};
SHEETS.etmore=(dev,s)=>{const ob=dev.ob||{ents:[],kind:'any'},q=(dev.f.em_q||'').trim().toLowerCase(),kind=ob.kind==='other'?'any':ob.kind,
  all=[...ETYPES.map(t=>[t.n,t.kind,t.tr]),...EXTRAS.filter(n=>!ETX[n]).map(n=>[n,'any',[]])],
  list=all.filter(x=>!q||x[0].toLowerCase().includes(q)),inList=n=>ob.ents.filter(e=>e.n.replace(/ \d+$/,'')===n).length,
  groups=[kind,'any','home','office','clinic'].filter((k,i,a)=>a.indexOf(k)===i).map(k=>[k,list.filter(x=>x[1]===k)]).filter(g=>g[1].length),
  row=x=>{const c=inList(x[0]),tr=x[2].map(t=>TX[t]&&TX[t].s).filter(Boolean).join(' · ');
   return `<button type="button" class="rw lk" data-a="etpick" data-v="${esc(x[0])}"><i class="box">${ic('plus')}</i><div class="m"><div class="t1">${esc(x[0])}</div>${tr?`<div class="t2">${esc(tr)}</div>`:''}</div>${c?pill(c+' in the list','ok'):''}</button>`};
 return {title:'All rooms and zones',sub:plural(all.length,'saved type')+' · tap to add it to this project',
  body:`<div class="pksearch">${ic('search')}<input class="inp" id="${dev.id}_em_q" data-m="em_q" data-ri="1" value="${esc(dev.f.em_q||'')}" placeholder="Search" autocomplete="off" aria-label="Search"></div>
  <div class="pklist etm" data-sc="etmore">${groups.map(g=>`<div class="lbl">${esc((ETKIND.find(k=>k[0]===g[0])||[0,g[0]])[1])} · ${g[1].length}</div><div class="rows">${g[1].map(row).join('')}</div>`).join('')
   ||empty('Nothing saved by that name.','search')+(q&&canRoomTypes()?`<button type="button" class="btn blk" data-a="etnew" data-v="${esc(dev.f.em_q.trim())}">${ic('plus')}<span>Save “${esc(dev.f.em_q.trim())}” as a new room or zone</span></button>`:'')}</div>`,
  foot:(canRoomTypes()?Bt('New room or zone','etnew',null,'ghost','plus'):'')+Bt('Done','close',null,'gold','check')}};

/* ---------- Setup › Drawing sets and Agencies: add, change, archive (3 Dec 2026) ---------- */
SHEETS.dtedit=(dev,s)=>({title:s.i==null?'Add a drawing':'Change the drawing',sub:'Setup · standard drawing sets · proposed at onboarding for its trade',
 body:`<div class="two">${fld('Code',fin(dev,'dt_code','e.g. EL'),'1 to 8 letters or digits; sheet numbers are made from it (EL-01)')+fld('Due after (days)',fin(dev,'dt_off','e.g. 9',1),'days after onboarding')}</div>`
  +fld('Drawing',fin(dev,'dt_n','e.g. Electrical layout'))+fld('Trade',fsel(dev,'dt_t',[['','General set (every project)']].concat(TRADES.map(t=>[t.id,t.n]))))
  +`<div class="sw-rows"><button type="button" class="sw-row" data-a="dtsw" data-v="client" aria-pressed="${!!dev.f.dt_client}"><i class="switch"></i><div><b>For the client</b><small>the client sees it in the app</small></div></button>
   <button type="button" class="sw-row" data-a="dtsw" data-v="appr" aria-pressed="${!!(dev.f.dt_client&&dev.f.dt_appr)}" ${dev.f.dt_client?'':'disabled'}><i class="switch"></i><div><b>The client approves</b><small>only for a drawing shown to the client</small></div></button></div>`,
 foot:cancelB()+Bt(s.i==null?'Add':'Save','dodtsave',s.i==null?'':s.i,'gold','check')});
SHEETS.agedit=(dev,s)=>{const f=dev.f,n=+f.agp_count||0;
 return {title:s.id?'Change the agency':'Add an agency',sub:'Setup · agencies and their people',
 body:fld('Firm name',fin(dev,'ag_n','e.g. Vishwakarma Wood Works'))
  +fld('Trades it does','<div class="chips">'+TRADES.map(t=>`<button type="button" class="chip tg sm" data-a="agtr" data-v="${t.id}" aria-pressed="${(f.ag_tr||[]).includes(t.id)}">${ic('check')}${esc(t.n)}</button>`).join('')+'</div>','tick every trade; it is offered on a project for each of them')
  +fld('Language of its messages',chips(dev,'ag_l',[['gu','ગુજરાતી'],['hi','हिंदी'],['en','English']]))
  +fld('People','<div class="rows">'+Array.from({length:n},(_,i)=>`<div class="two agp">${fin(dev,'agp_n_'+i,'Name')}<div class="row">${fin(dev,'agp_ph_'+i,'98xxx xxxxx',1)}${Bt('','agdelp',i,'sm ghost','x')}</div></div>`).join('')+'</div>'+Bt('Add a person','agaddp',null,'sm','plus'),'the first person gets the agency’s messages; each signs in to the app with their own number'),
 foot:cancelB()+Bt(s.id?'Save':'Add','doagsave',s.id||'','gold','check')}};
SHEETS.archive=(dev,s)=>({title:s.title,sub:s.sub,body:`<p>${s.text}</p><div class="note">${ic('info')}<span>They can be restored at any time: open the Archived filter, tick them, and choose Restore in the menu.</span></div>`,
 foot:cancelB()+Bt('Archive',s.a,s.v,'gold','check')});

/* ---------- onboarding: one guided screen, six steps (phase1_adoption §5.2). It calls the same two methods the API will: proposal and onboard. ---------- */
let OBU=0;
function obStart(dev,pid){const p=pid?pOf(pid):null;
 const ob={pid:p?p.id:null,step:1,name:p?p.name:'',client:p?p.client.n:'',cphone:p&&p.client.contacts[0]?p.client.contacts[0].ph:'',address:p?p.address:'',area:p?p.area:'',kind:p?p.kind:'home',label:p?p.label:'',billedTo:p?p.billedTo:'client',
  principal:p?p.principal:'s1',designers:p?[...p.designers]:[],coords:p?[...p.coords]:[],preset:null,ents:[],tr:{},ticks:{},dr:[],inv:{},nd:''};
 TRADES.forEach(t=>{const pl=p&&planOf(p,t.id);ob.tr[t.id]={on:p&&p.onb?!!pl:DEFAULT_TRADES.includes(t.id),ag:pl?pl.ag||'':'',by:pl&&pl.by!=null?pl.by:7,had:!!pl}});
 if(p){p.ents.forEach(e=>{const u=++OBU;ob.ents.push({u,n:e.n,ty:e.ty,id:e.id});TRADES.forEach(t=>{ob.ticks[u+'|'+t.id]=p.lines.some(l=>l.e===e.id&&l.t===t.id)})});
  DB.drawings.filter(d=>d.pid===p.id).forEach(d=>ob.dr.push({code:d.code,n:d.title,t:d.t||'',on:true,ds:d.ds,due:d.due,client:d.forClient,appr:d.needsApproval,exists:true}))}
 dev.ob=ob;return ob}
function obPreset(ob,name){const ps=PRESETS.find(x=>x.n===name);ob.preset=name;ob.kind=ps.kind==='other'?ob.kind:ps.kind;ob.ents=ob.ents.filter(e=>e.id||e.task);
 ps.e.forEach(([ty,c,f])=>{for(let i=1;i<=c;i++)ob.ents.push({u:++OBU,n:c>1?ty+' '+(i+(f||1)-1):ty,ty})});
 if(!ob.ents.some(e=>e.ty==='Whole site'))ob.ents.push({u:++OBU,n:'Whole site',ty:'Whole site'});if(!ob.label)ob.label=name}
const obTick=(ob,e,t)=>ob.ticks[e.u+'|'+t]!==undefined?ob.ticks[e.u+'|'+t]:(ETX[e.ty]||ETX['Other room']).tr.includes(t);
const obTrades=ob=>TRADES.filter(t=>ob.tr[t.id]&&ob.tr[t.id].on).map(t=>t.id);
function obDrawings(ob){const want=['',...obTrades(ob)],ds=ob.designers.length?ob.designers:[(DB.staff.find(u=>has(u,'designer'))||{id:''}).id];
 ob.dr=ob.dr.filter(d=>d.exists||d.custom||want.includes(d.t));
 DTYPES.filter(x=>!x.arch&&want.includes(x.t)).forEach(x=>{if(ob.dr.some(d=>d.code===x.code))return;const first=DTYPES.find(y=>y.t===x.t)===x,svc=['elec','plmb','ac','av'].includes(x.t);
  ob.dr.push({code:x.code,n:x.n,t:x.t,on:x.client||first,ds:svc&&ds[1]?ds[1]:ds[0],due:x.off,client:x.client,appr:x.appr})});
 ob.dr.sort((a,b)=>want.indexOf(a.t)-want.indexOf(b.t))}
const OBSTEPS=['Project','Team','Site','Trades','Drawings','Review'];
/* what stops the wizard: a name is needed; the client is optional, but a number needs the client's name with it */
const obCheck=ob=>!ob.name.trim()?'Give the project a name first.':(ob.cphone||'').trim()&&!ob.client.trim()?'Type the client’s name with the number, or clear the number.':'';
function obWizard(dev){const ob=dev.ob,s=ob.step,edit=!!ob.pid&&pOf(ob.pid).onb;let body='';
 const mo=(path,val,ph,cls)=>`<input class="inp ${cls||''}" id="ob_${dev.id}_${path.replace(/\W/g,'_')}" data-mo="${path}" value="${esc(val||'')}" placeholder="${esc(ph||'')}" autocomplete="off">`;
 const msel=(path,val,opts,ph)=>`<select class="inp" id="ob_${dev.id}_${path.replace(/\W/g,'_')}" data-mo="${path}" data-r="1">${ph!=null?`<option value="">${esc(ph)}</option>`:''}${opts.map(o=>`<option value="${esc(o[0])}" ${String(val)===String(o[0])?'selected':''}>${esc(o[1])}</option>`).join('')}</select>`;
 const pick=(key,val,opts)=>`<div class="chips">${opts.map(o=>`<button type="button" class="chip" data-a="obset" data-v="${key}=${o[0]}" aria-pressed="${String(val)===String(o[0])}">${esc(o[1])}</button>`).join('')}</div>`;
 const multi=(key,arr,list)=>`<div class="chips">${list.map(u=>`<button type="button" class="chip tg" data-a="obmulti" data-v="${key}=${u.id}" aria-pressed="${arr.includes(u.id)}">${ic('check')}${esc(u.n)}</button>`).join('')}</div>`;
 if(s===1)body=`<div class="fgrid">${fld('Project name',mo('name',ob.name,'e.g. Shah Residence'))}${fld('Client (optional)',mo('client',ob.client,'e.g. Mr. Nirav Shah'))}${fld('Client’s WhatsApp number (optional)',mo('cphone',ob.cphone,'98xxx xxxxx'),'For the invitation and the sign-in code. Both can be added later in Project configuration.')}${fld('Area',mo('area',ob.area,'e.g. Bopal'))}</div>
  ${fld('Site address',mo('address',ob.address,'Flat, building, road'))}${fld('Type of site',pick('kind',ob.kind,[['home','Home'],['office','Office'],['clinic','Clinic / hospital'],['other','Other']]))}
  ${fld('Bills are normally addressed to',pick('billedTo',ob.billedTo,[['client','The client'],['revert','Revert']]),'A default for this project. It can be changed bill by bill.')}`;
 if(s===2){const ds=DB.staff.filter(u=>has(u,'designer')),cs=DB.staff.filter(u=>has(u,'coordinator'));
  body=fld('Principal consultant',pick('principal',ob.principal,DB.staff.filter(u=>has(u,'principal')).map(u=>[u.id,u.n])),'Approves every drawing release.')+fld('Designers',multi('designers',ob.designers,ds),'Each gets the drawings assigned to them on their list.')
   +fld('Coordinators (one or more)',multi('coords',ob.coords,cs),'Keep the agency board and chase open items.')+`<div class="note">${ic('lock')}This is where access comes from: only these people, the agencies of step 4 and the client see this project. Owners and the principal see all projects.</div>`}
 if(s===3){const tasks=ob.pid?pOf(ob.pid).tasks.filter(t=>!/^\d|MOM/i.test(t.n)&&!ob.ents.some(e=>e.task===t.n)):[];
  body=fld('Start from a preset',`<div class="chips">${PRESETS.map(x=>`<button type="button" class="chip" data-a="obpreset" data-v="${esc(x.n)}" aria-pressed="${ob.preset===x.n}">${esc(x.n)}</button>`).join('')}</div>`,'One tap fills the list; then rename, remove or add.')
   +(tasks.length?`<div class="note gold">${ic('layers')}<span>Earlier room tasks of this project. Use one as an entity instead of creating a second: ${tasks.map(t=>`<button type="button" class="chip" data-a="obtask" data-v="${esc(t.n)}">${ic('plus')}${esc(t.n)}</button>`).join(' ')}</span></div>`:'')
   +`<div class="lbl mt">Rooms and zones · ${ob.ents.length} · one task each</div><div class="entlist">${ob.ents.map((e,i)=>`<div class="entrow">${mo('ents.'+i+'.n',e.n,'Name')}${msel('ents.'+i+'.ty',e.ty,[...ETYPES.map(t=>[t.n,t.n]),...(e.ty&&!ETX[e.ty]?[[e.ty,e.ty]]:[])])}${e.id?pill('exists','plain'):e.task?pill('earlier task','gold'):`<button type="button" class="ib" data-a="obdel" data-v="${i}" aria-label="Remove">${ic('x')}</button>`}</div>`).join('')||empty('Pick a preset or add rooms one by one.','grid')}</div>
   <div class="obaddh mt">${canRoomTypes()?Bt('Add','etnew',null,'sm pri','plus')+'<span class="mu f12">a room or zone that is not listed: it is saved for every project</span>':'<span class="lbl">Add</span>'}</div>
   <div class="chips clip2">${[...new Set([...ETYPES.filter(t=>t.kind===ob.kind||t.kind==='any').map(t=>t.n),...EXTRAS])].map(n=>`<button type="button" class="chip" data-a="obadd" data-v="${esc(n)}">${ic('plus')}${esc(n)}</button>`).join('')}<button type="button" class="chip more" data-a="etmore" aria-label="All rooms and zones">More${ic('plus')}</button></div>
   <div class="note">${ic('info')}A “Whole site” entity carries work that belongs to no single room: main board, main lines, final cleaning. No measurements in this release.</div>`}
 if(s===4){const on=obTrades(ob),off=TRADES.filter(t=>!ob.tr[t.id]||!ob.tr[t.id].on);
  body=`<div class="lbl">Trades on this project · ${on.length}</div><div class="trlist">${on.map(t=>{const x=ob.tr[t],ags=DB.agencies.filter(a=>!a.arch&&a.tr.includes(t));return `<div class="trrow"><button type="button" class="chip tg" data-a="obtrade" data-v="${t}" aria-pressed="true">${ic('check')}${esc(TX[t].n)}</button>${msel('tr.'+t+'.ag',x.ag,ags.map(a=>[a.id,agLbl(a)]),'Undecided')}
    ${x.ag?`<span class="t2">${esc(agOf(x.ag).people.map(p=>p.n).join(', '))}</span>`:`<span class="t2 c-wait">decide by</span><button type="button" class="chip calc" data-a="cal" data-v="ob|tr.${t}.by" aria-pressed="true" aria-label="Choose the date to decide the ${esc(TX[t].n)} agency">${ic('cal')}${esc(fd(x.by==null?7:+x.by))}</button>`}</div>`}).join('')}</div>
   <div class="chips mt">${off.map(t=>`<button type="button" class="chip" data-a="obtrade" data-v="${t.id}">${ic('plus')}${esc(t.n)}</button>`).join('')}${can('setup')?`<button type="button" class="chip gold" data-a="sheet" data-v="addtrade">${ic('plus')}New trade</button>`:''}</div>
   <div class="lbl mt">Which trade works in which room · pre-ticked from each room type · untick what does not apply</div>
   <div class="gw"><table class="gr tks"><thead><tr><th></th>${on.map(t=>`<th><div class="gh">${esc(TX[t].s)}</div></th>`).join('')}</tr></thead><tbody>${ob.ents.map(e=>`<tr><th><div class="ge">${esc(e.n)}</div></th>${on.map(t=>`<td><button type="button" class="tk" data-a="obtick" data-v="${e.u}|${t}" aria-pressed="${obTick(ob,e,t)}" aria-label="${esc(e.n+' '+TX[t].n)}">${ic('check')}</button></td>`).join('')}</tr>`).join('')}</tbody></table></div>
   <p class="mu f12">${ob.ents.reduce((n,e)=>n+on.filter(t=>obTick(ob,e,t)).length,0)} work lines will exist, one per tick, each carrying its trade’s agency.</p>`}
 if(s===5){const grp={};ob.dr.forEach((d,i)=>(grp[d.t]=grp[d.t]||[]).push([d,i]));const ds=DB.staff.filter(u=>ob.designers.includes(u.id)||has(u,'designer'));
  body=`<div class="lbl">Drawings needed · ${ob.dr.filter(d=>d.on).length} ticked of ${ob.dr.length}</div>${Object.keys(grp).map(t=>`<div class="dgrp"><div class="dgh">${t?esc(TX[t].n)+' · '+(ob.tr[t].ag?esc(agN(ob.tr[t].ag)):'<span class="c-bad">undecided</span>'):'General set'}</div>
   ${grp[t].map(([d,i])=>`<div class="drow ${d.on?'on':''}"><button type="button" class="tk" data-a="obdraw" data-v="${i}" aria-pressed="${d.on}" ${d.exists?'disabled':''} aria-label="${esc(d.n)}">${ic('check')}</button><span class="sheet">${d.code}</span><span class="dn">${esc(d.n)}${d.exists?' <i class="mu">(exists)</i>':''}</span>
    ${d.on&&!d.exists?`${msel('dr.'+i+'.ds',d.ds,ds.map(u=>[u.id,u.n]))}<span class="duectl"><button type="button" class="ib" data-a="obdue" data-v="${i}|-1" aria-label="Earlier">−</button><b class="mono">${fd(d.due)}</b><button type="button" class="ib" data-a="obdue" data-v="${i}|1" aria-label="Later">+</button></span>
    <button type="button" class="chip tg sm" data-a="obflag" data-v="${i}|client" aria-pressed="${d.client}">${ic('check')}client</button><button type="button" class="chip tg sm" data-a="obflag" data-v="${i}|appr" aria-pressed="${d.appr}" ${d.client?'':'disabled'}>${ic('check')}approval</button>`:''}</div>`).join('')}</div>`).join('')}
   <div class="addrow">${mo('nd',ob.nd,'Add a drawing by name, e.g. Bar counter details')}${Bt('Add','obadddraw',null,'','plus')}</div>
   <div class="note">${ic('info')}Designer and due date are pre-filled from the standard set and the team, so most rows need only the tick. “client” = the client receives it; “approval” = the client must approve it.</div>`}
 if(s===6){const on=obTrades(ob),lines=ob.ents.reduce((n,e)=>n+on.filter(t=>obTick(ob,e,t)).length,0),und=on.filter(t=>!ob.tr[t].ag),ags=[...new Set(on.map(t=>ob.tr[t].ag).filter(Boolean))];
  body=`<div class="sumgrid"><div><b class="num">${ob.ents.length}</b><span>rooms and zones</span></div><div><b class="num">${on.length}</b><span>trades${und.length?` · <i class="c-bad">${und.length} undecided</i>`:''}</span></div><div><b class="num">${lines}</b><span>work lines</span></div><div><b class="num">${ob.dr.filter(d=>d.on).length}</b><span>drawings on the list</span></div></div>
   <div class="kv"><div><span>Project</span><b>${esc(ob.name||'—')} · ${esc(ob.label||ob.kind)}</b></div><div><span>Client</span><b>${esc(ob.client||'not added yet')}</b></div><div><span>Team</span><b>${esc([ob.principal,...ob.designers,...ob.coords].filter((v,i,a)=>a.indexOf(v)===i).map(x=>stf(x).n).join(', '))}</b></div><div><span>Bills addressed to</span><b>${ob.billedTo==='client'?'The client':'Revert'}</b></div></div>
   <div class="lbl mt">Invite now on WhatsApp</div><div class="rows">${[...ags.map(a=>[a,agN(a),agOf(a).people[0].n+' · '+agOf(a).people[0].ph]),...(ob.client.trim()&&(ob.cphone||'').trim()?[['client',ob.client,ob.cphone]]:[])].map(r=>`<button type="button" class="rw lk ck" data-a="obinv" data-v="${r[0]}" aria-pressed="${!!ob.inv[r[0]]}"><i class="box">${ic('check')}</i><div class="m"><div class="t1">${esc(r[1])}</div><div class="t2">${esc(r[2])}</div></div></button>`).join('')}</div>
   <div class="note ok">${ic('wa')}Nobody has to be invited today. Agencies receive drawings and MOM points on WhatsApp even if they never open the app.</div>`}
 return `<div class="ob"><div class="obh"><div><div class="lbl">${edit?'Project configuration':ob.pid?'Configure an existing project':'New project'} · step ${s} of 6</div><h2>${esc(ob.name||'New project')}</h2></div><button type="button" class="xb" data-a="obclose" aria-label="Close">${ic('x')}</button></div>
  <ol class="steps">${OBSTEPS.map((n,i)=>`<li class="${i+1===s?'on':i+1<s?'past':''}"><button type="button" data-a="obgo" data-v="${i+1}"><i>${i+1<s?ic('check'):i+1}</i><span>${n}</span></button></li>`).join('')}</ol>
  <div class="obb" data-sc="ob${s}">${body}</div><div class="obf">${s>1?Bt('Back','obgo',s-1,'ghost','back'):'<span></span>'}<span class="obr">${s<6?(edit&&s<=2?Bt('Save changes','obfinish',null,'','check'):'')+Bt(s===5?'Review':'Next','obgo',s+1,'gold'):Bt(edit?'Save changes':'Start project','obfinish',null,'gold','check')}</span></div></div>`}
function obApply(ob){let p=ob.pid?pOf(ob.pid):null;const fresh=!p,was=p&&p.onb;
 if(!p){p={id:++DB.seq.pid,tasks:[],plan:[],ents:[],lines:[],visitNo:0,client:{n:'',contacts:[]}};DB.projects.push(p)}
 Object.assign(p,{name:ob.name,kind:ob.kind,label:ob.label||ob.kind,area:ob.area,address:ob.address,billedTo:ob.billedTo,principal:ob.principal,designers:[...ob.designers],coords:[...ob.coords],onb:true,onbOn:p.onbOn==null?0:p.onbOn});
 p.client.n=ob.client;if(!p.client.contacts.length&&ob.client.trim())p.client.contacts.push({n:ob.client.replace(/^(Mr\.|Mrs\.|Dr\.)\s*/,''),ph:ob.cphone,inv:false});
 const on=obTrades(ob);on.forEach(t=>{const x=ob.tr[t];let pl=planOf(p,t);if(!pl){pl={t,ag:null,people:[],by:null};p.plan.push(pl)}pl.ag=x.ag||null;pl.by=x.ag?null:+x.by;pl.people=x.ag?[0]:[]});
 p.plan=p.plan.filter(pl=>on.includes(pl.t)||p.lines.some(l=>l.t===pl.t));let nl=0,nd=0;
 ob.ents.forEach((e,i)=>{let ent=e.id&&p.ents.find(x=>x.id===e.id);if(!ent){ent={id:'e'+p.id+'_n'+e.u,n:e.n,ty:e.ty};p.ents.push(ent)}else{ent.n=e.n;ent.ty=e.ty}
  on.forEach(t=>{const has=p.lines.find(l=>l.e===ent.id&&l.t===t);if(obTick(ob,e,t)&&!has){p.lines.push({id:'l'+(++DB.seq.lid),e:ent.id,t,ag:null,st:'ns',cause:null,ref:null,note:'',since:null,fin:null,doneOn:null,startOn:null});nl++}
   if(!obTick(ob,e,t)&&has&&has.st==='ns')p.lines.splice(p.lines.indexOf(has),1)})});
 ob.ents.filter(e=>e.task).forEach(e=>{p.tasks=p.tasks.filter(t=>t.n!==e.task)});
 ob.dr.filter(d=>d.on&&!d.exists).forEach(d=>{const no=DB.drawings.filter(x=>x.pid===p.id&&x.code===d.code).length+1;DB.drawings.push({id:'d'+(++DB.seq.did),pid:p.id,code:d.code,no,title:d.n,t:d.t||null,e:null,ds:d.ds,due:+d.due,forClient:!!d.client,needsApproval:!!(d.client&&d.appr),st:'to_draw',revs:[{n:1,st:'draft',note:'',rc:[]}],q:[]});nd++});
 let inv=0;Object.keys(ob.inv).filter(k=>ob.inv[k]).forEach(k=>{if(k==='client'){p.client.contacts[0].inv=true;notify('invite','client:'+p.id,{site:p.name})}else notify('invite',k,{site:p.name});inv++});
 return {p,nl,nd,inv,fresh,was}}
/* a finished site (owner's request, 30 Nov 2026): it leaves the lists and Today; nothing on it changes */
SHEETS.sitedone=(dev,s)=>{const p=pOf(s.id);return {title:'Mark the site completed',sub:p.name,body:`<p>The site leaves Projects, Today and the reminders to agencies. Its rooms, drawings, points and bills stay as they are, and it is found again with the <b>Completed</b> filter on Projects.</p><div class="note">${ic('info')}<span>It can be opened again at any time.</span></div>`,foot:cancelB()+Bt('Mark completed','dositedone',p.id,'gold','check')}};
/* a video, played full width on black (WhatsApp's way) */
SHEETS.vplay=(dev,s)=>({title:s.title||'Video',sub:s.sub||'',wide:true,dark:true,body:`<div class="vpw"><video class="vpv" controls autoplay playsinline ${s.poster?`poster="${esc(s.poster)}"`:''} src="${esc(s.src)}"></video></div>`,foot:Bt(s.back?'Back':'Close','close',null,'ghost')});
/* a photo of the conversation, large */
SHEETS.pmphoto=(dev,s)=>{const x=ptOf(s.pt),m=x&&(x.msgs||[]).find(y=>y.id===s.id);return {title:m?esc(m.byName||''):'Photo',sub:m?(m.on?fd(m.on)+' · ':'')+(m.at||''):'',wide:true,body:m?`<img class="pmbig" alt="" src="${esc(pmUrl(m,'view'))}">${m.text?`<p class="mt">${esc(m.text)}</p>`:''}`:empty('This photo is not there any more.','info'),foot:Bt('Close','close',null,'ghost')}};
/* removing files of a completed site: said plainly before it is done */
SHEETS.storagedel=(dev,s)=>{const fs=(STORE.files[s.pid]||[]).filter(x=>dev.f['st_'+x.id]),size=fs.reduce((n,x)=>n+x.size,0),p=((STORE.sum&&STORE.sum.projects)||[]).find(x=>x.id===s.pid)||{name:''};
 return {title:'Remove '+plural(fs.length,'file'),sub:esc(p.name)+' · frees '+mb(size),body:`<p>The files go for good: they cannot be brought back. The points, messages, drawings and bills they belong to stay, and the project's history records who removed how much.</p><div class="chips ro">${STK.filter(k=>fs.some(x=>x.k===k[0])).map(k=>`<span class="chip">${k[1]} · ${fs.filter(x=>x.k===k[0]).length}</span>`).join('')}</div>`,foot:cancelB()+Bt('Remove','dostoragedel',s.pid,'bad','x')}};


/* ---------- Home › Action required: make or change a card ---------- */
/* the clients a card can be about: each site's client and its contacts → [id, label, site id, name] */
function clientOpts(){const seen=new Set(),out=[];myProjects().forEach(p=>{const c=p.client||{};
 [[c.id,c.n],...(c.contacts||[]).map(x=>[x.id,x.n])].forEach(([id,n])=>{if(id&&n&&!seen.has(String(id))){seen.add(String(id));out.push([id,n+' · '+p.name,p.id,n])}})});return out}
function actLink(k,id){if(k==='project'){const p=pOf(id);return p?{k,id:p.id,pid:p.id,n:p.name}:null}
 if(k==='drawing'){const d=dOf(id);return d?{k,id:d.id,pid:d.pid,n:sheetNo(d)+' '+d.title}:null}
 if(k==='agency'){const a=agOf(id);return a?{k,id:a.id,pid:false,n:a.n}:null}
 if(k==='client'){const o=clientOpts().find(c=>String(c[0])===String(id));return o?{k,id:o[0],pid:o[2],n:o[3]}:null}return null}
function actForm(dev,x,o){o=o||{};const f=dev.f;Object.keys(f).filter(k=>/^ar_/.test(k)).forEach(k=>delete f[k]);
 if(x){Object.assign(f,{ar_t:x.t||'',ar_tx:x.tx||'',ar_to:x.to||UI.user,ar_ty:x.ty||'todo',ar_col:x.col||'',ar_pin:!!x.pin,ar_due:String(x.due),ar_ckn:(x.ck||[]).length});
  (x.ck||[]).forEach((c,i)=>{f['ar_ck_'+i]=c.t;f['ar_ckon_'+i]=!!c.on});if(![0,1,7].includes(x.due)){f.ar_due_c=true;f.ar_due_t=fdmy(x.due)}
  const l=x.link;f.ar_lk=!l?'':['project','drawing','agency','client'].includes(l.k)?l.k:'keep';f.ar_lid=l?String(l.id):''}
 else{Object.assign(f,{ar_t:o.t||'',ar_tx:'',ar_to:UI.user,ar_ty:'todo',ar_col:'',ar_pin:false,ar_due:'0',ar_ckn:o.list?2:0,ar_lk:'',ar_lid:''});if(o.list){f.ar_ck_0='';f.ar_ck_1=''}}}
SHEETS.act=(dev,s)=>{const f=dev.f,x=s.id?actOf(s.id):null,u=UI.user,n=+f.ar_ckn||0,lk=f.ar_lk||'';
 const opts={project:myProjects().map(p=>[p.id,p.name]),drawing:DB.drawings.filter(d=>myPids().includes(d.pid)).map(d=>[d.id,sheetNo(d)+' '+d.title+' · '+(pOf(d.pid)||{name:''}).name]),
  agency:DB.agencies.filter(a=>!a.arch).sort((a,b)=>a.n.localeCompare(b.n)).map(a=>[a.id,agLbl(a)]),client:clientOpts().map(c=>[c[0],c[1]])}[lk];
 const kinds=[['','Nothing',''],['project','A site','folder'],['drawing','A drawing','dwg'],['agency','An agency','users'],['client','A client','user']];
 if(x&&x.link&&lk==='keep')kinds.push(['keep',x.link.n,LKI[x.link.k]||'link']);
 const tys=[['todo','To-do','check'],['call','Call','phone'],['meet','Meeting','users'],['mail','E-mail','send']];if(x&&!ATY[x.ty]||x&&x.ty==='doc')tys.push([x.ty,actTy(x),actIc(x)]);
 const people=[[u,'Me · '+(me().full||me().n)],...DB.staff.filter(p=>p.id!==u).map(p=>[p.id,p.full||p.n])];
 const given=x&&x.by&&x.by!==u?(stf(x.by).id?stf(x.by).full||stf(x.by).n:x.byn):'';
 const url=x&&x.link&&x.link.url;
 return {title:x?'Edit card':'New card',sub:x?(given?'Given by '+given:'Yours')+(x.at!=null&&x.at<0?' · '+fd(x.at):'')+(x.to!==u?' · for '+(stf(x.to).id?stf(x.to).n:x.ton):''):'Like a note: a title, a few lines, a list. Only you and the person it is for see it.',
 body:`<div class="kfm ${f.ar_col?'k-'+f.ar_col:''}">${fin(dev,'ar_t','Title')}${fta(dev,'ar_tx','Take a note…',3)}
   <div class="ckl">${Array.from({length:n},(_,i)=>`<div class="ckrow"><button type="button" class="kc-cb" data-a="tog" data-v="ar_ckon_${i}" aria-pressed="${!!f['ar_ckon_'+i]}" aria-label="Tick"><i class="box">${ic('check')}</i></button>${fin(dev,'ar_ck_'+i,'List item')}<button type="button" class="ib sm" data-a="arckdel" data-v="${i}" aria-label="Remove the line">${ic('x')}</button></div>`).join('')}
    <button type="button" class="btn sm ghost" data-a="arckadd">${ic('plus')}<span>${n?'Add a line':'Add a checklist'}</span></button></div></div>
  ${fld('When',dueChips(dev,'ar_due',[[0,'Today'],[1,'Tomorrow'],[7,'In a week']],'scroll'))}
  ${fld('For',fsel(dev,'ar_to',people),'Someone else gets a notification on their phone at once, and again on the morning it is due.')}
  ${fld('Kind',chips(dev,'ar_ty',tys,'scroll'))}
  ${fld('About (optional)',chips(dev,'ar_lk',kinds,'scroll')+(opts?(opts.length?fsel(dev,'ar_lid',opts,'Choose'):`<p class="mu f12">Nothing to choose here.</p>`):''),url?'In the back office: '+url:'The card opens it, and the back office shows the activity on it.')}
  <div class="fld"><label>Colour</label><div class="kpal">${['',...ACOL].map(c=>`<button type="button" class="kdot ${c?'k-'+c:'k-none'}" data-a="set" data-v="ar_col=${c}" aria-pressed="${(f.ar_col||'')===c}" aria-label="${c||'No colour'}" title="${c||'No colour'}"></button>`).join('')}</div></div>
  <div class="sw-rows"><button type="button" class="sw-row" data-a="tog" data-v="ar_pin" aria-pressed="${!!f.ar_pin}"><i class="switch"></i><div><b>Pin to the top</b><small>only on your own board</small></div></button></div>
  ${url&&!dev.phone?`<p class="mu f12 klink">${ic('link')}<a href="${esc(url)}" target="_blank" rel="noopener" class="mono">${esc(url)}</a></p>`:''}`,
 foot:(x?`<button type="button" class="btn ghost bad" data-a="actdel" data-v="${esc(x.id)}">${ic('x')}<span>${f.ar_del?'Delete for good?':'Delete'}</span></button>`:'')+cancelB()
  +Bt(x?'Save':'Add','actsave',x?x.id:'','gold','check')}};
/* a card as it reads: the checklist ticks here; Edit only for the one who made it; Done for both */
SHEETS.actv=(dev,s)=>{const x=actOf(s.id),u=UI.user,party=x&&(x.to===u||x.by===u);if(!x)return {title:'Action required',body:`<div class="card">${empty('That card is not there any more.')}</div>`,foot:cancelB()};
 const ck=x.ck||[],late=!x.done&&x.due<0,url=x.link&&x.link.url;
 const when=x.done?`<span class="c-ok">${ic('check')} done${x.doneOn!=null?' '+esc(dueW(x.doneOn)):''}</span>`:`<span class="${dueCls(x.due)}"><b>${late?'late · ':''}${esc(dueW(x.due))}</b> · ${esc(fd(x.due))}</span>`;
 return {title:actTy(x)+(x.done?' · done':''),sub:x.by===u?(x.to===u?'Yours':'You gave it'):party?'Given by '+actName(x.by,x.byn):(x.to===x.by?actName(x.to,x.ton)+"'s own":actName(x.by,x.byn)+' → '+actName(x.to,x.ton)),
 body:`<div class="kfm kview ${x.col?'k-'+x.col:''}">${x.t?`<h3>${esc(x.t)}</h3>`:''}${x.tx?`<p class="kc-tx">${esc(x.tx)}</p>`:''}
   ${ck.length?`<ul class="kc-ck">${ck.map((c,i)=>`<li>${party?`<button type="button" class="kc-cb" data-a="actck" data-v="${esc(x.id)}|${i}" aria-pressed="${!!c.on}" aria-label="${c.on?'Untick':'Tick'}: ${esc(c.t)}"><i class="box">${ic('check')}</i></button>`:`<span class="kc-cb" aria-pressed="${!!c.on}"><i class="box">${ic('check')}</i></span>`}<span class="${c.on?'on':''}">${esc(c.t)}</span></li>`).join('')}</ul>`:''}</div>
  <dl class="kfacts"><dt>${x.done?'Was due':'When'}</dt><dd>${x.done?esc(dueW(x.due))+' · '+esc(fd(x.due)):when}</dd>${x.done&&x.doneOn!=null?`<dt>Done</dt><dd class="c-ok">${ic('check')} ${esc(actWhen(x.doneOn,x.doneT))}${x.doneOn<-1?' · '+esc(fd(x.doneOn)):''}</dd>`:''}${x.at!=null?`<dt>Made</dt><dd>${esc(actWhen(x.at,x.atT))}${x.at<-1?' · '+esc(fd(x.at)):''}</dd>`:''}<dt>For</dt><dd>${x.to===u?'Me':esc(actName(x.to,x.ton))}</dd><dt>Given by</dt><dd>${x.by===u?'Me':esc(actName(x.by,x.byn))}</dd>
   ${x.link?`<dt>About</dt><dd><button type="button" class="kc-lk" data-a="actlink" data-v="${esc(x.id)}">${ic(LKI[x.link.k]||'link')}<span>${esc(x.link.n)}</span></button></dd>`:''}</dl>
  ${x.done&&x.fb?`<div class="note ok">${ic('check')}<span>${esc(x.fb)}</span></div>`:''}
  ${!party?`<p class="mu f12">You see this card because you see every project. Only ${esc(actName(x.by,x.byn))}${x.to!==x.by?' and '+esc(actName(x.to,x.ton)):''} work on it.</p>`:!x.ed&&!x.done?`<p class="mu f12">Only ${esc(actName(x.by,x.byn))}, who made this card, can change it. You can ${ck.length?'tick the list and ':''}mark it done.</p>`:''}
  ${url&&!dev.phone?`<p class="mu f12 klink">${ic('link')}<a href="${esc(url)}" target="_blank" rel="noopener" class="mono">${esc(url)}</a></p>`:''}`,
 foot:(x.ed&&!x.done?Bt('Edit','actedit',x.id,'ghost','edit'):'')+Bt('Close','close',null,'ghost')+(!party?'':x.done?Bt('Open again','actreopen',x.id,'','refresh'):Bt('Done','actdone',x.id,'gold','check'))}};
/* Done, with a note; or Done & reschedule: the same card again on the new day (the back office's "Done & Schedule Next") */
SHEETS.actd=(dev,s)=>{const x=actOf(s.id);if(!x)return {title:'Done',body:`<div class="card">${empty('That card is not there any more.')}</div>`,foot:cancelB()};
 return {title:'Mark done',sub:x.t||actTy(x),
 body:`${fld('Note (optional)',fta(dev,'ad_fb','What was done, e.g. Sent the layout on WhatsApp',3),x.link?'It is also written on '+x.link.n+'.':'')}
  ${fld('Reschedule to',dueChips(dev,'ad_nx',[[1,'Tomorrow'],[2,'In 2 days'],[7,'In a week']],'scroll'),'For Done & reschedule only: this one is marked done and the same card comes back on that day, for '+(x.to===UI.user?'you':actName(x.to,x.ton))+'.')}`,
 foot:(dev.phone?'':cancelB())+Bt('Done & reschedule','actfinnx',x.id,'','refresh')+Bt('Done','actfin',x.id,'gold','check')}};

/* ---- desk.js ---- */
/* Revert Desk: the single window for staff in the browser (rvt_desk), in the Glass theme's own layout:
   a glass navbar on top, frosted panes on the colour field, one strong focus card. List on the left, the record on the right. */
const DNAV=[['today','Today','home'],['projects','Projects','folder'],['drawings','Drawings','dwg'],['questions','Questions','chat'],['mom','MOM','mom'],['bills','Bills','bill'],['review','Review','review'],['storage','Storage','layers'],['setup','Setup','setup']];
function deskCounts(){const ps=myProjects().filter(p=>p.onb).map(p=>p.id);return {today:todayFor(me()).length,projects:myProjects().length,drawings:DB.drawings.filter(d=>ps.includes(d.pid)&&d.st!=='released').length,
 q:openQs(),questions:openQs(),mom:DB.points.filter(x=>ps.includes(x.pid)&&x.st==='open').length,bills:DB.bills.filter(b=>ps.includes(b.pid)&&['submitted','asked','accepted','part_paid'].includes(b.st)).length}}
function deskLogin(dev){const u=me();return `<div class="bw"><div class="bw-bar"><i></i><i></i><i></i><div class="url">${ic('lock')}erp.revert.co.in/office/login</div></div><div class="scr"><div class="desk"><div class="dlogin enter">
  <section class="ink dl-art"><div class="tbr"><span>Revert Desk</span><span>${fdw(0)}</span></div><div class="dl-logo">${LOGO}</div><p class="atag">Architecture · Interior · Green Building</p><h1 class="serif">Every site, <em>drawn</em> and up to date.</h1>
   <p class="hnext">Set a project up once. After that there are two daily acts: releasing a drawing, and writing a point on site. The picture of every project follows from those.</p>${street(DB.projects,workShare,p=>p.area).replace(/data-a="proj"/g,'tabindex="-1"')}</section>
  <section class="dl-form"><h2 class="serif">Welcome back</h2><p class="t2">Log in to the back office.</p>${fld('Email',`<input class="inp" id="dk_login" value="${u.login}@revert.co.in" readonly>`)}${fld('Password',`<input class="inp" id="dk_pw" type="password" value="••••••••" readonly>`)}
   ${Bt('Log in','signin',null,'gold lg blk')}<div class="lbl mt">Demo · log in as</div><div class="chips">${demoUsers()}</div><p class="mu f12">Each person sees only their own projects; money is visible to the owner alone.</p></section></div>${sheetHTML(dev)}</div></div></div>`}
function deskHTML(dev){if(!dev.signed)return deskLogin(dev);const u=me(),c=deskCounts(),sec=dev.sec==='onboard'?'projects':dev.sec,k=dev.sec+'|'+(dev.sec==='projects'?dev.pid+'|'+(dev.ptab||''):dev.sec==='onboard'&&dev.ob?dev.ob.step:''),fresh=dev._k!==k;dev._k=k;
 const body={today:deskToday,projects:deskProjects,drawings:deskDrawings,questions:deskQuestions,mom:deskMom,bills:deskBills,review:deskReview,storage:deskStorage,setup:deskSetup,onboard:d=>`<div class="pad">${obWizard(d)}</div>`}[dev.sec](dev);
 return `<div class="bw"><div class="bw-bar"><i></i><i></i><i></i><div class="url">${ic('lock')}erp.revert.co.in/office</div></div>
 <div class="scr"><div class="desk"><header class="gnav"><button type="button" class="gn-home" data-a="nav" data-v="today" aria-label="Home">${ic('home')}</button><div class="gn-app">${LOGO}</div>
  <nav class="gn-menu" aria-label="Revert Desk">${DNAV.filter(n=>canSec(n[0])).map(n=>`<button type="button" data-a="nav" data-v="${n[0]}" ${sec===n[0]?'aria-current="page"':''}>${ic(n[2])}<span>${n[1]}</span>${c[n[0]]?`<b ${n[0]==='questions'?`class="q" title="${plural(c.q,'question')} waiting for an answer"`:''}>${c[n[0]]}</b>`:''}</button>`).join('')}</nav>
  <div class="gn-r"><span class="gn-co"><i></i>Revert Architects</span><div class="gn-u">${av(u.n)}<div><b>${esc(u.full)}</b><small>${roleLabel(u)}</small></div></div><button type="button" class="ib gn-bell" data-a="notes" aria-label="Notifications" title="Notifications">${ic('bell')}${newNotes()?'<i class="ndot"></i>':''}</button><button type="button" class="ib gn-out" data-a="signout" aria-label="Log out" title="Log out">${ic('out')}</button></div></header>
  <main class="dmain${fresh?' enter':''}" data-sc="dmain_${dev.sec}">${body}</main></div>${sheetHTML(dev)}</div></div>`}
const dhead=(title,sub,right)=>`<header class="dh"><div><h1 class="serif">${title}</h1>${sub?`<p>${sub}</p>`:''}</div><div class="dhr">${right||''}</div></header>`;
const tabsH=(dev,key,list)=>`<div class="tabs" role="tablist">${list.map(t=>`<button type="button" role="tab" data-a="ui" data-v="${key}=${t[0]}" aria-selected="${(dev[key]||list[0][0])===t[0]}">${esc(t[1])}${t[2]!=null?`<i>${t[2]}</i>`:''}</button>`).join('')}</div>`;

const SAY={approve:['drawing to approve','drawings to approve'],draw:['drawing to make','drawings to make'],change:['change to draw','changes to draw'],release:['drawing to release','drawings to release'],question:['question to answer','questions to answer'],decide:['agency to decide','agencies to decide'],
 confirm:['client point to confirm','client points to confirm'],check:['point to check','points to check'],bill:['bill to review','bills to review'],chase:['agency to chase','agencies to chase'],client:['client item to chase','client items to chase'],point:['open point of your own','open points of your own']};
function summary(items){const parts=SECS.map(s=>{const n=items.filter(x=>x.sec===s[0]).length;return n?n+' '+SAY[s[0]][n===1?0:1]:''}).filter(Boolean);
 return parts.length?'You have '+(parts.length>1?parts.slice(0,-1).join(', ')+' and '+parts[parts.length-1]:parts[0])+'.':'All clear. Nothing waits for you.'}
function weekLine(u){const mine=DB.drawings.filter(d=>d.st==='released'&&cur(d).relOn>-7&&(has(u,'designer')?d.ds===u.id:canSee(u,pOf(d.pid)))),rc=mine.flatMap(d=>cur(d).rc);
 return `<div class="week">${ic('refresh')}<span>This week</span> <b>${mine.length}</b> released · <b class="c-ok">${rc.filter(x=>x.opened!=null).length}</b> opened · <b class="${rc.some(x=>x.opened==null)?'c-bad':''}">${rc.filter(x=>x.opened==null).length}</b> not opened</div>`}
function deskToday(dev){const u=me(),it=todayFor(u),ps=myProjects(),on=ps.filter(p=>p.onb),pics=on.map(p=>picture(p));
 const tasks=ps.flatMap(p=>p.tasks.map(t=>[p,t])).slice(0,5).map(([p,t])=>`<div class="rw"><div class="m"><div class="t1">${esc(t.n)}</div><div class="t2">${esc(p.name)} · ${esc(t.stage)}${t.subs?' · '+t.subs+' sub-tasks':''}</div></div></div>`).join('');
 return `<div class="home"><div class="stack"><section class="ink hero"><div class="tbr"><span>${fdw(0)}</span><span>${roleLabel(u)}</span></div><h1 class="serif">${greet()}, <em>${esc(u.n)}</em></h1><p class="hnext">${summary(it)}</p>
    <div class="actbar">${it.length?`<button type="button" class="btn brz" data-a="startq">${ic('play')}<span>Start with the first · ${it.length}</span></button>`:''}${Bt('New project','onb','','oni','plus')}</div>
    ${street(ps,workShare,p=>p.onb?DB.points.filter(x=>x.pid===p.id&&x.st==='open').length+' open':'configure')}</section>
   ${actBlock(dev,8)}${tasks?card('Hand-made tasks','<span class="mu f12">both ways stay</span>',`<div class="rows">${tasks}</div>`):''}</div>
  <div class="stack"><div class="kpis">${kpi('To do',it.length,'c-gold')}${kpi('Blockers',pics.reduce((n,x)=>n+x.blockers.length,0),'c-bad')}${kpi('Open points',pics.reduce((n,x)=>n+x.progress.pt[2],0))}${kpi('To release',pics.reduce((n,x)=>n+x.progress.dr[1]-x.progress.dr[0],0),'c-work')}</div>
   <div class="sech"><h3>To do</h3></div>${todoList(dev,it)}${weekLine(u)}</div>
  <aside class="stack"><div class="sech"><h3>${has(u,'coordinator')?'My sites':'Sites'}</h3>${Bt('New','onb','','sm','plus')}</div>${ps.map(p=>siteCard(p,null,'wide')).join('')}</aside></div>`}

function projHeader(p){return `<div class="prjh"><div class="m"><div class="lbl">${esc(p.label)} · ${esc(p.area)}</div><h1 class="serif">${esc(p.name)}</h1><div class="team">${[p.principal,...p.designers,...p.coords].filter((v,i,a)=>a.indexOf(v)===i).map(s=>av(stf(s).n,'sm')).join('')}<span class="t2">${p.client.n?`client <b>${esc(p.client.n)}</b>`:'no client yet'}${p.coords.length?' · coordinators '+esc(p.coords.map(s=>stf(s).n).join(', ')):''}</span></div></div>
 <div class="phr">${p.done?`${pill('completed'+(p.doneOn!=null?' · '+fd(p.doneOn):''),'ok','check')}${Bt('Open again','siteopen',p.id,'sm','refresh')}`:`${p.onb?stPill(p):''}${Bt(p.onb?'Project configuration':'Configure this project','onb',p.id,p.onb?'sm':'gold','setup')}${Bt('Mark site completed','sitedone',p.id,'sm ghost','check')}`}</div></div>`}
function projTab(p,dev){const t=dev.ptab||'picture',pic=picture(p),dws=DB.drawings.filter(d=>d.pid===p.id),pts=DB.points.filter(x=>x.pid===p.id),bills=DB.bills.filter(b=>b.pid===p.id);
 if(t==='picture')return pictureBlock(p,dev);
 if(t==='work')return `<div class="two wk">${workView(p,dev)}<div class="stack">${card('By agency','',`<div class="rows">${byAgency(p)||empty('No agency decided yet.','users')}</div>`)}
   ${card('Trades and agencies','',`<div class="rows">${p.plan.map(x=>`<div class="rw"><div class="m"><div class="t1">${esc(TX[x.t].n)}</div><div class="t2 ${x.ag?'':'c-bad'}">${x.ag?esc(agN(x.ag))+' · '+esc(agOf(x.ag).people.map(q=>q.n).join(', ')):'undecided · decide by '+fd(x.by)}</div></div><div class="r">${Bt(x.ag?'Change':'Assign','assign',p.id+'|'+x.t,x.ag?'sm':'sm gold')}</div></div>`).join('')}</div>`)}</div></div>`;
 if(t==='drawings')return card('Drawing register',Bt('Add drawings','onbstep',p.id+'|5','sm','plus'),`<div class="rows">${dws.slice().sort((a,b)=>a.due-b.due).map(d=>dwgRow(d,dev)).join('')||empty('No drawing on the list yet.','dwg')}</div>`);
 if(t==='mom'){const v=dev.vid&&visOf(dev.vid);if(v&&v.pid===p.id)return `<div class="stack">${Bt('All visits','ui','vid=','sm ghost','back')}${momCapture(v,dev)}</div>`;
  const f=dev.mf==='late'?'open':dev.mf||'open',nck=pts.filter(x=>x.st==='open'&&x.rev==='check').length,list=pts.filter(x=>f==='all'||(f==='check'?x.st==='open'&&x.rev==='check':x.st===f)).sort((a,b)=>b.n-a.n);
  return `<div class="stack">${visitsCard(dev,p.id,Bt('Start MOM','startmom',p.id,'sm gold','plus'))}
   ${card('Points',`<div class="seg sm">${[['open','Open'],['check','To check'+(nck?' · '+nck:'')],['closed','Closed'],['all','All']].map(o=>`<button data-a="ui" data-v="mf=${o[0]}" aria-pressed="${f===o[0]}">${o[1]}</button>`).join('')}</div>${Bt('PDF','mompdf',p.id,'sm ghost','file')}${Bt('Raise point','raise',p.id,'sm','plus')}`,ptList(list,dev))}</div>`}
 if(t==='client'){const un=pts.filter(x=>x.kind==='client'&&x.st==='open'&&!x.confirmed),cd=dws.filter(d=>d.forClient);
  return `<div class="stack"><div class="two">${card('Client access','',`<div class="rows">${p.client.contacts.length?'':`<div class="rw"><div class="m"><div class="t1">${esc(p.client.n||'No client yet')}</div><div class="t2">${p.client.n?'No contact number yet.':'Add the client when you have the details.'} Nothing is sent to the client until then.</div></div><div class="r">${Bt(p.client.n?'Add contact':'Add client','onb',p.id,'sm','plus')}</div></div>`}${p.client.contacts.map((c,i)=>`<div class="rw"><div class="m"><div class="t1">${av(c.n,'sm')}<span>${esc(c.n)}</span></div><div class="t2">${!c.ph?'no number yet':esc(c.ph)+' · '+(!c.inv?'not invited yet':c.invst&&c.invst!=='sent'?`<span class="c-wait">invitation ${esc(c.invst)}: it did not leave</span>`:'<span class="c-ok">invited · app or link</span>')}</div>${c.inv&&c.invwhy?`<div class="t2 c-wait">${esc(c.invwhy)}</div>`:''}</div><div class="r">${!c.ph?Bt('Add number','onb',p.id,'sm','plus'):c.inv?Bt('Copy link','copylink',p.id,'sm ghost','link')+(c.invst&&c.invst!=='sent'?Bt('Invite again','invite',p.id+'|'+i,'sm wa','wa'):''):Bt('Invite','invite',p.id+'|'+i,'sm wa','wa')}</div></div>`).join('')}</div>
    <div class="note">${ic('eye')}The client sees two things only: the drawings marked for the client, and what Revert needs from them.</div>`)}
   ${card('Waiting for the client',Bt('Raise item','raiseclient',p.id,'sm','plus'),`<div class="rows">${nextRows(p,pic,{nt:'client'})}${un.map(x=>ptRow(x,dev)).join('')}</div>`)}</div>
   ${card('Drawings for the client','',`<div class="rows">${cd.map(d=>dwgRow(d,dev)).join('')||empty('No drawing is marked for the client.','dwg')}</div>`)}</div>`}
 if(t==='bills')return `<div class="stack">${card('Bills',Bt('Ask for bill','askbill',p.id,'sm gold','plus'),`<div class="rows">${bills.map(b=>billRow(b,dev)).join('')||empty('No bill asked yet.','bill')}</div>`)}${can('money')?card('Money on this project',pill('amounts','gold','lock'),moneyView(bills)):`<div class="note">${ic('lock')}Amounts and totals are shown to the people given access to them.</div>`}</div>`;
 return card('Earlier tasks','<span class="mu f12">made by hand · they keep working as before</span>',`<div class="rows">${p.tasks.map(x=>`<div class="rw"><div class="m"><div class="t1">${esc(x.n)}</div><div class="t2">${esc(x.stage)} · ${x.subs} sub-tasks · ${x.mom} MOM ${x.mom===1?'entry':'entries'}${x.moved?' moved to the new MOM':''}</div></div><div class="r">${/^\d|MOM/i.test(x.n)?'<span class="mu f12">date task · no longer needed for MOM</span>':Bt('Use as a room','taskent',p.id+'|'+x.id,'sm')}</div></div>`).join('')||empty('No hand-made task on this project.','list')}</div>
   <div class="note">${ic('info')}Staff can keep creating tasks by hand. “Use as a room” marks an earlier room task as an entity instead of creating a second one.</div>`)}
function deskProjects(dev){const done=dev.pfilt==='done',act=myProjects(),fin=doneProjects(),ps=done?fin:act,p=ps.find(x=>x.id===dev.pid)||ps[0];
 const filt=`<div class="chips pfilt"><button type="button" class="chip" data-a="ui" data-v="pfilt=" aria-pressed="${!done}">Active · ${act.length}</button><button type="button" class="chip" data-a="ui" data-v="pfilt=done" aria-pressed="${done}">${ic('check')}Completed · ${fin.length}</button></div>`;
 if(!p)return `<div class="split"><aside class="sl"><div class="slh"><h2 class="serif">Projects</h2>${Bt('New','onb','','sm gold','plus')}</div>${filt}</aside><section class="sd">${empty(done?'No completed site yet. A site marked completed is kept here.':'No project is visible to you yet.','folder')}</section></div>`;
 const tabs=p.onb?[['picture','Picture'],['work','Work'],['drawings','Drawings',DB.drawings.filter(d=>d.pid===p.id&&d.st!=='released').length],['mom','MOM',DB.points.filter(x=>x.pid===p.id&&x.st==='open').length],['client','Client'],['bills','Bills'],['tasks','Earlier tasks']]:[['mom','MOM'],['tasks','Earlier tasks']];
 if(!tabs.some(t=>t[0]===(dev.ptab||'picture')))dev.ptab=tabs[0][0];dev.pid=p.id;
 return `<div class="split"><aside class="sl" data-sc="plist"><div class="slh"><h2 class="serif">Projects</h2>${Bt('New','onb','','sm gold','plus')}</div>${filt}${ps.map(x=>siteCard(x,dev,'row')).join('')}</aside>
  <section class="sd" data-sc="pdetail">${projHeader(p)}${!p.onb?`<div class="note gold big">${ic('layers')}<span><b>This project runs the earlier way.</b> ${p.tasks.length} hand-made tasks and their MOM entries are here. Configure it to add rooms, trades and drawings beside what is there; nothing is converted or removed.</span></div>`:''}
  ${tabsH(dev,'ptab',tabs)}${projTab(p,dev)}</section></div>`}

function deskDrawings(dev){const ps=myProjects().map(p=>p.id),mine=dev.dmine==='mine',all=DB.drawings.filter(d=>ps.includes(d.pid)&&(!mine||d.ds===UI.user));
 const G={draw:all.filter(d=>d.st==='to_draw'||d.st==='in_progress'),awaiting:all.filter(d=>d.st==='awaiting'),release:all.filter(d=>d.st==='approved'),released:all.filter(d=>d.st==='released'),unopened:all.filter(d=>d.st==='released'&&cur(d).rc.some(r=>r.opened==null)),q:all.filter(d=>d.q.some(q=>!q.ans))};
 const t=dev.dtab&&G[dev.dtab]?dev.dtab:(G.q.length?'q':'draw'),list=G[t].slice().sort((a,b)=>t==='released'?cur(b).relOn-cur(a).relOn:a.due-b.due),d=list.find(x=>x.id===dev.drawer)||dOf(dev.drawer)||list[0];
 return dhead('Drawings','All drawings across your projects. A drawing is released only through the system.',`<div class="seg sm">${[['all','All'],['mine','Mine']].map(o=>`<button data-a="ui" data-v="dmine=${o[0]}" aria-pressed="${(dev.dmine||'all')===o[0]}">${o[1]}</button>`).join('')}</div>`)
  +tabsH(Object.assign({},dev,{dtab:t}),'dtab',[...(G.q.length?[['q','Questions to answer',G.q.length]]:[]),['draw','To draw',G.draw.length],['awaiting','Awaiting approval',G.awaiting.length],['release','To release',G.release.length],['released','Released',G.released.length],['unopened','Not opened',G.unopened.length],...(G.q.length?[]:[['q','Questions',0]])])
  +`<div class="split in"><aside class="sl" data-sc="dlist"><div class="rows sel">${list.map(x=>dwgRow(x,dev,true).replace('class="rw lk"',`class="rw lk ${d&&d.id===x.id?'cur':''}"`)).join('')||empty('Nothing in this list.')}</div></aside><section class="sd" data-sc="ddetail">${d?dwgDetail(d,dev):empty('Choose a drawing.','dwg')}</section></div>`}

function deskMom(dev){const ps=myProjects().map(p=>p.id),pf=dev.mp?+dev.mp:0,pts=DB.points.filter(x=>ps.includes(x.pid)&&(!pf||x.pid===pf)),open=pts.filter(x=>x.st==='open'),f=dev.mf||'open';
 const by={};open.forEach(x=>{const k=partyName(pOf(x.pid),x);by[k]=by[k]||[0,0];by[k][0]++;if(x.due<0)by[k][1]++});const top7=Object.entries(by).sort((a,b)=>b[1][0]-a[1][0]).slice(0,7);
 const wk=[5,4,3,2,1,0].map(w=>{const a=-7*w-6,b=-7*w;return [fd(a),pts.filter(x=>{const v=x.vid&&visOf(x.vid),on=v?v.date:-1;return on>=a&&on<=b}).length,pts.filter(x=>x.st==='closed'&&x.closedOn>=a&&x.closedOn<=b).length]}),wm=Math.max(1,...wk.map(x=>Math.max(x[1],x[2])));
 const nck=open.filter(x=>x.rev==='check').length,list=pts.filter(x=>f==='all'||(f==='late'?x.st==='open'&&x.due<0:f==='check'?x.st==='open'&&x.rev==='check':x.st===f)).sort((a,b)=>a.due-b.due),vs=DB.visits.filter(v=>ps.includes(v.pid)&&(!pf||v.pid===pf)).sort((a,b)=>b.date-a.date);
 return dhead('MOM','Visits and points across projects. A point agreed on site is a MOM point in the app.',`<select class="inp sm" data-ui="mp" aria-label="Project"><option value="">All projects</option>${myProjects().map(p=>`<option value="${p.id}" ${pf===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}</select>`)
  +`<div class="kpis">${kpi('Open points',open.length)}${kpi('Past their date',open.filter(x=>x.due<0).length,'c-bad')}${kpi('Closed this week',pts.filter(x=>x.st==='closed'&&x.closedOn>-7).length,'c-ok')}${kpi('Visits this month',vs.filter(v=>v.date>-18).length,'c-gold')}</div>
  <div class="two">${card('Open points by person','<span class="mu f12">one tick per point · red = past its date</span>',`<div class="hbars">${top7.map(e=>`<div class="hb"><span>${esc(e[0])}</span>${ticks(e[1][1],e[1][0],'split')}<b class="num">${e[1][0]}</b></div>`).join('')||empty('No open point.')}</div>`)}
  ${card('Raised and closed, by week','',`<div class="vbars">${wk.map(x=>`<div class="vb"><div class="vbt"><i style="height:${x[1]/wm*100}%" title="${x[1]} raised"></i><i class="ok" style="height:${x[2]/wm*100}%" title="${x[2]} closed"></i></div><span>${x[0]}</span></div>`).join('')}</div><div class="legend"><span><i class="sw gold"></i>raised</span><span><i class="sw done"></i>closed</span></div>`)}</div>
  ${visitsCard(dev,pf)}
  ${card('Points',`<div class="seg sm">${[['open','Open'],['check','To check'+(nck?' · '+nck:'')],['late','Past date'],['closed','Closed'],['all','All']].map(o=>`<button data-a="ui" data-v="mf=${o[0]}" aria-pressed="${f===o[0]}">${o[1]}</button>`).join('')}</div>`,ptTable(list,dev,{proj:1}))}`}

/* questions: the threads on the left, the one in hand on the right with what it is about, answered in place */
function deskQuestions(dev){const all=qThreads(myPids()),nOpen=all.filter(t=>t.open).length,f=dev.qf==='all'?'all':'open',list=all.filter(t=>f==='all'||t.open),cur=all.find(t=>t.id===dev.qt)||list[0];
 return dhead('Questions','Every question asked on a drawing, by an agency or by a client. Open one to see what it is about, and answer it there.',`<div class="seg sm">${[['open','To answer',nOpen],['all','All',all.length]].map(o=>`<button data-a="ui" data-v="qf=${o[0]}" aria-pressed="${f===o[0]}">${o[1]}<i>${o[2]}</i></button>`).join('')}</div>`)
  +`<div class="split in qsp"><aside class="sl" data-sc="qlist"><div class="rows sel">${list.map(t=>qRow(t,dev,cur&&cur.id===t.id)).join('')||empty(f==='all'?'No question has been asked yet.':'No question waits for an answer.','chat')}</div></aside>
   <section class="sd" data-sc="qdetail">${cur?`<div class="card thc">${thView(cur,dev)}</div>`:`<div class="card">${empty('Questions from agencies and clients appear here.','chat')}</div>`}</section></div>`}

function deskBills(dev){const ps=myProjects().map(p=>p.id),all=DB.bills.filter(b=>ps.includes(b.pid)),G={review:all.filter(b=>b.st==='submitted'),asked:all.filter(b=>b.st==='asked'||b.st==='returned'),unpaid:all.filter(b=>b.st==='accepted'||b.st==='part_paid'),paid:all.filter(b=>b.st==='paid'),all};
 const t=dev.btab||'review';return dhead('Bills','Revert asks, the agency uploads, Revert records what is paid and by whom. No advances.',Bt('Ask for a bill','askbill','','gold','plus'))
  +tabsH(dev,'btab',[['review','To review',G.review.length],['asked','Asked',G.asked.length],['unpaid','Unpaid',G.unpaid.length],['paid','Paid',G.paid.length],['all','All',all.length]])
  +`<div class="stack">${card('Bills','',`<div class="rows">${G[t].map(b=>billRow(b,dev,true)).join('')||empty('Nothing in this list.')}</div>`)}${can('money')?card('Money, all projects',pill('amounts','gold','lock'),moneyView(all)):`<div class="note">${ic('lock')}Amounts and totals are shown to the people given access to them. You see the document and the status.</div>`}</div>`}

function deskReview(dev){const ps=myProjects(),rows=ps.map(p=>[p,picture(p)]),n=k=>rows.filter(r=>r[0].onb&&r[1].status===k).length;
 const cellp=(a,b,c,w)=>`<td><div class="num"><b>${a}</b><span class="mu"> / ${b}</span></div>${ticks(a,b,c,w)}</td>`;
 return dhead('Review','The weekly board. One row per project; every count opens the project.','')
  +`<div class="kpis">${kpi('Stuck',n('stuck'),'c-bad')}${kpi('Needs attention',n('attention'),'c-wait')}${kpi('On track',n('ok'),'c-ok')}${kpi('Not configured',ps.filter(p=>!p.onb).length)}</div>
  ${card('Projects','',`<div class="tw"><table class="tb rv"><thead><tr><th>Project</th><th>Status</th><th>Agencies</th><th>Drawings</th><th>Work</th><th>Points</th><th>Blockers</th><th></th></tr></thead><tbody>${rows.map(([p,pic])=>{const g=pic.progress,old=pic.blockers[0];
   return p.onb?`<tr class="lk" data-a="proj" data-v="${p.id}"><td><b>${esc(p.name)}</b><div class="t2">${esc(p.label)}</div></td><td>${stPill(p)}</td>${cellp(g.ag[0],g.ag[1],'brz')}${cellp(g.dr[0],g.dr[1],'brz')}${cellp(g.wk[0],g.wk[1],'ok',g.wk[2])}${cellp(g.pt[0],g.pt[1],'ok')}<td>${pic.blockers.length?`<b class="c-bad num">${pic.blockers.length}</b><div class="t2">${esc(old.text)} · ${old.age} d</div>`:'<span class="c-ok b">none</span>'}</td><td>${ic('chev','mu')}</td></tr>`
    :`<tr class="lk" data-a="proj" data-v="${p.id}"><td><b>${esc(p.name)}</b><div class="t2">${esc(p.label)}</div></td><td>${pill('to configure','gold')}</td><td colspan="5" class="mu">Runs the earlier way: ${p.tasks.length} hand-made tasks. Configure it to see its picture.</td><td>${ic('chev','mu')}</td></tr>`}).join('')}</tbody></table></div>`)}`}

/* Storage: each site's files by kind, largest first; a completed site's files can be chosen and removed */
function storageSample(){const ps=DB.projects.filter(p=>p.onb||p.tasks.length);const sum={projects:ps.map((p,i)=>{const k={photo:(6+i*3)*1048576*1.7,video:i%2?24*1048576:0,voice:(i+1)*262144,drawing:(4+i)*1048576,bill:i*524288,file:(2+i)*1048576};
  return {id:p.id,name:p.name,done:!!p.done,doneOn:p.doneOn,k,total:Object.values(k).reduce((a,b)=>a+b,0)}}).sort((a,b)=>(a.done===b.done?b.total-a.total:a.done?-1:1))};sum.total=sum.projects.reduce((n,p)=>n+p.total,0);return sum}
function storageFilesSample(pid){const pts=DB.points.filter(x=>x.pid===+pid&&x.photo);return [...pts.map(x=>({id:'f'+x.id,k:'photo',what:'Point '+x.n,name:'photo.jpg',size:1.8*1048576,on:x.on})),{id:'fv'+pid,k:'video',what:'Point 3 · Kitchen',name:'video.mp4',size:9.6*1048576,on:-4},{id:'fd'+pid,k:'drawing',what:'FL-01 Furniture layout · rev 2',name:'FL-01.pdf',size:3.2*1048576,on:-12}]}
function deskStorage(dev){if(!canStorage())return dhead('Storage','')+empty('Storage is for owners and principal consultants.','lock');
 const st=STORE.sum||(STORE_LOAD?null:(STORE.sum=storageSample()));
 if(!st)return dhead('Storage','What each site’s files take on the server')+`<div class="card">${empty('Reading the sizes of the files…','layers')}</div>`;
 if(dev.stp)return storageProject(dev,+dev.stp,st);
 const max=Math.max(1,...st.projects.map(p=>p.total));
 return dhead('Storage',`${mb(st.total)} in all · ${plural(st.projects.length,'site')} with files`,Bt('Refresh','storageload','','sm','refresh'))
  +`<div class="note">${ic('info')}<span>Files of a site marked <b>completed</b> can be removed to save space. The points, messages, drawings and bills stay; only their files go. Active sites can only be looked at.</span></div>`
  +card('Sites','<span class="mu f12">largest first · completed sites on top</span>',`<div class="tw"><table class="tb stt"><thead><tr><th>Site</th>${STK.map(k=>`<th>${k[1]}</th>`).join('')}<th>Total</th><th></th></tr></thead><tbody>${st.projects.map(p=>`<tr class="lk" data-a="storageopen" data-v="${p.id}"><td><b>${esc(p.name)}</b><div class="t2">${p.done?`<span class="c-ok">completed${p.doneOn!=null?' · '+fd(p.doneOn):''}</span>`:'active'}</div></td>${STK.map(k=>`<td class="mono">${p.k[k[0]]?mb(p.k[k[0]]):'<span class="mu">—</span>'}</td>`).join('')}<td><div class="stbar"><i style="width:${Math.max(2,Math.round(100*p.total/max))}%"></i></div><b class="mono">${mb(p.total)}</b></td><td>${ic('chev','mu')}</td></tr>`).join('')||`<tr><td colspan="9">${empty('No site has files yet.','layers')}</td></tr>`}</tbody></table></div>`)}
function storageProject(dev,pid,st){const p=st.projects.find(x=>x.id===pid)||{id:pid,name:(pOf(pid)||{}).name||'',k:{},total:0,done:!!(pOf(pid)||{}).done},f=dev.f;
 const fs=STORE.files[pid]||(STORE_LOAD?null:(STORE.files[pid]=storageFilesSample(pid)));
 const head=`<div class="stbk">${Bt('All sites','ui','stp=','sm ghost','back')}</div>`+dhead(esc(p.name),`${mb(p.total)} · ${p.done?'completed: its files can be removed':'active: its files can only be looked at'}`);
 if(!fs)return head+`<div class="card">${empty('Reading the files…','layers')}</div>`;
 const sel=fs.filter(x=>f['st_'+x.id]),selSize=sel.reduce((n,x)=>n+x.size,0);
 return head+(p.done?'':`<div class="note gold">${ic('lock')}<span>Mark the site completed (Projects › the site › Mark site completed) to remove its files.</span></div>`)
  +STK.filter(k=>fs.some(x=>x.k===k[0])).map(k=>{const items=fs.filter(x=>x.k===k[0]),tot=items.reduce((n,x)=>n+x.size,0),all=items.every(x=>f['st_'+x.id]);
   return card(`${k[1]} · ${items.length}`,`<span class="mono">${mb(tot)}</span>${p.done?`<button type="button" class="chip" data-a="storageall" data-v="${k[0]}" aria-pressed="${all}">${ic('check')}${all?'All chosen':'Choose all'}</button>`:''}`,
    `<div class="rows">${items.map(x=>p.done?`<button type="button" class="rw lk ck" data-a="tog" data-v="st_${x.id}" aria-pressed="${!!f['st_'+x.id]}"><i class="box">${ic('check')}</i><div class="m"><div class="t1">${esc(x.what||x.name)}</div><div class="t2">${esc(x.name)}${x.on!=null?' · '+fd(x.on):''}</div></div><div class="r mono">${mb(x.size)}</div></button>`
     :`<div class="rw"><div class="m"><div class="t1">${esc(x.what||x.name)}</div><div class="t2">${esc(x.name)}${x.on!=null?' · '+fd(x.on):''}</div></div><div class="r mono">${mb(x.size)}</div></div>`).join('')}</div>`)}).join('')
  +(fs.length?'':`<div class="card">${empty('No file is left on this site.','check')}</div>`)
  +(p.done&&fs.length?`<div class="stfoot">${sel.length?`<span><b>${sel.length}</b> chosen · frees <b>${mb(selSize)}</b></span>`:'<span class="mu">Choose the files to remove.</span>'}${Bt('Remove chosen files','storagedel',pid,'bad','x')}</div>`:'')}

/* Setup lists with a small settings menu (3 Dec 2026): tick rows, then Archive or Restore from the menu, so nothing is
   archived by a stray click; the Archived filter shows what was archived. */
const viewChips=(dev,k,act,arch)=>`<div class="chips seg">${[['live','Active',act],['arch','Archived',arch]].map(o=>`<button type="button" class="chip sm" data-a="mview" data-v="${k}|${o[0]}" aria-pressed="${(dev.f[k+'view']||'live')===o[0]}">${o[1]} <i class="mono">${o[2]}</i></button>`).join('')}</div>`;
const pickBox=(k,id,on)=>`<button type="button" class="tk" data-a="mpick" data-v="${k}|${id}" aria-pressed="${on}" aria-label="Choose">${ic('check')}</button>`;
const setMenu=(dev,k,shown)=>{const sel=(dev.f[k+'sel']||[]).filter(id=>shown.includes(String(id))),arch=dev.f[k+'view']==='arch',open=dev.f.menu===k;
 return `<div class="mwrap"><button type="button" class="ib sm" data-a="mopen" data-v="${k}" aria-label="More" aria-expanded="${open}">${ic('more')}</button>${open?`<div class="mpop" role="menu">
  <button type="button" role="menuitem" data-a="mall" data-v="${k}">${ic('check')}<span>${sel.length===shown.length&&shown.length?'Clear the choice':'Choose all '+shown.length}</span></button>
  ${arch?`<button type="button" role="menuitem" data-a="mrestore" data-v="${k}" ${sel.length?'':'disabled'}>${ic('refresh')}<span>Restore ${sel.length?plural(sel.length,'chosen one'):'the chosen ones'}</span></button>`
        :`<button type="button" role="menuitem" class="danger" data-a="marchive" data-v="${k}" ${sel.length?'':'disabled'}>${ic('x')}<span>Archive ${sel.length?plural(sel.length,'chosen one'):'the chosen ones'}</span></button>`}
  <div class="mhint">${sel.length?'':'Tick the rows first.'}</div></div>`:''}</div>`};
function deskSetup(dev){const own=can('setup'),cm=canMasters(),t=own?(dev.stab||'settings'):cm&&['sets','agencies'].includes(dev.stab)?dev.stab:'agencies',s=DB.set;let b='';
 const sw=(k,on,label,hint)=>`<button type="button" class="sw-row" data-a="setting" data-v="${k}" aria-pressed="${on}"><i class="switch"></i><div><b>${label}</b><small>${hint}</small></div></button>`;
 const stp=(k,label,hint)=>`<div class="sw-row"><div class="stepper"><button type="button" class="ib" data-a="limit" data-v="${k}|-1" aria-label="Less">−</button><b class="num">${s.lim[k]}</b><button type="button" class="ib" data-a="limit" data-v="${k}|1" aria-label="More">+</button></div><div><b>${label}</b><small>${hint}</small></div></div>`;
 if(t==='settings')b=`<div class="two">${card('Rules','',sw('approval',s.approval,'Release needs the principal’s approval','On: a designer sends for approval and the principal approves. Off: the designer releases directly.')+sw('clientConfirm',s.clientConfirm,'Client points need the office to confirm','On: a point for the client appears to them only after the office confirms it.'))}
   ${card('Day limits for the project picture','',stp('open','Drawing not opened','days after release before it becomes a blocker (B8)')+stp('q','Question unanswered','working days before it becomes a blocker (B9)')+stp('bill','Bill not reviewed','days after upload before it becomes a blocker (B10)')+stp('stuck','Stuck','a blocker older than this many days turns the project “Stuck”')+stp('remind','Remind agencies of open points','every this many days, and on the point’s last day, until the agency marks it done (WhatsApp; 0 = never)'))}</div>
   ${card('WhatsApp','',sw('sending',s.sending,'Sending is on','Off: nothing leaves; every message is logged as “held”. Always off on a test copy.')+`<div class="kv"><div><span>Dedicated number</span><b class="mono">${s.number}</b></div><div><span>Connector</span><b class="c-ok">paired · caps per minute and per day stay on</b></div></div>`)}`;
 if(t==='trades')b=card('Trades',Bt('Add a trade','sheet','addtrade','sm gold','plus'),`<div class="tw"><table class="tb"><thead><tr><th>Trade</th><th>Short</th><th>ગુજરાતી</th><th>हिंदी</th><th>Agencies</th><th>Phases of the work <span class="mu f12">· a line names the one it is at</span></th></tr></thead><tbody>${TRADES.map(x=>`<tr><td><b>${esc(x.n)}</b></td><td class="mono">${esc(x.s)}</td><td class="gu">${esc(x.gu)}</td><td class="gu">${esc(x.hi)}</td><td>${DB.agencies.filter(a=>!a.arch&&a.tr.includes(x.id)).length}</td>
   <td><div class="phed">${(PH[x.id]||[]).map((ph,i)=>`<span class="chip phc"><i class="mono">${i+1}</i>${esc(ph.n)}<button type="button" class="ib xs" data-a="delphase" data-v="${x.id}|${ph.id}" aria-label="Take ${esc(ph.n)} off">${ic('x')}</button></span>`).join('')}<span class="phadd">${fin(dev,'np_'+x.id,'Add a phase')}<button type="button" class="ib xs" data-a="addphase" data-v="${x.id}" aria-label="Add the phase">${ic('plus')}</button></span></div></td></tr>`).join('')}</tbody></table></div>`);
 if(t==='rooms')b=card('Room types and their usual trades','<span class="mu f12">tap to change what is pre-ticked at onboarding</span>',`<div class="gw"><table class="gr tks"><thead><tr><th></th>${TRADES.map(x=>`<th><div class="gh">${esc(x.s)}</div></th>`).join('')}</tr></thead><tbody>${ETYPES.map(e=>`<tr><th><div class="ge">${esc(e.n)}</div><div class="gs mu">${e.kind}</div></th>${TRADES.map(x=>`<td><button type="button" class="tk" data-a="ettoggle" data-v="${esc(e.n)}|${x.id}" aria-pressed="${e.tr.includes(x.id)}" aria-label="${esc(e.n+' '+x.n)}">${ic('check')}</button></td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
 if(t==='presets')b=`<div class="pgrid">${PRESETS.map(p=>card(esc(p.n),pill(p.kind,'plain'),`<div class="chips ro">${p.e.map(e=>`<span class="chip">${esc(e[0])}${e[1]>1?' × '+e[1]:''}</span>`).join('')}<span class="chip">Whole site</span></div>`)).join('')}</div>`;
 if(t==='sets'){const arch=dev.f.dtview==='arch',all=DTYPES.map((x,i)=>[x,i]),rows=all.filter(r=>!!r[0].arch===arch),sel=dev.f.dtsel||[],shown=rows.map(r=>String(r[0].id));
  b=card(arch?'Archived drawings':'Standard drawing sets',`<span class="mu f12">${arch?'no longer proposed at onboarding · drawings made from them stay':'proposed at onboarding for every ticked trade'}</span>${viewChips(dev,'dt',all.filter(r=>!r[0].arch).length,all.filter(r=>r[0].arch).length)}${cm&&!arch?Bt('Add a drawing','dtnew',null,'sm gold','plus'):''}${cm?setMenu(dev,'dt',shown):''}`,
   rows.length?`<div class="tw"><table class="tb"><thead><tr>${cm?'<th></th>':''}<th>Code</th><th>Drawing</th><th>Trade</th><th>For client</th><th>Client approves</th><th class="ar">Due after</th>${cm&&!arch?'<th></th>':''}</tr></thead><tbody>${rows.map(([x,i])=>`<tr>${cm?`<td>${pickBox('dt',x.id,sel.includes(String(x.id)))}</td>`:''}<td><span class="sheet">${esc(x.code)}</span></td><td><b>${esc(x.n)}</b></td><td>${x.t&&TX[x.t]?esc(TX[x.t].n):'<span class="c-gold b">General set</span>'}</td>
   <td><button type="button" class="tk" data-a="dtflag" data-v="${i}|client" aria-pressed="${x.client}" aria-label="for client" ${cm&&!arch?'':'disabled'}>${ic('check')}</button></td><td><button type="button" class="tk" data-a="dtflag" data-v="${i}|appr" aria-pressed="${x.appr}" aria-label="client approves" ${cm&&!arch?'':'disabled'}>${ic('check')}</button></td><td class="ar num">${x.off} d</td>
   ${cm&&!arch?`<td class="ar">${Bt('','dtedit',i,'sm ghost','edit')}</td>`:''}</tr>`).join('')}</tbody></table></div>`:empty(arch?'No archived drawing.':'No drawing yet.','dwg'))}
 if(t==='agencies'){const arch=dev.f.agview==='arch',rows=DB.agencies.filter(a=>!!a.arch===arch),sel=dev.f.agsel||[],shown=rows.map(a=>String(a.id));
  const row=a=>`<div class="rw${cm?' pk':''}">${cm?pickBox('ag',a.id,sel.includes(String(a.id))):''}<div class="m"><div class="t1">${av(a.n,'sm')}<span>${esc(a.n)}</span><span class="mu f12"> · ${esc(a.tr.map(x=>TX[x]?TX[x].n:x).join(', '))}</span></div><div class="t2">${a.people.map(p=>esc(p.n)+' · <span class="mono">'+esc(p.ph)+'</span>').join(' &nbsp;|&nbsp; ')||'<span class="mu">no person yet</span>'}</div></div><div class="r">${pill(({gu:'ગુજરાતી',hi:'हिंदी',en:'English'})[a.lang]||'English','plain','globe')}${pill(plural(agProjects(a.id).length,'site'),'gold')}${cm&&!arch?Bt('Edit','agedit',a.id,'sm ghost','edit'):''}</div></div>`;
  b=card(arch?'Archived agencies':'Agencies and their people',`${arch?'<span class="mu f12">not offered on projects · no sign-in · earlier sites keep their name</span>':cm?'':'<span class="mu f12">changed by people with Setup or Set up projects</span>'}${viewChips(dev,'ag',DB.agencies.filter(a=>!a.arch).length,DB.agencies.filter(a=>a.arch).length)}${cm&&!arch?Bt('Add an agency','agnew',null,'sm gold','plus'):''}${cm?setMenu(dev,'ag',shown):''}`,
   rows.length?`<div class="rows">${rows.map(row).join('')}</div>`:empty(arch?'No archived agency.':'No agency yet.','users'))}
 if(t==='staff')b=card('Staff, roles and access','<span class="mu f12">a role ticks its usual access · change the ticks per person</span>',`<div class="rows">${DB.staff.map(u=>{const acc=accOf(u);return `<div class="rw staffacc"><div class="m"><div class="t1">${av(u.n,'sm')}<span>${esc(u.full)}</span></div><div class="t2">login <span class="mono">${u.login}</span></div>
   <div class="chips acc">${ACCK.map(k=>`<button type="button" class="chip tg sm" data-a="acctog" data-v="${u.id}|${k[0]}" aria-pressed="${acc.includes(k[0])}">${ic('check')}${k[1]}</button>`).join('')}</div></div><div class="r"><div class="chips">${['owner','principal','designer','coordinator'].map(r=>`<button type="button" class="chip tg sm" data-a="roletog" data-v="${u.id}|${r}" aria-pressed="${u.roles.includes(r)}">${ic('check')}${r}</button>`).join('')}</div></div></div>`}).join('')}</div>`);
 if(t==='tpl')b=card('Message templates','<span class="mu f12">one text per event and language · only this service sends</span>',`<div class="tw"><table class="tb"><thead><tr><th>Event</th><th>English</th><th>ગુજરાતી</th><th>हिंदी</th></tr></thead><tbody>${Object.keys(TPL).map(k=>`<tr><td class="mono">${k}</td><td>${esc(TPL[k].en)}</td><td class="gu">${esc(TPL[k].gu)}</td><td class="gu">${esc(TPL[k].hi)}</td></tr>`).join('')}</tbody></table></div>`);
 if(t==='etl'){const R=[['Shah Residence',64,9,55,31,6],['Mehta Office',118,14,104,52,4],['Patel Bungalow',58,21,37,24,11],['Desai Dental Clinic',22,3,19,9,2],['Vora Residence',141,26,115,66,13],['Sanghvi Hospital, OPD',203,38,165,97,17],['13 more projects',319,40,279,148,41]],T=R.reduce((a,r)=>a.map((v,i)=>v+r[i+1]),[0,0,0,0,0]);
  b=`<div class="kpis">${kpi('Entries moved',T[0])}${kpi('Open',T[1],'c-wait')}${kpi('Closed',T[2],'c-ok')}${kpi('Photos, by checksum',T[3])}${kpi('Visits',T[4])}</div>${card('Verification report','<span class="pill ok">'+ic('check')+'before = after, every project</span>',`<div class="tw"><table class="tb"><thead><tr><th>Project</th><th class="ar">Entries</th><th class="ar">Open</th><th class="ar">Closed</th><th class="ar">Photos</th><th class="ar">Visits</th><th>Check</th></tr></thead><tbody>${R.map(r=>`<tr><td><b>${r[0]}</b></td>${r.slice(1).map(v=>`<td class="ar num">${v} <span class="mu">= ${v}</span></td>`).join('')}<td>${pill('equal','ok','check')}</td></tr>`).join('')}</tbody></table></div>
   <div class="note">${ic('info')}<span>Every earlier MOM entry became a point with its text, person, photo, visit date and number, serial number, due date, state, closing note and author. A second run creates nothing. The earlier screens are switched off only after the owner compares three projects and signs off.</span></div>`)}
   ${card('People to match','<span class="mu f12">from the sheet Revert fills in</span>',`<div class="kv"><div><span>People named in earlier entries</span><b>40</b></div><div><span>Matched to an agency and trade</span><b class="c-ok">31</b></div><div><span>Kept as vendors, listed for review</span><b class="c-wait">9</b></div><div><span>Duplicate spellings merged through the sheet</span><b>4</b></div></div>`)}`}
 if(t==='log')b=card('Messages','<span class="mu f12">every send is logged</span>',`<div class="tw"><table class="tb"><thead><tr><th>When</th><th>To</th><th>Event</th><th>Message</th><th>State</th></tr></thead><tbody>${DB.wa.map(m=>`<tr><td class="mono">${m.on===0?'today':fd(m.on)} ${m.at}</td><td><b>${esc(m.name)}</b><div class="t2 mono">${esc(m.ph)}</div></td><td class="mono">${m.ev}</td><td class="gu">${esc(m.text)}${m.doc?`<div class="t2">${ic('file')}${esc(m.doc.label)}</div>`:''}</td><td>${m.held?pill('held','wait'):pill('sent','ok')}</td></tr>`).join('')}</tbody></table></div>`);
 return dhead('Setup','Master lists and rules. They are data, so they improve with every project.','')+tabsH(Object.assign({},dev,{stab:t}),'stab',own?[['settings','Settings'],['trades','Trades'],['rooms','Room types'],['presets','Site presets'],['sets','Drawing sets'],['agencies','Agencies'],['staff','Staff'],['tpl','Templates'],['log','Messages'],['etl','Earlier MOM']]:cm?[['sets','Drawing sets'],['agencies','Agencies']]:[['agencies','Agencies']])+`<div class="stack">${b}</div>`}

/* ---- apps.js ---- */
/* The phone apps: staff (every desk function), agency (gu / hi / en), client (two blocks only), and what arrives on WhatsApp. */
function flashHTML(dev){const f=dev.flash;if(!f)return '';
 if(f.i==='stamp')return `<div class="flash" aria-hidden="true"><div class="stampfx">${esc(f.t)}<small>${fd(0)} · ${NOW}</small></div></div>`;
 return `<div class="flash" aria-hidden="true"><div class="okfx"><i>${ic(f.i||'check')}</i><b>${esc(f.t)}</b></div></div>`}
/* splash: construction lines cross the sheet, the mark is drawn line by line then filled in gold, a tick ruler loads, the app opens through an iris.
   'quick' is the short one shown when the app comes back to where it was closed. */
const splashInner=q=>`${skyline()}<div class="sp-in"><div class="sp-mark"><i class="ax h"></i><i class="ax v"></i><b class="gb g1">A</b><b class="gb g2">1</b><div class="sp-logo">${LOGOD}</div></div><i class="sp-dim"></i><p class="sp-tag">Architecture · Interior · Green Building</p><div class="sp-load"><span class="tkb">${Array.from({length:22},(x,i)=>`<i style="--i:${i}"></i>`).join('')}</span><small>${q?'Picking up where you left off':'Opening your sites'}</small></div></div>`;
const splashHTML=dev=>{const q=dev.splash==='quick';return dev.splash?`<div class="splash ${q?'quick':''}" aria-hidden="true">${splashInner(q)}</div>`:''};
/* a sheet comes in once: redrawn while it is open (a letter typed in its search box, a choice tapped, new data arriving) it stays still */
function sheetHTML(dev){const s=dev.sheet;if(!s||!SHEETS[s.k]){dev._sk='';return flashHTML(dev)}const o=SHEETS[s.k](dev,s),sk=s.k+'|'+(s.id==null?'':s.id)+'|'+(s.key||'')+'|'+(s.pid||''),still=dev._sk===sk;dev._sk=sk;
 return `<div class="ovl ${still?'still':''}" data-a="close"><div class="dlg ${o.wide?'wide':''}" role="dialog" aria-label="${esc(o.title)}"><header class="sh-h"><div><h3>${esc(o.title)}</h3>${o.sub?`<p>${esc(o.sub)}</p>`:''}</div><button type="button" class="xb" data-a="close" aria-label="Close">${ic('x')}</button></header><div class="sh-b" data-sc="sheet_${s.k}">${o.body}</div>${o.foot?`<footer class="sh-f">${o.foot}</footer>`:''}</div></div>${flashHTML(dev)}`}
const pushHTML=dev=>dev.push?`<div class="pushb" aria-live="polite"><i>${LOGO}</i><div><b>${esc(dev.push.t)}<small>now</small></b><span class="gu">${esc(dev.push.x)}</span></div></div>`:'';
function phone(dev,o){const fresh=dev._k!==o.key,n=dev.stack?dev.stack.length:1,dir=!fresh?'':n>(dev._n||1)?' push':n<(dev._n||1)?' pop':'';dev._k=o.key;dev._n=n;
 return `<div class="phone ${o.cls||''}"><div class="pscr scr${o.nav?' hasnav':''}${dev.splash?(dev.splash==='quick'?' sp spq':' sp'):''}"><div class="psb"><b>10:42</b>${o.url?`<span class="purl">${ic('lock')}${esc(o.url)}</span>`:'<i class="island"></i>'}<span class="psi">${UI.offline&&dev.id==='staff'?ic('off'):'<i class="sig"></i>'}<i class="bat"></i></span></div>
 ${o.bar||''}<div class="pbody ${o.bodyCls||''}${fresh?' enter'+dir:''}" data-sc="b_${o.key}">${o.body}</div>${o.nav||''}${pushHTML(dev)}${sheetHTML(dev)}${splashHTML(dev)}</div></div>`}
const abar=(title,sub,o)=>{o=o||{};return `<header class="pab ${o.cls||''}">${o.back?`<button type="button" class="ib" data-a="back" aria-label="Back">${ic('back')}</button>`:''}${o.left||''}<div class="m">${sub&&o.subFirst?`<p>${sub}</p>`:''}<h1 class="${o.serif?'serif':''}">${title}</h1>${sub&&!o.subFirst?`<p>${sub}</p>`:''}</div>${o.right||''}</header>`};
function bnav(dev,items,fab){const cur=dev.stack[0].s,b=n=>`<button type="button" data-a="nav" data-v="${n[0]}" ${cur===n[0]?'aria-current="page"':''}>${ic(n[2])}${n[3]?`<b>${n[3]}</b>`:''}<span>${esc(n[1])}</span></button>`,h=Math.ceil(items.length/2);
 return `<nav class="pnav">${fab?items.slice(0,h).map(b).join('')+`<button type="button" class="fab" data-a="quick" aria-label="Quick actions">${ic('plus')}</button>`+items.slice(h).map(b).join(''):items.map(b).join('')}</nav>`}
const top=dev=>dev.stack[dev.stack.length-1]||{s:''};
const demoUsers=()=>DB.staff.filter(u=>['s1','s3','s4','s5'].includes(u.id)).map(u=>`<button type="button" class="chip" data-a="asuser" data-v="${u.id}" aria-pressed="${UI.user===u.id}">${esc(u.n)} · ${roleLabel(u)}</button>`).join('');
/* the street: every site as a small elevation, inked as far as its work is done */
const authHero=tag=>`<div class="ink ahero"><div class="alogo">${LOGO}</div>${tag?'<p class="atag">Architecture · Interior · Green Building</p>':''}${skyline()}</div>`;
function street(list,share,sub,act){return `<div class="street">${list.map(p=>{const s=p.onb?STATUS[picture(p).status]:null;return `<button type="button" class="bld" data-a="${act||'proj'}" data-v="${act?'site|':''}${p.id}">${elev(p.kind,share(p))}<b>${s?`<i class="sdot ${s[1]}"></i>`:''}${esc(p.name.split(' ')[0])}</b><small>${sub(p)}</small></button>`}).join('')}</div>`}
const workShare=p=>{const n=p.lines.length;return !p.onb?null:n?p.lines.filter(l=>l.st==='done').length/n:0};

/* ---------- staff app ---------- */
function staffHTML(dev){const u=me();
 if(!dev.signed)return phone(dev,{key:'si',cls:'p-auth',body:`<div class="auth">${authHero(1)}<h2 class="serif">Welcome back</h2>${fld('Login',`<input class="inp" id="st_login" value="${u.login}" readonly>`)}${fld('Password',`<input class="inp" id="st_pw" type="password" value="••••••••" readonly>`)}${Bt('Sign in','signin',null,'gold lg blk')}<div class="lbl mt ac">Demo · sign in as</div><div class="chips cen">${demoUsers()}</div><p class="mu f12 ac">Staff use their office login. The app covers every function of the desk.</p></div>`});
 const t=top(dev),c=deskCounts(),nq=openQs(),nav=bnav(dev,[['today','Today','home',c.today],['projects','Projects','folder'],['drawings','Drawings','dwg',nq||''],['mom','MOM','mom']],true);
 let bar='',body='',key=t.s+(t.id||''),hideNav=false,bodyCls='';
 if(t.s==='today'){const it=todayFor(u),first=it[0],ps=myProjects();
  bar=abar(`Hello, ${esc(u.n)}`,fdw(0)+' · '+roleLabel(u),{cls:'hh',subFirst:1,serif:1,left:`<button type="button" class="avb" data-a="go" data-v="more" aria-label="Profile and more">${av(u.n,'lg')}</button>`,right:`<button type="button" class="ib qib" data-a="go" data-v="questions" aria-label="Questions${nq?': '+nq+' to answer':''}">${ic('chat')}${nq?`<b class="nb">${nq}</b>`:''}</button><button type="button" class="ib" data-a="notes" aria-label="Notifications">${ic('bell')}${newNotes()?'<i class="ndot"></i>':''}</button>`});
  body=`<section class="ink hero"><div class="tbr"><span>Today</span><span>${plural(ps.length,'site')}</span></div><div class="hnum"><b data-cu="${it.length}">${it.length}</b><span>${it.length===1?'thing':'things'} to do<br>right now</span>${first?`<button type="button" class="btn brz" data-a="startq">${ic('play')}<span>Start</span></button>`:''}</div>
    ${first?`<p class="hnext"><span class="lbl">First</span>${esc(first.text)} · ${esc(first.p.name)}</p>`:'<p class="hnext">All clear. Nothing waits for you.</p>'}${street(ps,workShare,p=>p.onb?DB.points.filter(x=>x.pid===p.id&&x.st==='open').length+' open':'configure')}</section>
   ${actBlock(dev,4)}<div class="sech"><h3>To do</h3>${weekChip(u)}</div>${todoList(dev,it)}`}
 if(t.s==='acts'){bar=abar('Action required',plural((DB.acts||[]).filter(x=>actMine(x)&&!x.done).length,'open card'),{back:1,serif:1,right:Bt('New','actnew','','sm gold','plus')});body=actBlock(dev,0,true)}
 if(t.s==='projects'){const done=dev.pfilt==='done',ps=done?doneProjects():myProjects();bar=abar('Projects',plural(ps.length,'site')+(done?' · completed':''),{serif:1,right:Bt('New','onb','','sm gold','plus')});
  body=`<div class="chips pfilt"><button type="button" class="chip" data-a="ui" data-v="pfilt=" aria-pressed="${!done}">Active · ${myProjects().length}</button><button type="button" class="chip" data-a="ui" data-v="pfilt=done" aria-pressed="${done}">${ic('check')}Completed · ${doneProjects().length}</button></div><div class="stack">${ps.map(p=>siteCard(p,null,'wide')).join('')||empty(done?'No completed site yet.':'No project is visible to you yet.','folder')}</div>`}
 if(t.s==='project'){const p=pOf(t.id);dev.pid=p.id;hideNav=true;
  const tabs=p.onb?[['picture','Picture'],['work','Work'],['drawings','Drawings'],['mom','MOM'],['client','Client'],['bills','Bills'],['tasks','Earlier']]:[['mom','MOM'],['tasks','Earlier tasks']];if(!tabs.some(x=>x[0]===(dev.ptab||'picture')))dev.ptab=tabs[0][0];key+=dev.ptab;
  bar=abar(esc(p.name),esc(p.label)+' · '+esc(p.area),{back:1,serif:1,right:(p.done?'':`<button type="button" class="ib" data-a="sitedone" data-v="${p.id}" aria-label="Mark site completed">${ic('check')}</button>`)+`<button type="button" class="ib" data-a="onb" data-v="${p.id}" aria-label="Project configuration">${ic('setup')}</button>`})+tabsH(dev,'ptab',tabs);
  body=(p.done?`<div class="note ok">${ic('check')}<span><b>Site completed${p.doneOn!=null?' · '+fd(p.doneOn):''}.</b> It is off the lists.</span>${Bt('Open again','siteopen',p.id,'sm','refresh')}</div>`:'')+(!p.onb?`<div class="note gold">${ic('layers')}<span><b>Runs the earlier way.</b> Tap the settings icon to configure rooms, trades and drawings beside what is there.</span></div>`:'')+projTab(p,dev)}
 if(t.s==='dwg'){const d=dOf(t.id);hideNav=true;bar=abar(sheetNo(d),esc(pOf(d.pid).name),{back:1});body=dwgDetail(d,dev)}
 if(t.s==='drawings'){const ps=myProjects().map(p=>p.id),all=DB.drawings.filter(d=>ps.includes(d.pid)),G={draw:all.filter(d=>d.st==='to_draw'||d.st==='in_progress'),awaiting:all.filter(d=>d.st==='awaiting'),release:all.filter(d=>d.st==='approved'),released:all.filter(d=>d.st==='released'),unopened:all.filter(d=>d.st==='released'&&cur(d).rc.some(r=>r.opened==null)),q:all.filter(d=>d.q.some(q=>!q.ans))};
  /* questions waiting for an answer come first, and the screen opens on them */
  const k=dev.dtab&&G[dev.dtab]&&(dev.dtab!=='q'||G.q.length)?dev.dtab:(G.q.length?'q':can('approve')&&G.awaiting.length?'awaiting':'draw');dev.dtab=k;key+=k;
  bar=abar('Drawings',nq?plural(nq,'question')+' waiting for an answer':'released only through the system',{serif:1})+tabsH(dev,'dtab',[...(G.q.length?[['q','Questions',nq]]:[]),['draw','To draw',G.draw.length],['awaiting','To approve',G.awaiting.length],['release','To release',G.release.length],['released','Released',G.released.length],['unopened','Not opened',G.unopened.length]]);
  body=`<div class="card flush"><div class="rows">${G[k].slice().sort((a,b)=>a.due-b.due).map(d=>dwgRow(d,dev,true)).join('')||empty('Nothing in this list.')}</div></div>`}
 if(t.s==='mom'){const ps=myProjects(),ids=ps.map(p=>p.id),open=DB.points.filter(x=>ids.includes(x.pid)&&x.st==='open'),ov=DB.visits.filter(v=>ids.includes(v.pid)&&v.st==='open');
  bar=abar('Site visits','write a point, send it before you leave the room',{serif:1});
  body=`<section class="ink"><div class="tbr"><span>Start a MOM</span><span>pick the site</span></div>${street(ps,workShare,p=>'visit '+(ov.find(v=>v.pid===p.id)||{no:p.visitNo+1}).no,null).replace(/data-a="proj"/g,'data-a="startmom"')}</section>
   <div class="kpis">${kpi('Open',open.length)}${kpi('Past date',open.filter(x=>x.due<0).length,'c-bad')}${kpi('To check',open.filter(x=>x.rev==='check').length,'c-gold')}</div>
   ${visitsCard(dev,0)}
   ${card('Open points','',`<div class="rows">${open.sort((a,b)=>a.due-b.due).map(x=>ptRow(x,dev,{proj:1})).join('')||empty('No open point.')}</div>`)}`}
 if(t.s==='visit'){const v=visOf(t.id);hideNav=true;bodyCls='momb';bar=abar('Visit '+v.no,esc(pOf(v.pid).name),{back:1,right:`<button type="button" class="ib ${UI.offline?'on':''}" data-a="offline" aria-label="Flight mode" aria-pressed="${UI.offline}">${ic('off')}</button>`});body=momCapture(v,dev)}
 if(t.s==='questions'){hideNav=true;const all=qThreads(myPids()),f=dev.qf==='all'?'all':'open',list=all.filter(x=>f==='all'||x.open);key+=f;
  bar=abar('Questions',nq?plural(nq,'question')+' waiting for an answer':'asked on drawings, by agencies and clients',{back:1,serif:1})+tabsH(Object.assign({},dev,{qf:f}),'qf',[['open','To answer',all.filter(x=>x.open).length],['all','All',all.length]]);
  body=`<div class="card flush"><div class="rows">${list.map(x=>qRow(x,dev)).join('')||empty(f==='all'?'No question has been asked yet.':'No question waits for an answer.','chat')}</div></div>`}
 if(t.s==='qchat'){const th=thOf(t.id);hideNav=true;if(!th){bar=abar('Questions','',{back:1});body=`<div class="card">${empty('This conversation is not there any more.','chat')}</div>`}
  else{bodyCls='momb';bar=abar(esc(thName(th)),sheetNo(th.d)+' · '+esc(pOf(th.d.pid).name),{back:1});body=thView(th,dev)}}
 if(t.s==='more'){hideNav=true;bar=abar(esc(u.full),roleLabel(u),{back:1,serif:1});const it=[['bills','Bills','bill','Ask, review, record payments'],['review','Review','review','The weekly board, one row per project'],['setup','Setup','setup','Rules, day limits, WhatsApp']].filter(x=>canSec(x[0]));
  body=`<div class="card flush"><div class="rows">${it.map(x=>`<button type="button" class="rw lk" data-a="go" data-v="${x[0]}"><i class="mi">${ic(x[2])}</i><div class="m"><div class="t1">${x[1]}</div><div class="t2">${x[3]}</div></div><div class="r">${ic('chev','mu')}</div></button>`).join('')}
   <button type="button" class="rw lk" data-a="onb" data-v=""><i class="mi">${ic('plus')}</i><div class="m"><div class="t1">New project</div><div class="t2">Onboard in six steps, from the phone</div></div><div class="r">${ic('chev','mu')}</div></button>
   <button type="button" class="rw lk" data-a="offline"><i class="mi">${ic('off')}</i><div class="m"><div class="t1">Flight mode (preview)</div><div class="t2">${UI.offline?'Offline: points are saved on the phone':'Online. Switch off the network to try the outbox'}</div></div><div class="r"><i class="switch ${UI.offline?'on':''}"></i></div></button>
   <button type="button" class="rw lk" data-a="signout"><i class="mi">${ic('out')}</i><div class="m"><div class="t1">Sign out</div></div></button></div></div>`}
 if(t.s==='bills'){hideNav=true;const ids=myProjects().map(p=>p.id),all=DB.bills.filter(b=>ids.includes(b.pid)),G={review:all.filter(b=>b.st==='submitted'),asked:all.filter(b=>b.st==='asked'||b.st==='returned'),unpaid:all.filter(b=>b.st==='accepted'||b.st==='part_paid'),paid:all.filter(b=>b.st==='paid')},k=dev.btab&&G[dev.btab]?dev.btab:'review';key+=k;
  bar=abar('Bills','ask · review · record',{back:1,serif:1,right:Bt('Ask','askbill','','sm gold','plus')})+tabsH(dev,'btab',[['review','To review',G.review.length],['asked','Asked',G.asked.length],['unpaid','Unpaid',G.unpaid.length],['paid','Paid',G.paid.length]]);
  body=`<div class="card flush"><div class="rows">${G[k].map(b=>billRow(b,dev,true)).join('')||empty('Nothing in this list.')}</div></div>${can('money')?card('Money, all projects',pill('amounts','gold','lock'),moneyView(all)):`<div class="note">${ic('lock')}Amounts and totals are shown to the people given access to them.</div>`}`}
 if(t.s==='review'){hideNav=true;bar=abar('Review','the weekly board',{back:1,serif:1});body=`<div class="stack">${myProjects().map(p=>siteCard(p,null,'wide')).join('')}</div>`}
 if(t.s==='setup'){hideNav=true;const s=DB.set,sw=(k,on,l,h)=>`<button type="button" class="sw-row" data-a="setting" data-v="${k}" aria-pressed="${on}"><i class="switch"></i><div><b>${l}</b><small>${h}</small></div></button>`;
  bar=abar('Setup','rules and messages',{back:1,serif:1});body=card('Rules','',sw('approval',s.approval,'Release needs the principal’s approval','Off: the designer releases directly.')+sw('clientConfirm',s.clientConfirm,'Client points need the office to confirm','Off: the client sees a point at once.')+sw('sending',s.sending,'WhatsApp sending is on','Off: messages are logged as “held”.'))+`<div class="note">${ic('info')}Master lists (trades, room types, drawing sets, agencies, staff) are edited on the desk.</div>`}
 if(t.s==='onboard'){hideNav=true;body=obWizard(dev);bodyCls='obp';key+=dev.ob?dev.ob.step:''}
 return phone(dev,{key,bar,body,bodyCls,nav:hideNav?'':nav})}
function weekChip(u){const mine=DB.drawings.filter(d=>d.st==='released'&&cur(d).relOn>-7&&(has(u,'designer')?d.ds===u.id:canSee(u,pOf(d.pid)))),rc=mine.flatMap(d=>cur(d).rc),un=rc.filter(x=>x.opened==null).length;
 return `<span class="wk">${ic('refresh')}this week <b>${mine.length}</b> released · <b class="${un?'c-bad':'c-ok'}">${un}</b> not opened</span>`}

/* ---------- agency app: big type, solid cards, no blur (cheap phones, sunlight) ---------- */
function signinFlow(dev,L,who,name){const si=dev.si||(dev.si={step:'lang'});
 if(si.step==='lang')return `<div class="auth">${authHero(1)}<h2 class="serif">ભાષા · भाषा · Language</h2><div class="langs">${[['gu','ગુજરાતી'],['hi','हिंदी'],['en','English']].filter(x=>who==='agency'||x[0]!=='hi').map(x=>`<button type="button" class="btn lg blk ${L===x[0]?'gold':''}" data-a="silang" data-v="${x[0]}"><span>${x[1]}</span></button>`).join('')}</div></div>`;
 if(si.step==='phone')return `<div class="auth">${authHero()}<h2 class="serif">${tr('signin',L)}</h2>${fld(tr('mobile',L),`<div class="phin"><span>+91</span>${fin(dev,'si_ph','98xxx xxxxx',1)}</div>`)}${Bt(tr('getcode',L),'sicode',null,'wa lg blk','wa')}<p class="mu f12 ac">${esc(name)}</p></div>`;
 return `<div class="auth">${authHero()}<h2 class="serif">${tr('code',L)}</h2><div class="otp">${fin(dev,'si_otp','• • • •',1)}</div>${Bt(tr('signin',L),'siverify',null,'gold lg blk','check')}<div class="note ok">${ic('wa')}<span>The code arrived on WhatsApp just now. See the WhatsApp phone beside this one, or ${Bt('fill it in','sifill',null,'sm ghost')}</span></div></div>`}
const calTile=(o,L)=>`<span class="cal ${o<0?'bad':o<=1?'soon':''}"><i>${MON[dt(o).getUTCMonth()]}</i><b>${dt(o).getUTCDate()}</b></span>`;
function agencyHTML(dev){const a=agOf(UI.agency),L=UI.lang.agency,T=k=>tr(k,L),gu=L!=='en'?'gu':'';
 if(!dev.signed)return phone(dev,{key:'si',cls:'p-auth '+gu,body:signinFlow(dev,L,'agency',a.people[0].n+' · '+a.n)});
 const ps=agProjects(a.id),mine=DB.points.filter(x=>x.kind==='agency'&&x.party===a.id&&x.st==='open'&&!x.pending),pts=mine.filter(x=>x.rev!=='check').sort((x,y)=>(y.rev==='change')-(x.rev==='change')||x.due-y.due),sentPts=mine.filter(x=>x.rev==='check').sort((x,y)=>(y.doneOn||0)-(x.doneOn||0));
 const dws=DB.drawings.filter(d=>d.st==='released'&&cur(d).rc.some(r=>r.to===a.id)),nw=dws.filter(d=>cur(d).rc.find(r=>r.to===a.id).opened==null),bills=DB.bills.filter(b=>b.ag===a.id),asks=bills.filter(b=>b.st==='asked'||b.st==='returned');
 const t=top(dev),nav=bnav(dev,[['home',T('home'),'home',pts.length+nw.length+asks.length||''],['sites',T('sites'),'folder'],['drawings',T('drawings'),'dwg',nw.length||''],['bills',T('bills'),'bill',asks.length||'']]);
 const myShare=p=>{const ls=p.lines.filter(l=>lineAg(p,l)===a.id);return ls.length?ls.filter(l=>l.st==='done').length/ls.length:0};
 const prow=x=>`<button type="button" class="rw lk" data-a="go" data-v="point|${x.id}">${x.st==='closed'?`<span class="mi ok">${ic('check')}</span>`:x.rev==='check'?`<span class="mi brz">${ic('clock')}</span>`:calTile(x.due,L)}<div class="m"><div class="t1"><span class="tx">${esc(x.text)}</span></div><div class="t2">${esc(pOf(x.pid).name)}${x.e?' · '+esc(entN(pOf(x.pid),x.e)):''}${x.st==='closed'&&x.closedOn!=null?' · '+fd(x.closedOn):''}</div>${x.st==='open'&&x.rev==='change'?`<div class="t2 c-bad">${ic('refresh')}${T('pt_chg')}: ${esc(x.chg)}</div>`:x.st==='open'&&x.rev==='check'?`<div class="t2 c-gold">${T('pt_wait')}</div>`:''}</div><div class="r">${x.photo?phOf('point',x):''}${ic('chev','mu')}</div></button>`;
 const donePts=DB.points.filter(x=>x.kind==='agency'&&x.party===a.id&&x.st==='closed').sort((x,y)=>(y.closedOn||0)-(x.closedOn||0));
 const dcard=d=>{const r=cur(d),un=r.rc.find(x=>x.to===a.id).opened==null;return `<button type="button" class="dcard" data-a="adwg" data-v="${d.id}">${sht(d,'lg')}<div class="t1"><span class="tx">${esc(d.title)}</span>${un?pill(T('new'),'gold'):''}</div><div class="t2">${T('rev')} ${r.n} · ${esc(pOf(d.pid).name)}</div></button>`};
 const brow=b=>`<button type="button" class="rw lk" data-a="go" data-v="bill|${b.id}"><span class="mi">${ic('bill')}</span><div class="m"><div class="t1">${esc(b.what)}</div><div class="t2">${esc(pOf(b.pid).name)}${b.amount!=null?' · <b class="num">'+inr(b.amount)+'</b>':''}</div>${b.st==='returned'?`<div class="t2 c-bad">${T('reason')}: ${esc(b.reason)}</div>`:''}</div><div class="r">${pill(T(b.st),BS[b.st][1])}</div></button>`;
 let bar='',body='',key=t.s+(t.id||''),hide=false,bodyCls='';
 if(t.s==='home'){bar=abar(`${T('hello')}, ${esc(a.people[0].n.split(' ')[0])}`,esc(a.n),{cls:'hh',subFirst:1,serif:1,left:av(a.n,'lg'),right:`<button type="button" class="ib" data-a="go" data-v="profile" aria-label="${T('lang')}">${ic('globe')}</button>`});
  body=`<section class="ink hero"><div class="tbr"><span>${fdw(0)}</span><span>${plural(ps.length,'site')}</span></div><div class="h3n"><button type="button" data-a="nav" data-v="home"><b data-cu="${pts.length}">${pts.length}</b><span>${T('points')}</span></button><button type="button" data-a="nav" data-v="drawings"><b data-cu="${nw.length}">${nw.length}</b><span>${T('newdw')}</span></button><button type="button" data-a="nav" data-v="bills"><b data-cu="${asks.length}">${asks.length}</b><span>${T('asks')}</span></button></div>
    ${street(ps,myShare,p=>{const ls=p.lines.filter(l=>lineAg(p,l)===a.id);return ls.filter(l=>l.st==='done').length+'/'+ls.length},'go')}</section>
   ${asks.map(b=>`<button type="button" class="askc" data-a="go" data-v="bill|${b.id}"><span class="mi">${ic('bill')}</span><div><h3>${b.st==='returned'?T('again'):T('upload')}</h3><p>${esc(pOf(b.pid).name)} · ${esc(b.what)}</p></div>${ic('chev')}</button>`).join('')}
   <div class="sech"><h3>${T('points')}</h3><span class="cnt">${pts.length}</span></div><div class="card flush solid"><div class="rows">${pts.map(prow).join('')||empty(T('allclear'))}</div></div>
   ${sentPts.length?`<div class="sech"><h3>${T('pt_waitl')}</h3><span class="cnt">${sentPts.length}</span></div><div class="card flush solid"><div class="rows">${sentPts.map(prow).join('')}</div></div>`:''}
   <div class="sech"><h3>${T('newdw')}</h3><span class="cnt">${nw.length}</span></div>${nw.length?`<div class="hscroll">${nw.map(dcard).join('')}</div>`:`<div class="card solid">${empty(T('allclear'))}</div>`}`}
 if(t.s==='sites'){bar=abar(T('sites'),plural(ps.length,'site'),{serif:1});body=`<div class="stack">${ps.map(p=>{const ls=p.lines.filter(l=>lineAg(p,l)===a.id),c=s=>ls.filter(l=>l.st===s).length;return `<button type="button" class="site wide solid" data-a="go" data-v="site|${p.id}"><div class="site-art">${elev(p.kind,myShare(p))}</div><div class="m"><h3>${esc(p.name)}</h3><p class="t2">${ic('pin')}${esc(p.area)} · ${esc(p.plan.filter(x=>x.ag===a.id).map(x=>TX[x.t][L]||TX[x.t].n).join(', '))}</p>${ticks(c('done'),ls.length,'ok',c('work'))}
   <div class="site-m"><span class="c-ok"><b>${c('done')}</b> ${T('done')}</span><span class="c-work"><b>${c('work')}</b> ${T('work')}</span><span class="c-wait"><b>${c('wait')}</b> ${T('wait')}</span><span><b>${c('ns')}</b> ${T('ns')}</span></div></div></button>`}).join('')}</div>`}
 if(t.s==='site'){const p=pOf(t.id),ls=p.lines.filter(l=>lineAg(p,l)===a.id);hide=true;bar=abar(esc(p.name),esc(p.address),{back:1,serif:1});
  body=`<div class="card solid"><header class="hd"><h3>${T('rooms')}</h3></header>${planView(p,dev,{ro:1,ag:a.id})}<div class="rows">${ls.map(l=>`<div class="rw"><div class="m"><div class="t1">${esc(entN(p,l.e))}</div><div class="t2">${esc(TX[l.t][L]||TX[l.t].n)}${l.st==='wait'&&l.cause==='drawing'&&dOf(l.ref)?' · '+T('waiting4')+': '+esc(dOf(l.ref).title):''}</div></div><div class="r">${pill(T(l.st),LS[l.st][1])}</div></div>`).join('')}</div></div>
   <div class="sech"><h3>${T('points')}</h3></div><div class="card flush solid"><div class="rows">${pts.filter(x=>x.pid===p.id).map(prow).join('')||empty(T('allclear'))}</div></div>
   ${sentPts.some(x=>x.pid===p.id)?`<div class="sech"><h3>${T('pt_waitl')}</h3></div><div class="card flush solid"><div class="rows">${sentPts.filter(x=>x.pid===p.id).map(prow).join('')}</div></div>`:''}
   ${donePts.some(x=>x.pid===p.id)?`<div class="sech"><h3>${T('pt_closed')}</h3></div><div class="card flush solid"><div class="rows">${donePts.filter(x=>x.pid===p.id).slice(0,12).map(prow).join('')}</div></div>`:''}
   <div class="sech"><h3>${T('drawings')}</h3></div>${dws.some(d=>d.pid===p.id)?`<div class="dgal">${dws.filter(d=>d.pid===p.id).map(dcard).join('')}</div>`:`<div class="card solid">${empty(T('allclear'),'dwg')}</div>`}`}
 if(t.s==='point'){const x=ptOf(t.id),p=x&&pOf(x.pid);hide=true;
  if(!x||!p){bar=abar(T('points'),'',{back:1});body=`<div class="card solid">${empty(T('allclear'))}</div>`}
  else{const open=x.st==='open',f=dev.f,chk=open&&x.rev==='check',chg=open&&x.rev==='change';bar=abar(T('pt_no')+' '+x.n,esc(p.name)+' · '+esc(x.e?entN(p,x.e):T('pt_site')),{back:1,right:chk?pill(T('pt_sentp'),'gold','clock'):open?'':pill(T('done'),'ok','check')});
   body=`<div class="card solid"><div class="rw">${open?calTile(x.due,L):`<span class="mi ok">${ic('check')}</span>`}<div class="m"><div class="t1"><span class="tx ptx">${esc(x.text)}</span></div><div class="t2">${T('pt_from')}${x.on!=null?' · '+fd(x.on):''}${open&&x.due!=null?' · '+T('by')+' '+fd(x.due):''}</div></div></div>${chg?`<div class="note bad chgn">${ic('refresh')}<span><b>${T('pt_chg')}</b>${x.chgOn!=null?' · '+fd(x.chgOn):''}<br>${esc(x.chg)}</span></div>`:''}${ptBA(x,L)}</div>
    ${chk?`<div class="note gold">${ic('clock')}<span>${T('pt_wait')}${x.doneOn!=null?' · '+fd(x.doneOn):''}${x.note?' · '+esc(x.note):''}</span></div>`:open?`<div class="card solid"><header class="hd"><h3>${chg?T('pt_again'):T('pt_done')}</h3></header><button type="button" class="drop pht ${f.ad_photo?'on':''}" data-a="tog" data-v="ad_photo" aria-pressed="${!!f.ad_photo}">${f.ad_photo&&pickedImg('ad_photo')?pickedTag('ad_photo'):ic(f.ad_photo?'check':'cam')}<span>${T('pt_proof')}${f.ad_photo?' ✓':''}</span></button>${fld(T('pt_note'),fin(dev,'ad_note',''))}${Bt(T('pt_done'),'agdone',x.id,'gold lg blk','check')}</div>`
     :`<div class="note ok">${ic('check')}<span>${T('done')}${x.closedOn!=null?' · '+fd(x.closedOn):''}${x.doneBy?' · '+esc(x.doneBy):''}${x.note?' · '+esc(x.note):''}</span></div>`}<div class="card solid">${ptChat(x,dev,L)}</div>`}}
 if(t.s==='drawings'){bar=abar(T('drawings'),T('current'),{serif:1});body=dws.length?`<div class="dgal">${dws.map(dcard).join('')}</div>`:`<div class="card solid">${empty(T('allclear'),'dwg')}</div>`}
 if(t.s==='dwg'){const d=dOf(t.id),r=cur(d),qs=d.q.filter(q=>q.by===a.id);hide=true;bodyCls='momb';bar=abar(esc(d.title),sheetNo(d)+' · '+T('rev')+' '+r.n+' · '+esc(pOf(d.pid).name),{back:1});
  body=`<div class="momc chat"><div class="viewer">${dwgPaper(d)}</div><div class="note ok">${ic('check')}${T('current')} · ${fd(r.relOn)}</div>${qs.length?`<div class="q">${thMsgs({d,by:a.id,qs}).map(m=>m.k==='in'?`<div class="qb out"><div class="lbl">${T('yourq')} · ${fd(m.on)}</div>${esc(m.text)}${m.q.photo?phOf('question',m.q):''}</div>`:`<div class="qb in"><div class="lbl">Revert · ${esc(stf(m.q.ansBy).n)}</div>${esc(m.text)}</div>`).join('')}</div>`:''}
   <div class="dock"><div class="composer"><div class="lbl">${T('ask')}</div>${dev.f.aq_photo?`<button type="button" class="qph" data-a="tog" data-v="aq_photo">${ic('cam')}<span>${T('q_photo')}</span>${ic('x')}</button>`:''}
    <div class="ctext">${fin(dev,'aq',T('q_hint'))}<button type="button" class="ib ${dev.f.aq_photo?'on':''}" data-a="tog" data-v="aq_photo" aria-label="${T('pt_photo')}">${ic('cam')}</button><button type="button" class="ib snd" data-a="aask" data-v="${d.id}" aria-label="${T('send')}">${ic('send')}</button></div></div></div></div>`}
 if(t.s==='bills'){bar=abar(T('bills'),'',{serif:1});body=`<div class="card flush solid"><div class="rows">${bills.map(brow).join('')||empty(T('nobills'),'bill')}</div></div>`}
 if(t.s==='bill'){const b=billOf(t.id),up=b.st==='asked'||b.st==='returned';hide=true;bar=abar(esc(b.what),esc(pOf(b.pid).name),{back:1,right:pill(T(b.st),BS[b.st][1])});
  body=up?(b.st==='returned'?`<div class="note bad">${ic('alert')}${T('reason')}: ${esc(b.reason)}</div>`:'')+`<div class="card solid">${fld(T('billno'),fin(dev,'ab_no','—'))}${fld(T('amount'),fin(dev,'ab_amt','₹',1))}<button type="button" class="drop ${dev.f.ab_doc?'on':''}" data-a="tog" data-v="ab_doc">${ic(dev.f.ab_doc?'file':'cam')}<span>${T('photo')}${dev.f.ab_doc?' ✓':''}</span></button>${Bt(T('submit'),'asubmit',b.id,'gold lg blk','check')}</div>`
   :`<div class="card solid"><div class="kv"><div><span>${T('billno')}</span><b>${esc(b.no||'—')}</b></div><div><span>${T('amount')}</span><b class="num">${inr(b.amount)}</b></div></div><div class="bsteps">${['submitted','accepted','part_paid','paid'].map(s=>{const order=['submitted','accepted','part_paid','paid'],on=order.indexOf(b.st)>=order.indexOf(s);return `<div class="${on?'on':''}"><i>${on?ic('check'):''}</i><span>${T(s)}</span></div>`}).join('')}</div></div>`}
 if(t.s==='profile'){hide=true;bar=abar(esc(a.n),esc(a.people.map(p=>p.n).join(', ')),{back:1,serif:1});body=card(T('lang'),'',`<div class="langs">${[['gu','ગુજરાતી'],['hi','हिंदी'],['en','English']].map(x=>`<button type="button" class="btn lg blk ${L===x[0]?'gold':''}" data-a="alang" data-v="${x[0]}"><span>${x[1]}</span></button>`).join('')}</div>`,'solid')+Bt(T('signout'),'signout',null,'blk','out')}
 return phone(dev,{key,bar,body,bodyCls,cls:'ag '+gu,nav:hide?'':nav})}

/* ---------- client app: two blocks and nothing else ---------- */
function clientHTML(dev){const p=pOf(UI.clientPid),L=UI.lang.client,T=k=>tr(k,L),c=p.client.contacts[0],gu=L!=='en'?'gu':'',url=UI.linkMode?'revert.co.in/c/'+p.name.toLowerCase().replace(/\W+/g,'-')+'-7f3k':'';
 if(!dev.signed&&!UI.linkMode)return phone(dev,{key:'si',cls:'p-auth '+gu,body:signinFlow(dev,L,'client',c.n)});
 const dws=DB.drawings.filter(d=>d.pid===p.id&&d.st==='released'&&cur(d).rc.some(r=>r.to==='client')),pend=dws.filter(d=>cur(d).client&&cur(d).client.dec==='pending'),pts=DB.points.filter(x=>x.pid===p.id&&x.kind==='client'&&x.st==='open'&&x.confirmed),t=top(dev);
 let bar='',body='',key=t.s+(t.id||'');
 if(t.s==='home'){const n=pend.length+pts.length;
  body=`<section class="ink hero chero"><div class="chl">${LOGO}<button type="button" class="ib oni" data-a="clang" aria-label="${T('lang')}">${ic('globe')}<span>${L==='en'?'ગુ':'EN'}</span></button></div>
    <p class="lbl">${T('c_hi')}, ${esc(c.n.split(' ')[0])}</p><h1 class="serif">${esc(p.name)}</h1><p class="hnext">${T('c_sub')}</p>${elev(p.kind,1,{cls:'cart'})}</section>
   <div class="sech"><h3>${T('c_wait')}</h3><span class="cnt ${n?'gold':''}">${n}</span></div>
   ${pend.map(d=>`<button type="button" class="card cta" data-a="cdwg" data-v="${d.id}">${sht(d,'lg wide')}<div class="rw"><div class="m"><div class="t1">${T('c_approve')}: ${esc(d.title)}</div><div class="t2">${T('rev')} ${cur(d).n} · ${T('c_look')}</div></div><span class="btn sm gold">${ic('eye')}<span>${T('open')}</span></span></div></button>`).join('')}
   ${pts.length?`<div class="card flush"><div class="rows">${pts.map(x=>`<div class="rw"><span class="mi">${ic('hand')}</span><div class="m"><div class="t1">${esc(x.text)}</div><div class="t2">${T('by')} ${fdw(Math.max(x.due,0))}</div></div><div class="r">${Bt(T('c_done'),'cdone',x.id,'sm')}</div></div>`).join('')}</div></div>`:''}
   ${n?'':`<div class="card"><div class="empty calm">${ic('check')}<span>${T('c_none')}</span></div></div>`}
   <div class="sech"><h3>${T('c_dw')}</h3></div>${dws.length?`<div class="dgal">${dws.map(d=>{const r=cur(d),un=r.rc.find(x=>x.to==='client').opened==null;return `<button type="button" class="dcard" data-a="cdwg" data-v="${d.id}">${sht(d,'lg')}<div class="t1"><span class="tx">${esc(d.title)}</span>${un?pill(T('new'),'gold'):''}</div><div class="t2">${T('rev')} ${r.n} · ${fd(r.relOn)}${r.client&&r.client.dec==='approved'?' · <span class="c-ok">'+T('c_approved')+'</span>':''}</div></button>`}).join('')}</div>`:`<div class="card"><div class="empty calm">${ic('dwg')}<span>—</span></div></div>`}`}
 if(t.s==='dwg'){const d=dOf(t.id),r=cur(d),pd=r.client&&r.client.dec==='pending';bar=abar(esc(d.title),T('rev')+' '+r.n+' · '+fd(r.relOn),{back:1,serif:1});
  body=`<div class="viewer">${dwgPaper(d)}</div>${r.client&&r.client.dec==='approved'?`<div class="note ok">${ic('check')}<span>${T('c_approved')} · ${esc(r.client.by)} · ${fdw(r.client.on)}, ${r.client.at}</span></div>`:''}
   ${pd?`<div class="card">${Bt(T('c_approve'),'capprove',d.id,'gold lg blk','check')}<div class="or">or</div>${fld(T('c_note'),fin(dev,'c_note',''))}${Bt(T('c_change'),'cchange',d.id,'blk','edit')}<p class="mu f12 ac mt">${esc(c.n)} · ${fdw(0)} · your tap is the record, no signature needed.</p></div>`:''}`}
 return phone(dev,{key,bar,body,cls:'cl '+gu,url})}

/* ---------- what arrives on WhatsApp ---------- */
function waHTML(dev){const only=UI.view==='agency'?UI.agency:UI.view==='client'?'client:'+UI.clientPid:null,msgs=DB.wa.filter(m=>!only||m.to===only),tos=[...new Set(DB.wa.map(m=>m.to))];
 const chat=only||dev.chat,list=(chat?msgs.filter(m=>m.to===chat):msgs).slice().reverse(),nm=chat&&(DB.wa.find(m=>m.to===chat)||{}).name;
 return phone(dev,{key:'wa'+(chat||''),cls:'wa',bar:`<header class="pab wah"><i class="waav">${LOGO}</i><div class="m"><h1>Revert Architects</h1><p>${chat&&nm?'to '+esc(nm)+' · ':''}business account · ${DB.set.number}</p></div></header>
  ${only?'':`<div class="wachips"><button type="button" class="chip" data-a="wachat" data-v="" aria-pressed="${!chat}">All</button>${tos.map(k=>`<button type="button" class="chip" data-a="wachat" data-v="${k}" aria-pressed="${chat===k}">${esc(DB.wa.find(m=>m.to===k).name.split(' ')[0])}</button>`).join('')}</div>`}`,
  body:list.length?list.map(m=>{const i=DB.wa.indexOf(m);return `<div class="wam ${m.held?'held':''} ${m.fresh?'fresh':''}">${!chat?`<div class="wato">${esc(m.name)} · ${esc(m.ph)}</div>`:''}<div class="gu">${esc(m.text)}</div>${m.doc?`<button type="button" class="wadoc" data-a="wadoc" data-v="${i}">${ic(m.doc.k==='dwg'?'link':'file')}<span>${esc(m.doc.label)}</span>${ic('chev')}</button>`:''}<div class="wat">${m.on===0?'':fd(m.on)+' · '}${m.at}${m.held?' · held, sending is off':' ✓✓'}</div></div>`}).join(''):empty('No message yet.','wa')})}

/* ---- shell.js ---- */
/* Shell: preview bar, stage, guide, the actions behind every button, rendering. */
const devOf=el=>{const d=el.closest('[data-dev]');return d?UI.devs[d.dataset.dev]:UI.devs.desk};
function toast(t,k){UI.toast={t,k:k||'ok'};clearTimeout(toast.h);toast.h=setTimeout(()=>{UI.toast=null;const el=document.getElementById('toast');if(el)el.innerHTML=''},4200)}
/* the splash plays over the first screen; that screen's own entrance waits for it (--sd in the stylesheet) */
function splash(dev,quick){dev.splash=quick?'quick':true;dev.spT=performance.now();dev._k='';clearTimeout(dev.sh);dev.sh=setTimeout(()=>{dev.splash=false;document.querySelectorAll('.dv-'+dev.id+' .splash').forEach(e=>e.remove())},quick?2900:5300)}
function flash(dev,t,i,party){dev.flash={t,i};if(i==='stamp'||party)dev.party=true;clearTimeout(dev.fh);dev.fh=setTimeout(()=>{dev.flash=null;document.querySelectorAll('.flash').forEach(e=>e.remove())},1600)}
const openSheet=(dev,k,o)=>{dev.sheet=Object.assign({k},o||{})};
const sent=()=>DB.set.sending?'sent on WhatsApp':DB.set.testcopy?(DB.set.testsend?'test copy: only its test numbers get it':'held: this is a test copy'):'held: sending is off in Setup';
function openProj(dev,pid,tab){dev.pid=+pid;if(tab)dev.ptab=tab;dev.vid='';if(dev.phone){if(!(top(dev).s==='project'&&top(dev).id==pid))dev.stack.push({s:'project',id:+pid})}else dev.sec='projects'}
function openDwg(dev,id){const d=dOf(id);if(dev.phone){if(!(top(dev).s==='dwg'&&top(dev).id===id))dev.stack.push({s:'dwg',id})}
 else{dev.sec='drawings';dev.drawer=id;dev.dmine='all';dev.dtab=d.st==='awaiting'?'awaiting':d.st==='approved'?'release':d.st==='released'?'released':'draw'}}
function relPrefill(dev,d){const p=pOf(d.pid),own=d.t&&planOf(p,d.t)&&planOf(p,d.t).ag;Object.keys(dev.f).filter(k=>k.startsWith('rc_')).forEach(k=>delete dev.f[k]);
 if(own)dev.f['rc_'+own]=true;else if(!d.t)p.plan.filter(x=>x.ag&&['carp','civ'].includes(x.t)).forEach(x=>dev.f['rc_'+x.ag]=true);if(d.forClient)dev.f.rc_client=true;openSheet(dev,'release',{id:d.id})}
function setPath(o,path,v){const ks=path.split('.');let x=o;ks.slice(0,-1).forEach(k=>x=x[k]);x[ks[ks.length-1]]=v}
const etName=s=>{s=String(s||'').trim().replace(/\s+/g,' ');return s.charAt(0).toUpperCase()+s.slice(1)};
const guessType=n=>{const s=n.toLowerCase();return /draw|living|hall/.test(s)?'Living room':/master/.test(s)?'Master bedroom':/bed/.test(s)?'Bedroom':/kitchen/.test(s)?'Kitchen':/pu?ja|pooja/.test(s)?'Pooja room':/toilet|bath/.test(s)?'Toilet':/cabin/.test(s)?'Cabin':ETX[n]?n:'Other room'};

const A={
 /* preview bar */
 setview(v){UI.view=v;UI.panel=null;UI.jump=-1},
 theme(){UI.theme=UI.theme==='dark'?'light':'dark';document.documentElement.dataset.rv=UI.theme},pal(v){UI.pal=v;document.documentElement.dataset.pal=v;toast({emerald:'Accent: emerald, from “vert” and Green Building.',indigo:'Accent: indigo, the blue of a blueprint.',plum:'Accent: plum.'}[v])},
 replay(){if(UI.view==='desk')intro();else ['staff','agency','client'].forEach(k=>splash(UI.devs[k]))},motion(){UI.motion=UI.motion==='on'?'':'on';document.documentElement.dataset.motion=UI.motion;if(UI.motion==='on')toast('Animations are on for this preview.')},
 jump(v){UI.jump=+v;RAIL[UI.view][+v][1]()},
 startq(v,el,dev){const it=todayFor(me())[0];if(!it)return;A[it.act[0]](it.act[1],el,dev)},
 quick(v,el,dev){const ps=myProjects();if(!ps.some(p=>String(p.id)===String(dev.f.q_pid)))dev.f.q_pid=String((ps.find(p=>p.onb)||ps[0]).id);openSheet(dev,'quick',{})},
 qgo(v,el,dev){const pid=dev.f.q_pid;dev.sheet=null;if(v==='mom')A.startmom(pid,el,dev);if(v==='raise')A.raise(pid,el,dev);if(v==='bill')A.askbill(pid,el,dev);if(v==='new')A.onb('',el,dev)},
 room(v,el,dev){const [pid,eid]=v.split('|');openSheet(dev,'room',{pid:+pid,eid})},
 raisehere(v,el,dev){const [pid,eid]=v.split('|');A.raise(pid,el,dev);dev.f.rp_area=eid},guide(){UI.panel=UI.panel==='guide'?null:'guide'},wapanel(){UI.panel=UI.panel==='wa'?null:'wa';DB.wa.forEach(m=>m.fresh=false)},closepanel(){UI.panel=null},
 reset(){DB=seed();mastersApply(JSON.parse(M0));SCROLL={};try{localStorage.removeItem(SKEY)}catch(e){}UI.restored=false;UI.offline=false;UI.outbox=[];Object.keys(UI.devs).forEach(k=>{const ph=UI.devs[k].phone;UI.devs[k]=newDev(k,ph)});UI.devs.agency.stack=[{s:'home'}];UI.devs.client.stack=[{s:'home'}];UI.devs.wa.chat=null;toast('Demo data is back to the start.')},
 linkmode(){UI.linkMode=!UI.linkMode;UI.devs.client.stack=[{s:'home'}]},
 offline(){UI.offline=!UI.offline;if(!UI.offline){const pn=DB.points.filter(x=>x.pending);pn.forEach(x=>x.pending=false);let k=0;UI.outbox.forEach(o=>{if(OP.sendParty(visOf(o.vid),o.key))k++});UI.outbox=[];
   toast(pn.length||k?`Back online · ${plural(pn.length,'point')} synced · ${plural(k,'PDF')} ${sent()}`:'Back online. Nothing was waiting.')}else toast('Flight mode: points and photos are saved on the phone and go out when the signal returns.','wait')},
 scen(v){const s=GUIDE[+v];UI.view=s.view;if(s.user)UI.user=s.user;if(s.view==='desk')UI.devs.desk.signed=true;if(s.run)s.run();UI.panel=null;UI.guide=+v;toast(s.t+': '+s.steps[0])},
 /* generic */
 nav(v,el,dev){if(dev.phone)dev.stack=[{s:v}];else{dev.sec=v;dev.vid=''}dev.sheet=null},back(v,el,dev){if(dev.stack.length>1)dev.stack.pop();dev.sheet=null},
 go(v,el,dev){const [s,id]=v.split('|');dev.stack.push({s,id:id&&/^\d+$/.test(id)?+id:id});if(s==='point'){dev.f.ad_note='';dev.f.ad_photo=false}if(s==='bill'&&dev.id==='agency'){const b=billOf(id);dev.f.ab_no='';dev.f.ab_amt='';dev.f.ab_doc=false}},
 ui(v,el,dev){const i=v.indexOf('='),k=v.slice(0,i),val=v.slice(i+1);if(k==='vid'&&dev.phone&&val){dev.stack.push({s:'visit',id:val});return}dev[k]=val},
 set(v,el,dev){const i=v.indexOf('='),k=v.slice(0,i);dev.f[k]=v.slice(i+1);if((k+'_c') in dev.f)dev.f[k+'_c']=false;if(k==='c_cause'){dev.f.c_ref='';dev.f.c_note=''}},tog(v,el,dev){dev.f[v]=!dev.f[v]},close(v,el,dev){dev.sheet=(dev.sheet&&dev.sheet.back)||null},
 /* the calendar: for a date of the form (f|key) or for a date the screen is looked up by (ui|key|project).
    It opens on the month of the date already chosen; the sheet it was opened from comes back. */
 cal(v,el,dev){const [mode,key,pid]=v.split('|'),s={mode,key,pid:+pid||0,mo:0,back:dev.sheet&&dev.sheet.k!=='cal'?dev.sheet:null},now=calVal(dev,s);dev.f.cal_t='';if(now!=null)s.mo=calMonth(now);openSheet(dev,'cal',s);if(!dev.phone)UI.focus=dev.id+'_cal_t'},
 calmo(v,el,dev){const s=dev.sheet;if(s&&s.k==='cal'){s.mo=(s.mo||0)+(+v);s.seen=dev.f.cal_t||''}},
 calset(v,el,dev){const s=dev.sheet;if(!s||s.k!=='cal'||isNaN(+v))return;if(s.mode==='ob'){if(+v<0)return toast('Choose today or a later day.','wait');if(dev.ob)setPath(dev.ob,s.key,+v);dev.f.cal_t='';dev.sheet=s.back||null;return}if(s.mode==='f'){dev.f[s.key+'_c']=true;dev.f[s.key+'_t']=fdmy(+v)}else dev[s.key]=String(+v);dev.f.cal_t='';dev.sheet=s.back||null},
 calclear(v,el,dev){const s=dev.sheet;if(!s||s.k!=='cal')return;dev[s.key]='';dev.f.cal_t='';dev.sheet=s.back||null},
 /* the searchable choice: who a point is for, which room; the sheet it was opened from comes back */
 pick(v,el,dev){const [src,key,pid,vendor]=v.split('|'),back=dev.sheet&&dev.sheet.k!=='pick'?dev.sheet:null;dev.f.pk_q='';openSheet(dev,'pick',{src,key,pid:+pid,vendor:vendor||'',back})},
 pickset(v,el,dev){const s=dev.sheet;if(!s)return;dev.f[s.key]=v;dev.f.pk_q='';dev.sheet=s.back||null},
 /* a point, whole */
 ptview(v,el,dev){if(dev.id==='agency'||dev.id==='client'||!ptOf(v))return;openSheet(dev,'ptview',{id:v})},
 reopenpt(v,el,dev){const x=ptOf(v);if(!x)return;OP.reopenPoint(x);dev.sheet=null;toast(`Point ${x.n} is open again.`)},
 /* the check of a point an agency marked done: solved, or back to the agency with what has to change */
 solvept(v,el,dev){const x=ptOf(v);if(!x)return;const p=pOf(x.pid);OP.solvePoint(x);dev.sheet=null;flash(dev,'Solved');toast(`Point ${x.n} is solved and closed.`);
  const l=x.e&&x.t&&p.lines.find(q=>q.e===x.e&&q.t===x.t);if(l&&l.st!=='done'&&!DB.points.some(q=>q.pid===p.id&&q.st==='open'&&q.e===x.e&&q.t===x.t))openSheet(dev,'offerdone',{pid:p.id,lid:l.id})},
 ptchange(v,el,dev){if(!ptOf(v))return;dev.f.pc_note='';openSheet(dev,'ptchange',{id:v,back:dev.sheet&&dev.sheet.k==='ptview'?dev.sheet:null});if(!dev.phone)UI.focus=dev.id+'_pc_note'},
 dochange(v,el,dev){const x=ptOf(v),t=(dev.f.pc_note||'').trim();if(!x)return;if(!t)return toast('Say what has to change.','wait');OP.changePoint(x,t);dev.f.pc_note='';dev.sheet=null;flash(dev,'Sent back','send');toast(`Point ${x.n} is back with ${partyName(pOf(x.pid),x)} · ${sent()}.`)},
 /* questions: open a thread, and write in it. An answer goes to every question of the thread that waits; with none waiting it is a line of its own. */
 thread(v,el,dev){dev.qt=v;dev.sheet=null;dev.toEnd=true;if(dev.phone){if(!(top(dev).s==='qchat'&&top(dev).id===v))dev.stack.push({s:'qchat',id:v})}else{const t=thOf(v);if(dev.sec!=='questions'&&t&&!t.open)dev.qf='all';dev.sec='questions'}},
 thsend(v,el,dev){const t=thOf(v);if(!t)return;const k=thKey(v),text=(dev.f[k]||'').trim(),open=t.qs.filter(q=>!q.ans),nm=thName(t);if(!text)return toast(open.length?'Type the answer first.':'Type the message first.','wait');
  if(open.length){const ts=Math.floor(Date.now()/1000);open.forEach(q=>{OP.answer(t.d,q.id,text);q.ansTs=ts})}else OP.say(t.d,t.by,text);dev.f[k]='';dev.toEnd=true;UI.focus=dev.id+'_'+k;toast(`${open.length?'Answered':'Sent'}. ${nm} sees it in the app.`)},
 agdone(v,el,dev){const x=ptOf(v),a=agOf(UI.agency),L=UI.lang.agency;if(!x)return;if(!dev.f.ad_photo)return toast(tr('pt_proof',L),'wait');
  OP.agencyDone(x,(dev.f.ad_note||'').trim(),true,a.people[0].n);dev.f.ad_note='';dev.f.ad_photo=false;if(dev.stack.length>1)dev.stack.pop();flash(dev,'✓');pushStaff(a.n+' marked point '+x.n+' done',[x.by,...pOf(x.pid).coords]);toast(tr('pt_sent',L))},
 /* a person's access ticks (Setup › Staff) */
 acctog(v,el,dev){if(!can('setup'))return toast('Only people with Setup change access.','wait');const [sid,k]=v.split('|'),u=stf(sid);if(!u||!u.roles)return;const acc=accOf(u),on=!acc.includes(k);
  if(!on&&k==='setup'&&sid===UI.user)return toast('You cannot take Setup away from yourself.','wait');u.acc=on?[...acc,k]:acc.filter(x=>x!==k);OP.access(u,k,on)},
 /* notifications */
 notes(v,el,dev){const fresh=(DB.notes||[]).filter(n=>!n.seen).map(n=>n.id);openSheet(dev,'notes',{fresh});if(fresh.length)OP.seenNotes()},
 noteopen(v,el,dev){const n=(DB.notes||[]).find(x=>String(x.id)===String(v)),r=n&&n.ref;if(!r)return;const [k,id]=r;dev.sheet=null;
  if(k==='dwg'&&n.ev==='drawing_question'&&dOf(id)){const th=qThreads(myPids()).find(x=>x.d.id===id&&x.open)||qThreads(myPids()).find(x=>x.d.id===id);if(th)return A.thread(th.id,el,dev)}
  if(k==='dwg'&&dOf(id))return openDwg(dev,id);if(k==='point'&&ptOf(id))return dev.id==='agency'?A.go('point|'+id,el,dev):openSheet(dev,'ptview',{id});if(k==='bill'&&billOf(id))return A.bill(id,el,dev);if(k==='visit'&&visOf(id))return A.openvisit(id,el,dev);if(k==='proj'&&pOf(id))return openProj(dev,id,'picture');
  toast('That is not on your screens any more.','wait')},
 /* the MOM as a PDF, cut by visit and by party */
 mompdf(v,el,dev){Object.assign(dev.f,{pf_v:'',pf_p:'',pf_st:'open'});openSheet(dev,'mompdf',{id:+v})},
 dopdf(v,el,dev){const f=dev.f;openSheet(dev,'pdf',{kind:'points',a:v,b:f.pf_p||'all',v:f.pf_v||'',st:f.pf_st||'open'})},
 newagency(v,el,dev){const [pid,t]=v.split('|');Object.assign(dev.f,{na_n:'',na_t:t,na_p:'',na_ph:'',na_l:'gu'});openSheet(dev,'addagency',{back:dev.sheet})},
 sheet(v,el,dev){const [k,id]=v.split('|');openSheet(dev,k,{id})},
 signin(v,el,dev){dev.signed=true;dev.sheet=null;if(dev.phone)dev.stack=[{s:'today'}];else dev.sec='today';dev._k='';flash(dev,'Welcome, '+me().n)},signout(v,el,dev){dev.signed=false;dev.sheet=null;dev.si={step:'lang'};dev.stack=[{s:dev.id==='staff'?'today':'home'}]},
 asuser(v){UI.user=v},
 /* the conversation on a point: a line or a photo, and voice notes recorded here */
 pmsend(v,el,dev){const x=ptOf(v),f=dev.f,L=dev.id==='agency'?UI.lang.agency:'en',text=(f.pm_text||'').trim(),photo=!!f.pm_photo;if(!x)return;
  if(!text&&!photo)return toast(tr('pm_empty',L),'wait');
  const ag=dev.id==='agency',by=ag?UI.agency:UI.user,byName=ag?((agOf(UI.agency).people||[])[0]||{n:agN(UI.agency)}).n:(me().full||me().n);
  const vid=photo&&pickedVid('pm_photo');OP.pointSay(x,{k:photo?(vid?'video':'photo'):'text',text,by,byName,url:photo&&!vid?pickedImg('pm_photo'):'',thumb:vid?pickedImg('pm_photo'):''});f.pm_text='';f.pm_photo=false},
 voicestart(v,el,dev){const x=ptOf(v),L=dev.id==='agency'?UI.lang.agency:'en';if(!x)return;VOICE.start(x.id,()=>render(),code=>toast(tr('pm_'+code,L),'wait'))},
 voicestop(v,el,dev){const x=ptOf(v);if(!x)return;const ag=dev.id==='agency',by=ag?UI.agency:UI.user,byName=ag?((agOf(UI.agency).people||[])[0]||{n:agN(UI.agency)}).n:(me().full||me().n);
  VOICE.stop(clip=>{OP.pointSay(x,{k:'voice',text:'',by,byName,secs:clip.secs,url:clip.url,voice:clip});render()})},
 voicecancel(v,el,dev){VOICE.stop(null)},
 vplay(v,el,dev){const [k,pt,id]=String(v).split('|'),x=ptOf(pt),m=x&&(x.msgs||[]).find(y=>y.id===id);if(!m)return;openSheet(dev,'vplay',{src:pmUrl(m),poster:m.poster?pmUrl(m,'poster'):'',title:esc(m.byName||''),sub:(m.secs?secsTxt(m.secs)+' · ':'')+(m.on?fd(m.on)+' · ':'')+(m.at||''),back:dev.sheet&&dev.sheet.k!=='vplay'?dev.sheet:null})},
 pmview(v,el,dev){const [pt,id]=v.split('|');openSheet(dev,'pmphoto',{pt,id,back:dev.sheet&&dev.sheet.k!=='pmphoto'?dev.sheet:null})},
 stagepick(v,el,dev){const f=dev.f;f.c_ph=v;if(f.c_st!=='work'&&f.c_st!=='wait')f.c_st='work'},
 /* Storage */
 storageopen(v,el,dev){dev.stp=String(v)},
 storageload(v,el,dev){STORE.sum=null;STORE.files={};if(STORE_LOAD){STORE_LOAD();if(dev.stp)STORE_LOAD(+dev.stp)}},
 storageall(v,el,dev){const fs=(STORE.files[+dev.stp]||[]).filter(x=>x.k===v),all=fs.every(x=>dev.f['st_'+x.id]);fs.forEach(x=>{dev.f['st_'+x.id]=!all})},
 storagedel(v,el,dev){const fs=(STORE.files[+v]||[]).filter(x=>dev.f['st_'+x.id]);if(!fs.length)return toast('Choose the files to remove.','wait');openSheet(dev,'storagedel',{pid:+v})},
 dostoragedel(v,el,dev){const pid=+v,ids=(STORE.files[pid]||[]).filter(x=>dev.f['st_'+x.id]).map(x=>x.id);ids.forEach(id=>{delete dev.f['st_'+id]});const freed=OP.storageFree(pid,ids);dev.sheet=null;toast(`${plural(ids.length,'file')} removed · ${mb(freed)} freed.`)},
 /* a finished site, and one opened again */
 sitedone(v,el,dev){openSheet(dev,'sitedone',{id:+v})},
 dositedone(v,el,dev){const p=pOf(v);OP.complete(p,true);dev.sheet=null;if(dev.phone&&dev.stack.length>1)dev.stack.pop();else dev.pid=null;toast(`${p.name} is completed. It is under Completed on Projects.`)},
 siteopen(v,el,dev){const p=pOf(v);OP.complete(p,false);toast(`${p.name} is open again.`)},
 /* phases of a trade's work (Setup > Trades) */
 addphase(v,el,dev){const k='np_'+v,n=(dev.f[k]||'').trim();if(!n)return toast('Type the phase, e.g. Wiring.','wait');if((PH[v]||[]).some(x=>x.n.toLowerCase()===n.toLowerCase()))return toast('That phase is there already.','wait');OP.addPhase(v,n);dev.f[k]='';toast(`${TX[v].n}: phase “${n}” added.`)},
 delphase(v,el,dev){const [t,id]=v.split('|'),n=phN(t,id);OP.delPhase(t,id);toast(`${TX[t].n}: phase “${n}” taken off the list. Lines at it keep it.`)},
 /* projects, onboarding */
 proj(v,el,dev){openProj(dev,v,'picture')},
 onb(v,el,dev){obStart(dev,v?+v:null);if(dev.phone)dev.stack.push({s:'onboard'});else dev.sec='onboard'},
 onbstep(v,el,dev){const [pid,st]=v.split('|');const ob=obStart(dev,+pid);obDrawings(ob);ob.step=+st;if(dev.phone)dev.stack.push({s:'onboard'});else dev.sec='onboard'},
 obclose(v,el,dev){dev.ob=null;if(dev.phone)dev.stack.pop();else dev.sec='projects'},
 obgo(v,el,dev){const ob=dev.ob,n=+v;if(n>1&&obCheck(ob)){ob.step=1;return toast(obCheck(ob),'wait')}
  if(n>3&&!ob.ents.length){ob.step=3;return toast('Add at least one room or zone. Pick a preset to start.','wait')}if(n>=5)obDrawings(ob);ob.step=n},
 obset(v,el,dev){const i=v.indexOf('=');dev.ob[v.slice(0,i)]=v.slice(i+1)},obmulti(v,el,dev){const [k,id]=v.split('='),a=dev.ob[k],i=a.indexOf(id);i<0?a.push(id):a.splice(i,1)},
 obpreset(v,el,dev){obPreset(dev.ob,v)},obtask(v,el,dev){dev.ob.ents.unshift({u:++OBU,n:v,ty:guessType(v),task:v})},obdel(v,el,dev){dev.ob.ents.splice(+v,1)},
 obadd(v,el,dev){const ob=dev.ob,ty=ETX[v]?v:'Other room',n=ob.ents.filter(e=>e.n.replace(/ \d+$/,'')===v).length;ob.ents.splice(Math.max(0,ob.ents.length-(ob.ents.some(e=>e.ty==='Whole site')?1:0)),0,{u:++OBU,n:n?v+' '+(n+1):v,ty})},
 obtrade(v,el,dev){const o=dev.ob.tr[v]||(dev.ob.tr[v]={on:false,ag:'',by:7,had:false});o.on=!o.on},obtick(v,el,dev){const [u,t]=v.split('|'),ob=dev.ob,e=ob.ents.find(x=>x.u==u);ob.ticks[u+'|'+t]=!obTick(ob,e,t)},
 obdraw(v,el,dev){const d=dev.ob.dr[+v];d.on=!d.on},obdue(v,el,dev){const [i,n]=v.split('|');dev.ob.dr[+i].due=Math.max(0,dev.ob.dr[+i].due+ +n)},
 obflag(v,el,dev){const [i,k]=v.split('|'),d=dev.ob.dr[+i];d[k]=!d[k];if(!d.client)d.appr=false},
 obadddraw(v,el,dev){const ob=dev.ob;if(!ob.nd.trim())return toast('Type the drawing’s name first.','wait');ob.dr.push({code:'AD',n:ob.nd.trim(),t:'',on:true,ds:ob.designers[0]||(DB.staff.find(u=>has(u,'designer'))||{id:''}).id,due:14,client:false,appr:false,custom:true});ob.nd=''},
 obinv(v,el,dev){dev.ob.inv[v]=!dev.ob.inv[v]},
 obfinish(v,el,dev){const ob=dev.ob;if(obCheck(ob))return toast(obCheck(ob),'wait');const r=obApply(ob);dev.ob=null;if(dev.phone)dev.stack=[{s:'projects'}];openProj(dev,r.p.id,'picture');
  flash(dev,r.was?'Saved':'Project started','check',!r.was);toast(`${r.p.name}: ${plural(r.nl,'work line')} and ${plural(r.nd,'drawing')} added${r.inv?' · '+plural(r.inv,'invitation')+' '+sent():''}.`)},
 taskent(v,el,dev){const [pid,n]=v.split('|'),p=pOf(pid);p.ents.push({id:'e'+p.id+'_t'+p.ents.length,n,ty:guessType(n)});p.tasks=p.tasks.filter(t=>t.n!==n);toast(`“${n}” is now a room of ${p.name}. Tick its trades in Project configuration.`)},
 /* work grid */
 cell(v,el,dev){const [pid,lid]=v.split('|'),l=pOf(pid).lines.find(x=>x.id===lid);dev.backRoom=!!(dev.sheet&&dev.sheet.k==='room');Object.assign(dev.f,{c_st:l.st,c_cause:l.cause||'',c_ref:l.ref||'',c_note:l.note||'',c_new:'',c_ag:l.ag||'',c_ph:l.ph?String(l.ph):''});openSheet(dev,'cell',{pid:+pid,lid})},
 savecell(v,el,dev){const [pid,lid]=v.split('|'),p=pOf(pid),l=p.lines.find(x=>x.id===lid),f=dev.f;let ref=f.c_ref;
  if(f.c_st==='wait'){if(!f.c_cause)return toast('“Waiting” always names its cause. Pick one.','wait');
   if(f.c_cause==='client'&&f.c_new&&f.c_new.trim())ref=OP.addPoint({pid:p.id,kind:'client',party:'client',text:f.c_new.trim(),e:l.e,due:3}).id;
   if((f.c_cause==='drawing'||f.c_cause==='trade')&&!ref)return toast(f.c_cause==='drawing'?'Choose the drawing it waits for.':'Choose the trade it waits for.','wait');
   if((f.c_cause==='material'||f.c_cause==='other')&&!(f.c_note||'').trim())return toast('Add a short note: what is it waiting for?','wait')}
  l.ag=f.c_ag||null;const ph=(PH[l.t]||[]).length?(f.c_st==='work'||f.c_st==='wait'?(f.c_ph||null):f.c_st==='ns'?null:undefined):undefined;OP.setLine(p,l,f.c_st,{cause:f.c_cause,ref,note:f.c_note,ph});dev.sheet=dev.backRoom?{k:'room',pid:p.id,eid:l.e}:null;dev.backRoom=false;toast(`${entN(p,l.e)} · ${TX[l.t].n}: ${LS[l.st][0]}${l.ph&&(l.st==='work'||l.st==='wait')?' at '+phN(l.t,l.ph):''}${l.st==='wait'?' for '+waitText(p,l):''}`)},
 markdone(v,el,dev){const [pid,lid]=v.split('|'),p=pOf(pid),l=p.lines.find(x=>x.id===lid);OP.setLine(p,l,'done');dev.sheet=null;flash(dev,'Done');toast(`${entN(p,l.e)} · ${TX[l.t].n} marked done.`)},
 assign(v,el,dev){const [pid,t]=v.split('|'),pl=planOf(pOf(pid),t);dev.f.a_ag=pl.ag||'';dev.f.a_by=7;dev.f.a_by_c=false;openSheet(dev,'assign',{pid:+pid,t})},
 saveassign(v,el,dev){const [pid,t]=v.split('|'),p=pOf(pid),by=dueOf(dev.f,'a_by');if(!dev.f.a_ag&&isNaN(by))return toast(DMYHINT,'wait');OP.assign(p,t,dev.f.a_ag,by);dev.sheet=null;toast(dev.f.a_ag?`${TX[t].n}: ${agN(dev.f.a_ag)}. Its ${plural(p.lines.filter(l=>l.t===t).length,'work line')} now carry this agency.`:`${TX[t].n} stays undecided until ${fd(by)}.`)},
 /* drawings */
 dwg(v,el,dev){openDwg(dev,v)},dstart(v){dOf(v).st='in_progress';toast('Marked in progress.')},view(v,el,dev){openSheet(dev,'view',{id:v})},
 dosend(v,el,dev){const d=dOf(v);if(!dev.f.sa_file)return toast('Choose the PDF first.','wait');OP.sendForApproval(d,dev.f.sa_note);dev.f.sa_file=false;dev.f.sa_note='';
  if(DB.set.approval){dev.sheet=null;flash(dev,'Sent','send');toast(`${sheetNo(d)} sent to ${stf(pOf(d.pid).principal).n} for approval.`)}else relPrefill(dev,d)},
 approve(v,el,dev){if(!can('approve'))return toast('Only the principal approves a release.','wait');dev.f.ap_note='';openSheet(dev,'approve',{id:v})},
 doapprove(v,el,dev){const [id,rel]=v.split('|'),d=dOf(id);OP.approve(d);if(rel)relPrefill(dev,d);else{dev.sheet=null;flash(dev,'APPROVED','stamp');toast(`${sheetNo(d)} approved. ${stf(d.ds).n} can release it now.`)}},
 sendback(v,el,dev){const d=dOf(v);if(!(dev.f.ap_note||'').trim())return toast('Say why it goes back.','wait');OP.sendBack(d,dev.f.ap_note.trim());dev.sheet=null;toast(`${sheetNo(d)} sent back to ${stf(d.ds).n}.`)},
 release(v,el,dev){relPrefill(dev,dOf(v))},
 dorelease(v,el,dev){const d=dOf(v),to=Object.keys(dev.f).filter(k=>k.startsWith('rc_')&&dev.f[k]).map(k=>k.slice(3));const fr=OP.release(d,to);dev.sheet=null;flash(dev,'RELEASED','stamp');toast(`${sheetNo(d)} rev ${cur(d).n} released to ${to.length} · ${sent()}${fr?' · '+plural(fr,'line')+' no longer waiting':''}.`)},
 newrev(v){const d=dOf(v);d.revs.push({n:cur(d).n+1,st:'draft',note:'',rc:[]});d.st='in_progress';d.due=5;toast(`Revision ${cur(d).n} started. Receivers keep seeing the released one until the new one goes out.`)},
 answer(v,el,dev){const [id,q]=v.split('|'),t=(dev.f['ans_'+q]||'').trim();if(!t)return toast('Type the answer first.','wait');OP.answer(dOf(id),q,t);dev.f['ans_'+q]='';toast('Answered. The asker sees it in the app.')},
 dologq(v,el,dev){const d=dOf(v),f=dev.f,p=pOf(d.pid);if(!f.lq_by||!(f.lq_text||'').trim())return toast('Choose who asked and type the question.','wait');OP.ask(d,f.lq_by,f.lq_by==='client'?(p.client.contacts[0]||{n:p.client.n}).n:agOf(f.lq_by).people[0].n,f.lq_text.trim(),false,'office');f.lq_text='';dev.sheet=null;toast('Question logged on the drawing.')},
 /* points and MOM */
 remind(v,el,dev){const [to,pid,...rest]=v.split('|'),p=pOf(pid);OP.remind(to,+pid,rest.join('|'));toast(`Reminder to ${to==='client'?p.client.n||'the client':agN(to)} · ${sent()}.`)},
 confirmpt(v){const x=ptOf(v);OP.confirmPoint(x);toast(`Point ${x.n} confirmed. The client sees it now · ${sent()}.`)},
 closept(v,el,dev){dev.f.cp_note='';dev.f.cp_photo=false;openSheet(dev,'closept',{id:v})},
 doclose(v,el,dev){const x=ptOf(v),p=pOf(x.pid);OP.closePoint(x,dev.f.cp_note,dev.f.cp_photo);dev.sheet=null;flash(dev,'Closed');toast(`Point ${x.n} closed.`);
  const l=x.e&&x.t&&p.lines.find(q=>q.e===x.e&&q.t===x.t);if(l&&l.st!=='done'&&!DB.points.some(q=>q.pid===p.id&&q.st==='open'&&q.e===x.e&&q.t===x.t))openSheet(dev,'offerdone',{pid:p.id,lid:l.id})},
 startmom(v,el,dev){const p=pOf(v);let vi=DB.visits.find(x=>x.pid===p.id&&x.st==='open');if(!vi){vi={id:'v'+(++DB.seq.vid),pid:p.id,no:++p.visitNo,date:0,by:UI.user,att:[me().n],st:'open'};DB.visits.push(vi)}
  if(String(dev.f.m_pid)!==String(p.id))Object.assign(dev.f,{m_for:'',m_area:null,m_vendor:'',m_due:2,m_due_c:false});Object.assign(dev.f,{m_pid:String(p.id),m_text:'',m_photo:false});if(dev.phone)dev.stack.push({s:'visit',id:vi.id});else{openProj(dev,p.id,'mom');dev.vid=vi.id}},
 openvisit(v,el,dev){const vi=visOf(v);if(dev.phone)dev.stack.push({s:'visit',id:v});else{openProj(dev,vi.pid,'mom');dev.vid=v}},
 addpt(v,el,dev){const vi=visOf(v),f=dev.f,t=(f.m_text||'').trim(),due=dueOf(f,'m_due');if(!t)return toast('Type or speak the point first.','wait');if(f.m_area==null)return toast('Choose the room first. It stays for the next points.','wait');if(isNaN(due))return toast(DMYHINT,'wait');
  const kind=agOf(f.m_for)?'agency':f.m_for==='client'?'client':f.m_for==='vendor'?'vendor':'staff',x=OP.addPoint({pid:vi.pid,vid:vi.id,kind,party:kind==='vendor'?f.m_vendor:f.m_for,text:t,e:f.m_area||null,due,photo:!!f.m_photo});
  if(UI.offline&&dev.id==='staff')x.pending=true;f.m_text='';f.m_photo=false;dev.toEnd=true;UI.focus=dev.id+'_m_text'},
 sendparty(v,el,dev){const [vid,key]=v.split('|');if(UI.offline&&dev.id==='staff'){if(!UI.outbox.some(o=>o.vid===vid&&o.key===key))UI.outbox.push({vid,key});return toast(`Saved. ${agN(key)}’s PDF goes out when the network returns.`,'wait')}
  const n=OP.sendParty(visOf(vid),key);if(n){flash(dev,'Sent','wa');toast(`${agN(key)}: ${plural(n,'point')} as a PDF · ${sent()}.`)}},
 sendall(v,el,dev){const vi=visOf(v),ks=[...new Set(DB.points.filter(x=>x.vid===v&&x.st==='open'&&x.kind==='agency').map(x=>x.party))];if(UI.offline&&dev.id==='staff'){ks.forEach(k=>{if(!UI.outbox.some(o=>o.vid===v&&o.key===k))UI.outbox.push({vid:v,key:k})});return toast('Saved. Every party’s PDF goes out when the network returns.','wait')}
  ks.forEach(k=>OP.sendParty(vi,k));flash(dev,'Sent','wa');toast(`${plural(ks.length,'party','parties')} got their own PDF · ${sent()}. Client points wait for the office.`)},
 finishvisit(v,el,dev){const vi=visOf(v);vi.st='finished';if(dev.phone)dev.stack.pop();else dev.vid='';flash(dev,'Filed');toast(`Visit ${vi.no} filed. The full MOM is with the office.`)},
 pdf(v,el,dev){const [kind,a,b]=v.split('|');openSheet(dev,'pdf',{kind,a,b})},
 dovendor(v,el,dev){const n=(dev.f.vn||'').trim();if(!n)return toast('Type the vendor’s name.','wait');dev.f.m_vendor=n;dev.f.m_for='vendor';dev.f.vn='';dev.sheet=null},
 raise(v,el,dev){const p=pOf(v),f=dev.f,same=String(f.rp_pid)===String(v),opts=forOptions(p);
  Object.assign(f,{rp_pid:String(v),rp_for:same&&opts.some(o=>o[0]===f.rp_for)?f.rp_for:opts[0][0],rp_text:'',rp_area:same&&f.rp_area!=null&&(f.rp_area===''||p.ents.some(e=>e.id===f.rp_area))?f.rp_area:null,rp_due:f.rp_due==null?2:f.rp_due,rp_photo:false});openSheet(dev,'point',{pid:+v})},
 raiseclient(v,el,dev){Object.assign(dev.f,{rp_pid:String(v),rp_for:'client',rp_text:'',rp_area:'',rp_due:3,rp_due_c:false,rp_photo:false});openSheet(dev,'point',{pid:+v})},
 doraise(v,el,dev){const f=dev.f,t=(f.rp_text||'').trim(),due=dueOf(f,'rp_due');if(!t)return toast('Say what is needed.','wait');if(f.rp_area==null)return toast('Choose the room, or “Whole site”.','wait');if(isNaN(due))return toast(DMYHINT,'wait');
  const kind=agOf(f.rp_for)?'agency':f.rp_for==='client'?'client':'staff',x=OP.addPoint({pid:+v,kind,party:f.rp_for,text:t,e:f.rp_area||null,due,photo:!!f.rp_photo});
  dev.sheet=null;if(kind==='client'&&x.confirmed)OP.confirmPoint(x);if(kind==='agency'){x.sent=1;x.fresh=false;OP.remind(f.rp_for,+v,t+' (by '+dueW(x.due)+')')}
  toast(kind==='client'&&!x.confirmed?`Point ${x.n} raised. It waits for the office to confirm before the client sees it.`:`Point ${x.n} raised for ${partyName(pOf(v),x)}${kind==='staff'?'':' · '+sent()}.`)},
 /* bills */
 askbill(v,el,dev){const p=v?pOf(v):null;Object.assign(dev.f,{ab_pid:v||'',ab_ag:'',ab_what:'',ab_upto:'',ab_to:p?p.billedTo:'client'});openSheet(dev,'askbill',{pid:v?+v:null})},
 doaskbill(v,el,dev){const f=dev.f,p=pOf(f.ab_pid||v);if(!p||!f.ab_ag||!(f.ab_what||'').trim())return toast('Choose the project and the agency, and say what the bill is for.','wait');const pl=p.plan.find(x=>x.ag===f.ab_ag);
  OP.askBill({pid:p.id,ag:f.ab_ag,t:pl.t,what:f.ab_what.trim(),upto:+String(f.ab_upto).replace(/\D/g,'')||null,billedTo:f.ab_to});dev.sheet=null;flash(dev,'Asked','wa');toast(`${agN(f.ab_ag)} is asked for a bill · ${sent()}.`)},
 bill(v,el,dev){const b=billOf(v);Object.assign(dev.f,{ub_no:'',ub_amt:'',ub_doc:false,rb_reason:'',py_amt:b.amount!=null?String(b.amount-paid(b)):'',py_by:b.billedTo,py_mode:'Bank transfer',py_proof:false});openSheet(dev,'bill',{id:v})},
 billto(v){const [id,to]=v.split('|');billOf(id).billedTo=to},
 doupload(v,el,dev){const [id]=v.split('|'),b=billOf(id),amt=+String(dev.f.ub_amt).replace(/\D/g,'');if(!amt)return toast('Enter the bill amount.','wait');OP.uploadBill(b,{no:dev.f.ub_no||'—',amount:amt});toast('Bill submitted. It is now in “To review”.')},
 doreview(v,el,dev){const [id,ok]=v.split('|'),b=billOf(id);if(ok==='0'&&!(dev.f.rb_reason||'').trim())return toast('Say why it is returned.','wait');OP.reviewBill(b,ok==='1',(dev.f.rb_reason||'').trim());dev.f.py_amt=String(b.amount);dev.f.py_by=b.billedTo;
  if(ok==='0')dev.sheet=null;toast(ok==='1'?`Accepted. ${agN(b.ag)} is told · ${sent()}.`:`Returned to ${agN(b.ag)} with the reason · ${sent()}.`)},
 dopay(v,el,dev){const b=billOf(v),amt=+String(dev.f.py_amt).replace(/\D/g,''),bal=b.amount-paid(b);if(!amt||amt>bal)return toast(amt>bal?'That is more than the balance of '+inr(bal)+'.':'Enter the amount paid.','wait');
  OP.pay(b,{amount:amt,by:dev.f.py_by,mode:dev.f.py_mode,proof:!!dev.f.py_proof});dev.f.py_amt=String(b.amount-paid(b));flash(dev,BS[b.st][0],'rupee',b.st==='paid');toast(`${inr(amt)} recorded, paid by ${dev.f.py_by==='client'?'the client':'Revert'}. ${agN(b.ag)} sees “${BS[b.st][0]}”.`)},
 /* client access */
 invite(v,el,dev){const [pid,i]=v.split('|'),p=pOf(pid);p.client.contacts[+i].inv=true;notify('invite','client:'+pid,{site:p.name});toast(`Invitation to ${p.client.contacts[+i].n} · ${sent()}.`)},
 copylink(v){toast('Secure link copied: revert.co.in/c/'+pOf(v).name.toLowerCase().replace(/\W+/g,'-')+'-7f3k')},
 /* setup */
 setting(v){DB.set[v]=!DB.set[v];toast({approval:DB.set.approval?'Releases need the principal’s approval.':'Designers now release directly.',clientConfirm:DB.set.clientConfirm?'Client points wait for the office to confirm.':'Client points now show to the client at once.',sending:DB.set.sending?'WhatsApp sending is on.':'Sending is off. Messages are logged as “held”.'}[v])},
 limit(v){const [k,n]=v.split('|');DB.set.lim[k]=k==='remind'?Math.max(0,Math.min(30,(DB.set.lim[k]||0)+ +n)):Math.max(1,DB.set.lim[k]+ +n)},
 ettoggle(v){const [n,t]=v.split('|'),e=ETX[n],i=e.tr.indexOf(t);i<0?e.tr.push(t):e.tr.splice(i,1)},dtflag(v){const [i,k]=v.split('|');DTYPES[+i][k]=!DTYPES[+i][k]},
 roletog(v){if(!can('setup'))return toast('Only people with Setup change roles.','wait');const [s,r]=v.split('|'),u=stf(s),i=u.roles.indexOf(r),before=[...u.roles];i<0?u.roles.push(r):u.roles.length>1&&u.roles.splice(i,1);
  /* a role given brings its usual access; a role taken away takes what only it brought (the server does the same) */
  if(u.acc){const of=rs=>new Set(rs.flatMap(x=>ACCROLE[x]||[])),keep=of(u.roles),gone=[...of(before.filter(x=>!u.roles.includes(x)))].filter(k=>!keep.has(k)),add=[...of(u.roles.filter(x=>!before.includes(x)))];u.acc=[...new Set([...u.acc,...add])].filter(k=>!gone.includes(k))}},
 /* Setup › Drawing sets and Agencies (3 Dec 2026) */
 dtnew(v,el,dev){if(!canMasters())return toast('Only people with Setup or Set up projects change drawing sets.','wait');Object.assign(dev.f,{dt_code:'',dt_n:'',dt_t:'',dt_off:'7',dt_client:false,dt_appr:false});openSheet(dev,'dtedit',{i:null})},
 dtedit(v,el,dev){const x=DTYPES[+v];if(!x||!canMasters())return;Object.assign(dev.f,{dt_code:x.code,dt_n:x.n,dt_t:x.t||'',dt_off:String(x.off),dt_client:!!x.client,dt_appr:!!x.appr});openSheet(dev,'dtedit',{i:+v})},
 dtsw(v,el,dev){const f=dev.f;if(v==='client'){f.dt_client=!f.dt_client;if(!f.dt_client)f.dt_appr=false}else if(f.dt_client)f.dt_appr=!f.dt_appr},
 dodtsave(v,el,dev){const f=dev.f,code=(f.dt_code||'').trim().toUpperCase(),n=(f.dt_n||'').trim(),i=v===''||v==null?null:+v,x=i==null?null:DTYPES[i];
  if(!n)return toast('Type the drawing’s name.','wait');if(!/^[A-Z0-9][A-Z0-9-]{0,7}$/.test(code))return toast('The code is 1 to 8 letters or digits, e.g. EL.','wait');
  const same=DTYPES.find(d=>d.code===code&&d!==x);if(same)return toast(`The code ${code} is already used by ${same.n}.`,'wait');
  OP.dtSave({id:x?x.id:'',code,n,t:f.dt_t||'',client:!!f.dt_client,appr:!!f.dt_appr,off:Math.max(0,Math.min(365,parseInt(f.dt_off,10)||0))});dev.sheet=null;toast(x?`${code} ${n} saved.`:`${code} ${n} added to the drawing sets.`)},
 agnew(v,el,dev){if(!canMasters())return toast('Only people with Setup or Set up projects change agencies.','wait');Object.assign(dev.f,{ag_n:'',ag_tr:[],ag_l:'gu',agp_count:1,agp_n_0:'',agp_ph_0:'',agp_id_0:''});openSheet(dev,'agedit',{id:''})},
 agedit(v,el,dev){const g=agOf(v);if(!g||!canMasters())return;const f=dev.f;Object.assign(f,{ag_n:g.n,ag_tr:g.tr.slice(),ag_l:g.lang||'gu',agp_count:Math.max(1,g.people.length)});
  g.people.forEach((p,i)=>{f['agp_n_'+i]=p.n;f['agp_ph_'+i]=p.ph;f['agp_id_'+i]=p.id||''});if(!g.people.length){f.agp_n_0='';f.agp_ph_0='';f.agp_id_0=''}openSheet(dev,'agedit',{id:g.id})},
 agtr(v,el,dev){const f=dev.f,tr=f.ag_tr=f.ag_tr||[],i=tr.indexOf(v);i<0?tr.push(v):tr.splice(i,1)},
 agaddp(v,el,dev){const f=dev.f,i=+f.agp_count||0;f['agp_n_'+i]='';f['agp_ph_'+i]='';f['agp_id_'+i]='';f.agp_count=i+1},
 agdelp(v,el,dev){const f=dev.f,n=+f.agp_count||0,k=+v;for(let i=k;i<n-1;i++){['n','ph','id'].forEach(x=>f[`agp_${x}_${i}`]=f[`agp_${x}_${i+1}`])}['n','ph','id'].forEach(x=>delete f[`agp_${x}_${n-1}`]);f.agp_count=Math.max(0,n-1)},
 doagsave(v,el,dev){const f=dev.f,n=(f.ag_n||'').trim();if(!n)return toast('Type the agency’s name.','wait');if(!(f.ag_tr||[]).length)return toast('Tick at least one trade the agency does.','wait');
  const people=[];for(let i=0;i<(+f.agp_count||0);i++){const pn=(f['agp_n_'+i]||'').trim(),ph=(f['agp_ph_'+i]||'').trim();if(!pn&&!ph)continue;
   if(ph&&ph.replace(/\D/g,'').replace(/^(91|0)(?=\d{10}$)/,'').length!==10)return toast(`Check the number of ${pn||n}: ten digits.`,'wait');people.push({id:f['agp_id_'+i]||null,n:pn||n,ph})}
  OP.agSave({id:v||'',n,tr:f.ag_tr,lang:f.ag_l||'gu',people});dev.sheet=null;toast(v?`${n} saved.`:`${n} added to the agencies.`)},
 /* the small settings menu of a Setup list: filter, tick rows, archive or restore the ticked ones */
 mopen(v,el,dev){dev.f.menu=dev.f.menu===v?'':v},
 mview(v,el,dev){const [k,w]=v.split('|');dev.f[k+'view']=w;dev.f[k+'sel']=[];dev.f.menu=''},
 mpick(v,el,dev){const [k,id]=v.split('|'),sel=dev.f[k+'sel']=dev.f[k+'sel']||[],i=sel.indexOf(id);i<0?sel.push(id):sel.splice(i,1)},
 mall(v,el,dev){const arch=dev.f[v+'view']==='arch',ids=(v==='dt'?DTYPES:DB.agencies).filter(x=>!!x.arch===arch).map(x=>String(x.id)),sel=dev.f[v+'sel']||[];
  dev.f[v+'sel']=sel.length===ids.length?[]:ids;dev.f.menu=''},
 marchive(v,el,dev){if(!canMasters())return;const ids=dev.f[v+'sel']||[];if(!ids.length)return toast('Tick the rows to archive first.','wait');dev.f.menu='';
  if(v==='dt'){const xs=DTYPES.filter(d=>ids.includes(String(d.id)));
   return openSheet(dev,'archive',{title:'Archive '+plural(xs.length,'drawing'),sub:'Setup · drawing sets',text:'<b>'+xs.map(d=>esc(d.code+' '+d.n)).join(', ')+'</b><br>They are no longer proposed at onboarding. Drawings already made from them stay on their projects.',a:'domarchive',v})}
  const gs=DB.agencies.filter(a=>ids.includes(String(a.id))),busy=gs.filter(g=>agProjects(g.id).some(p=>!p.done));
  if(busy.length)return toast(`${busy.map(g=>g.n).join(', ')} ${busy.length>1?'are agencies':'is the agency'} of an open site. Choose another agency there first, then archive.`,'wait');
  openSheet(dev,'archive',{title:'Archive '+plural(gs.length,'agency','agencies'),sub:'Setup · agencies',text:'<b>'+gs.map(g=>esc(g.n)).join(', ')+'</b><br>They are no longer offered on a project, their people can no longer sign in to the app, and they get no more reminders. Earlier sites keep their names.',a:'domarchive',v})},
 domarchive(v,el,dev){const ids=dev.f[v+'sel']||[];ids.forEach(id=>v==='dt'?OP.dtArch(id,true):OP.agArch(id,true));dev.f[v+'sel']=[];dev.sheet=null;
  toast(`${(v==='dt'?plural(ids.length,'drawing'):plural(ids.length,'agency','agencies'))} archived. They are under the Archived filter.`)},
 mrestore(v,el,dev){if(!canMasters())return;const ids=dev.f[v+'sel']||[];if(!ids.length)return toast('Tick the rows to restore first.','wait');
  ids.forEach(id=>v==='dt'?OP.dtArch(id,false):OP.agArch(id,false));dev.f[v+'sel']=[];dev.f.menu='';toast(`${(v==='dt'?plural(ids.length,'drawing'):plural(ids.length,'agency','agencies'))} restored.`)},
 doaddtrade(v,el,dev){const f=dev.f,n=(f.nt_n||'').trim();if(!n)return toast('Type the trade’s name.','wait');const t={id:'t'+TRADES.length,n,s:n.slice(0,5),gu:f.nt_gu||n,hi:f.nt_hi||n};TRADES.push(t);TX[t.id]=t;f.nt_n=f.nt_gu=f.nt_hi='';dev.sheet=null;
  /* added from the project's trades step: it is on for this project at once */
  if(dev.ob){dev.ob.tr[t.id]={on:true,ag:'',by:7,had:false};toast(`Trade “${n}” added and ticked for this project.`)}else toast(`Trade “${n}” added. It is offered at the next onboarding.`)},
 /* New Project › Site (15 Dec 2026): "Add" saves a room or zone type for every project and puts it on this one; "More" lists every saved one */
 etnew(v,el,dev){if(!canRoomTypes())return toast('New rooms and zones are added by the principal consultant, a coordinator or an administrator.','wait');const ob=dev.ob,other=ETX['Other room'];
  Object.assign(dev.f,{et_n:v||'',et_k:ob&&ob.kind&&ob.kind!=='other'?ob.kind:'any',et_tr:other?other.tr.slice():[]});UI.focus=dev.id+'_et_n';openSheet(dev,'etnew',{back:dev.sheet&&dev.sheet.k==='etmore'?dev.sheet:null})},
 ettr(v,el,dev){const tr=dev.f.et_tr=dev.f.et_tr||[],i=tr.indexOf(v);i<0?tr.push(v):tr.splice(i,1)},
 etmore(v,el,dev){dev.f.em_q='';openSheet(dev,'etmore')},
 etpick(v,el,dev){if(!dev.ob)return;A.obadd(v,el,dev);toast(`${v} added · ${plural(dev.ob.ents.length,'room and zone','rooms and zones')} on this project.`)},
 doetnew(v,el,dev){const f=dev.f,n=etName(f.et_n);if(!n)return toast('Type the room’s or zone’s name.','wait');if(n.length>60)return toast('Keep the name under 60 letters.','wait');
  const same=ETYPES.find(t=>t.n.toLowerCase()===n.toLowerCase())||(EXTRAS.find(x=>x.toLowerCase()===n.toLowerCase())&&{n:EXTRAS.find(x=>x.toLowerCase()===n.toLowerCase())});
  if(!same)OP.etAdd({n,kind:f.et_k||'any',tr:(f.et_tr||[]).slice()});
  const name=same?same.n:n;f.et_n='';dev.sheet=(dev.sheet&&dev.sheet.back)||null;if(dev.ob)A.obadd(name,el,dev);
  toast(same?`${name} is already saved. Added to this project.`:`${name} saved for every project and added to this one.`)},
 doaddagency(v,el,dev){const f=dev.f;if(!(f.na_n||'').trim()||!f.na_t)return toast('Give the firm’s name and its trade.','wait');const g={id:'a'+(DB.agencies.length+1),n:f.na_n.trim(),tr:[f.na_t],lang:f.na_l||'gu',people:[{n:f.na_p||'Owner',ph:f.na_ph||'—'}]},back=dev.sheet&&dev.sheet.back;DB.agencies.push(g);f.na_n=f.na_p=f.na_ph='';dev.sheet=back||null;if(back&&back.k==='assign')f.a_ag=g.id;toast(back?'Agency added. Save to give it this trade.':'Agency added.')},
 /* agency and client apps */
 silang(v,el,dev){UI.lang[dev.id]=v;dev.si.step='phone';dev.f.si_ph=dev.id==='agency'?agOf(UI.agency).people[0].ph:pOf(UI.clientPid).client.contacts[0].ph},
 sicode(v,el,dev){dev.si.code=String(1000+Math.floor(Math.random()*9000));dev.si.step='otp';dev.f.si_otp='';notify('otp',dev.id==='agency'?UI.agency:'client:'+UI.clientPid,{code:dev.si.code});toast('Sign-in code '+sent()+'.')},
 sifill(v,el,dev){dev.f.si_otp=dev.si.code},
 siverify(v,el,dev){if(String(dev.f.si_otp).trim()!==dev.si.code)return toast('That code does not match. Look at the WhatsApp message.','wait');dev.signed=true;dev.si=null;dev.stack=[{s:'home'}];dev._k='';flash(dev,tr(dev.id==='agency'?'hello':'c_hi',UI.lang[dev.id]))},
 alang(v){UI.lang.agency=v},clang(){UI.lang.client=UI.lang.client==='en'?'gu':'en'},
 adwg(v,el,dev){const d=dOf(v);if(OP.open(d,UI.agency))toast(`${agN(UI.agency)} opened ${sheetNo(d)}. The desk shows “opened” now.`);dev.f.aq='';dev.f.aq_photo=false;dev.stack.push({s:'dwg',id:v})},
 aask(v,el,dev){const d=dOf(v),a=agOf(UI.agency),t=(dev.f.aq||'').trim()||(dev.f.aq_photo?tr('q_only',UI.lang.agency):'');if(!t)return toast(tr('noq',UI.lang.agency),'wait');OP.ask(d,a.id,a.people[0].n,t,dev.f.aq_photo);dev.f.aq='';dev.f.aq_photo=false;dev.toEnd=true;flash(dev,tr('send',UI.lang.agency),'send');pushStaff(a.n+' asks on '+sheetNo(d)+': '+t,[d.ds,...pOf(d.pid).coords]);toast(`Question sent. It sits on ${stf(d.ds).n}’s list until answered.`)},
 asubmit(v,el,dev){const b=billOf(v),amt=+String(dev.f.ab_amt).replace(/\D/g,'');if(!amt)return toast(tr('amount',UI.lang.agency)+'?','wait');OP.uploadBill(b,{no:dev.f.ab_no||'—',amount:amt});flash(dev,tr('submitted',UI.lang.agency));pushStaff(agN(b.ag)+' uploaded a bill · '+b.what,pOf(b.pid).coords);toast('Bill uploaded. The office sees it in “To review”.')},
 cdwg(v,el,dev){const d=dOf(v);if(OP.open(d,'client'))toast(`The client opened ${sheetNo(d)}. The desk shows “opened” now.`);dev.f.c_note='';dev.stack.push({s:'dwg',id:v})},
 capprove(v,el,dev){const d=dOf(v),c=pOf(d.pid).client.contacts[0];OP.clientDecide(d,'approved','',c.n);flash(dev,'APPROVED','stamp');pushStaff(c.n+' approved '+d.title,[d.ds,pOf(d.pid).principal,...pOf(d.pid).coords]);toast(`${d.title} approved by ${c.n}, ${fdw(0)} ${NOW}. Recorded with name, date and time.`)},
 cchange(v,el,dev){const d=dOf(v),c=pOf(d.pid).client.contacts[0],t=(dev.f.c_note||'').trim();if(!t)return toast(tr('c_note',UI.lang.client),'wait');OP.clientDecide(d,'change',t,c.n);dev.f.c_note='';dev.stack.pop();pushStaff(c.n+' asked for a change on '+d.title,[d.ds,pOf(d.pid).principal,...pOf(d.pid).coords]);toast(`Change asked. ${d.title} is back with ${stf(d.ds).n} as a new revision.`)},
 cdone(v,el,dev){const x=ptOf(v);OP.closePoint(x,'Marked done by the client',false,'client');flash(dev,'✓');toast(`The client closed “${x.text}”.`)},
 wachat(v,el,dev){dev.chat=v||null},
 wadoc(v,el,dev){const m=DB.wa[+v];if(m.doc.k==='dwg'){const d=dOf(m.doc.id),who=String(m.to).startsWith('client')?'client':m.to;if(OP.open(d,who))toast(`Link opened by ${m.name}. “Opened” is recorded on ${sheetNo(d)}.`);openSheet(dev,'view',{id:d.id})}else openSheet(dev,'pdf',{kind:'mom',a:m.doc.vid,b:m.doc.party})},
};

/* ---------- guide ---------- */
const GUIDE=[
 {t:'Onboard a project',view:'desk',user:'s3',run(){A.onb('',null,UI.devs.desk)},steps:['Fill the name and client, then Next.','Step 3: tap “3 BHK”. Step 4: pick agencies; leave one undecided.','Step 5: the standard drawings are already ticked. Review, then Start project.']},
 {t:'See why a project is stuck',view:'desk',user:'s3',run(){openProj(UI.devs.desk,1,'picture')},steps:['Shah Residence is Stuck: the plumber is undecided, 6 days past its date.','Tap Assign on the blocker and choose an agency. The status and the grid change at once.','Tap any grid cell: set Waiting and name the cause.']},
 {t:'Release a drawing',view:'desk',user:'s5',run(){openDwg(UI.devs.desk,'d3')},steps:['As Amit: Upload PDF and send EL-01 for approval.','Switch “Signed in as” to Pranav: approve it from Today, then release.','Open the WhatsApp view: Jay Electric got the link. Tap it and the desk shows “opened”; three waiting lines are free.']},
 {t:'MOM on site, on the phone',view:'staff',user:'s1',run(){const d=UI.devs.staff;d.signed=true;d.stack=[{s:'mom'}]},steps:['Start a MOM for Shah Residence. Earlier open points come first.','Pick “For” once, type a point, Add. Repeat. Then tap a party to send its PDF.','Try flight mode (top right): points wait on the phone and go out when you switch it back.']},
 {t:'What the agency sees',view:'agency',run(){const d=UI.devs.agency;d.signed=true;d.stack=[{s:'home'}]},steps:['Mahadev Furniture, in Gujarati: its points, new drawings, and “Revert asks”.','Open a drawing and ask a question. Upload the bill Revert asked for.','Globe icon: change the language, or sign out to see the WhatsApp code sign-in.']},
 {t:'What the client sees',view:'client',run(){const d=UI.devs.client;d.signed=true;d.stack=[{s:'home'}]},steps:['Two blocks only: Waiting for you, and Your drawings.','Open the furniture layout: Approve, or ask for a change with a note.','“Open from link” in the top bar shows the same screens in a browser, without installing.']},
 {t:'Bills and money',view:'desk',user:'s1',run(){const d=UI.devs.desk;d.sec='bills';d.btab='review'},steps:['As the owner: review the civil bill, accept it, record a part payment.','“Paid by Revert” on a bill addressed to the client shows as an amount to recover.','Switch to Meera: she sees documents and status, never the amounts.']},
 {t:'The weekly review',view:'desk',user:'s1',run(){UI.devs.desk.sec='review'},steps:['One row per project: status, four counts, blockers.','Open a project from its row. Every figure is counted from records.','Setup › Settings: turn approval off, or change the day limits, and watch the picture follow.']}];
function guideHTML(){return `<aside class="panel" aria-label="Guide"><header><h2>Try these</h2><button type="button" class="xb" data-a="closepanel" aria-label="Close">${ic('x')}</button></header><p class="mu">Everything here runs on one shared set of invented records. An action on one screen shows on the others.</p>
 ${GUIDE.map((g,i)=>`<section class="gd ${UI.guide===i?'on':''}"><div class="gdt"><b>${i+1}. ${g.t}</b>${Bt('Take me there','scen',i,'sm gold')}</div><ol>${g.steps.map(s=>`<li>${s}</li>`).join('')}</ol></section>`).join('')}</aside>`}

/* ---------- the rail: every screen of the chosen view, one tap away ---------- */
const dv=k=>UI.devs[k],dk=()=>{const d=UI.devs.desk;d.signed=true;return d};
const RAIL={
 desk:[['Log in',()=>{UI.devs.desk.signed=false}],['Today',()=>{dk().sec='today'}],['Project picture',()=>openProj(dk(),1,'picture')],['Work · plan and schedule',()=>openProj(dk(),1,'work')],['Onboarding · six steps',()=>A.onb('',null,dk())],
  ['Drawings · approve and release',()=>{const d=dk();d.sec='drawings';d.dtab='awaiting';d.drawer='d6'}],['MOM',()=>{dk().sec='mom'}],['Bills and money',()=>{const d=dk();d.sec='bills';d.btab='all'}],['Review',()=>{dk().sec='review'}],['Setup',()=>{dk().sec='setup'}]],
 staff:[['Sign in',()=>{const d=dv('staff');d.signed=false}],['Today',()=>{const d=dv('staff');d.signed=true;d.stack=[{s:'today'}]}],['Project picture',()=>{const d=dv('staff');d.signed=true;d.ptab='picture';d.stack=[{s:'projects'},{s:'project',id:1}]}],
  ['Work · the living plan',()=>{const d=dv('staff');d.signed=true;d.ptab='work';d.wv='plan';d.stack=[{s:'projects'},{s:'project',id:1}]}],['Drawings',()=>{const d=dv('staff');d.signed=true;d.stack=[{s:'drawings'}]}],
  ['MOM on site',()=>{const d=dv('staff');d.signed=true;d.stack=[{s:'mom'}];A.startmom('1',null,d)}],['Onboarding on the phone',()=>{const d=dv('staff');d.signed=true;d.stack=[{s:'projects'}];A.onb('',null,d)}],['Bills',()=>{const d=dv('staff');d.signed=true;d.stack=[{s:'today'},{s:'bills'}]}],['More · flight mode',()=>{const d=dv('staff');d.signed=true;d.stack=[{s:'today'},{s:'more'}]}]],
 agency:[['Language and WhatsApp code',()=>{const d=dv('agency');d.signed=false;d.si={step:'lang'}}],['Home',()=>{const d=dv('agency');d.signed=true;d.stack=[{s:'home'}]}],['My sites',()=>{const d=dv('agency');d.signed=true;d.stack=[{s:'sites'}]}],
  ['A site · your rooms',()=>{const d=dv('agency');d.signed=true;d.stack=[{s:'sites'},{s:'site',id:agProjects(UI.agency)[0].id}]}],['Drawings',()=>{const d=dv('agency');d.signed=true;d.stack=[{s:'drawings'}]}],['Bills',()=>{const d=dv('agency');d.signed=true;d.stack=[{s:'bills'}]}]],
 client:[['Sign in',()=>{const d=dv('client');UI.linkMode=false;d.signed=false;d.si={step:'lang'}}],['Home',()=>{const d=dv('client');d.signed=true;d.stack=[{s:'home'}]}],['Approve a drawing',()=>{const d=dv('client'),x=DB.drawings.find(q=>q.pid==UI.clientPid&&q.st==='released'&&cur(q).client&&cur(q).client.dec==='pending')||DB.drawings.find(q=>q.pid==UI.clientPid&&q.st==='released'&&cur(q).rc.some(r=>r.to==='client'));d.signed=true;d.stack=[{s:'home'}];if(x)A.cdwg(x.id,null,d)}],
  ['Opened from the link',()=>{const d=dv('client');UI.linkMode=true;d.stack=[{s:'home'}]}]]};
function railHTML(){const v=UI.view;if(v==='all')return `<aside class="rail"><div class="lbl">Try a flow</div>${GUIDE.map((g,i)=>`<button type="button" class="rj" data-a="scen" data-v="${i}"><i>${i+1}</i><span>${g.t}</span></button>`).join('')}<div class="rnote"><b>One shared record set.</b> An action on one phone shows on the others and on WhatsApp.</div></aside>`;
 return `<aside class="rail"><div class="lbl">${{desk:'Revert Desk · browser',staff:'Staff app',agency:'Agency app',client:'Client app'}[v]}</div>${RAIL[v].map((j,i)=>`<button type="button" class="rj" data-a="jump" data-v="${i}" ${UI.jump===i?'aria-current="true"':''}><i>${i+1}</i><span>${j[0]}</span></button>`).join('')}
  <div class="rnote"><b>Invented names and numbers.</b> Everything is clickable; Reset brings the demo back. ${{desk:'The desk follows the Glass theme the back office will run on.',staff:'Staff do everything from the phone that the desk can do.',agency:'Agencies also get all of this on WhatsApp without opening the app.',client:'The client sees two blocks only, in the app or from a link.'}[v]}</div></aside>`}

/* ---------- shell ---------- */
function shellHTML(){const v=UI.view,D=UI.devs,dvw=(id,html)=>`<div class="dv dv-${id}" data-dev="${id}"><div class="dvcap">${{desk:'Revert Desk · browser',staff:'Staff app',agency:'Agency app',client:UI.linkMode?'Client · opened from the link':'Client app',wa:'WhatsApp · what parties receive'}[id]}</div>${html}</div>`;
 const fresh=DB.wa.filter(m=>m.fresh).length,sel=(k,opts,val,label)=>`<label class="tsel"><span>${label}</span><select data-top="${k}">${opts.map(o=>`<option value="${o[0]}" ${String(val)===String(o[0])?'selected':''}>${esc(o[1])}</option>`).join('')}</select></label>`;
 let stage='';
 if(v==='desk')stage=dvw('desk',deskHTML(D.desk));
 if(v==='staff')stage=dvw('staff',staffHTML(D.staff))+dvw('wa',waHTML(D.wa));
 if(v==='agency')stage=dvw('agency',agencyHTML(D.agency))+dvw('wa',waHTML(D.wa));
 if(v==='client')stage=dvw('client',clientHTML(D.client))+dvw('wa',waHTML(D.wa));
 if(v==='all')stage=dvw('staff',staffHTML(D.staff))+dvw('agency',agencyHTML(D.agency))+dvw('client',clientHTML(D.client))+dvw('wa',waHTML(D.wa));
 const ctx=(v==='desk'||v==='staff'||v==='all'?sel('user',DB.staff.filter(u=>['s1','s3','s4','s5'].includes(u.id)).map(u=>[u.id,u.n+' · '+roleLabel(u)]),UI.user,'Signed in as'):'')
  +(v==='agency'||v==='all'?sel('agency',DB.agencies.filter(a=>agProjects(a.id).length).map(a=>[a.id,a.n]),UI.agency,'Agency'):'')
  +(v==='client'||v==='all'?sel('clientPid',DB.projects.filter(p=>p.onb).map(p=>[p.id,p.client.n]),UI.clientPid,'Client'):'')
  +(v==='client'?`<button type="button" class="tbtn" data-a="linkmode" aria-pressed="${UI.linkMode}">${ic('link')}<span>Open from link</span></button>`:'')
  +(v==='staff'||v==='all'?`<button type="button" class="tbtn" data-a="offline" aria-pressed="${UI.offline}">${ic('off')}<span>Flight mode</span></button>`:'');
 return `<div class="top"><div class="topin"><div class="brand">${LOGO}<span>Release 1 preview</span></div>
  <div class="vseg" role="tablist">${[['desk','Desk','grid'],['staff','Staff app','phone'],['agency','Agency app','tool'],['client','Client app','user'],['all','Together','layers']].map(x=>`<button type="button" role="tab" data-a="setview" data-v="${x[0]}" aria-selected="${v===x[0]}">${ic(x[2])}<span>${x[1]}</span></button>`).join('')}</div>
  <div class="tctx">${ctx}</div><div class="tact">${matchMedia('(prefers-reduced-motion: reduce)').matches?`<button type="button" class="tbtn" data-a="motion" aria-pressed="${UI.motion==='on'}" title="This device asks for less motion. Switch the preview’s animations on or off.">${ic('star')}<span>${UI.motion==='on'?'Animations on':'Animations off'}</span></button>`:''}${v==='desk'?`<button type="button" class="tbtn" data-a="wapanel" aria-pressed="${UI.panel==='wa'}">${ic('wa')}<span>WhatsApp</span>${fresh?`<b>${fresh}</b>`:''}</button>`:''}<button type="button" class="tbtn ic" data-a="replay" aria-label="Replay the opening animation" title="Replay the opening animation">${ic('play')}</button>
   <button type="button" class="tbtn" data-a="guide" aria-pressed="${UI.panel==='guide'}">${ic('flag')}<span>Guide</span></button><div class="pals" role="group" aria-label="Accent colour">${[['emerald','#0B7A68'],['indigo','#3F4FD0'],['plum','#8A3FA8']].map(p=>`<button type="button" data-a="pal" data-v="${p[0]}" style="--c:${p[1]}" aria-pressed="${UI.pal===p[0]}" aria-label="${p[0]} accent" title="${p[0]} accent"></button>`).join('')}</div><button type="button" class="tbtn ic" data-a="theme" aria-label="Light or dark" title="Light or dark">${ic(UI.theme==='dark'?'sun':'moon')}</button><button type="button" class="tbtn ic" data-a="reset" aria-label="Reset the demo" title="Reset the demo">${ic('refresh')}</button></div></div></div>
 <div class="work-area">${railHTML()}<div class="stage v-${v}"><div class="stagein">${stage}</div></div></div>
 ${UI.panel==='guide'?guideHTML():''}${UI.panel==='wa'?`<aside class="panel wap"><header><h2 class="serif">WhatsApp</h2><button type="button" class="xb" data-a="closepanel" aria-label="Close">${ic('x')}</button></header><div class="dv dv-wa" data-dev="wa">${waHTML(D.wa)}</div></aside>`:''}
 <div id="toast" aria-live="polite">${UI.toast?`<div class="toast ${UI.toast.k}">${ic(UI.toast.k==='wait'?'alert':'check')}<span>${esc(UI.toast.t)}</span></div>`:''}</div>`}

/* ---------- the session: the preview comes back exactly where it was closed ----------
   Everything a real app would keep is kept: who is signed in, the open screen and tab, scroll, drafts, the outbox,
   the theme. Flutter: a secure token, the route stack and the form drafts in local storage, restored before the first frame. */
const SKEY='rvt_r1_preview_s3',TRANSIENT=['flash','splash','push','party','sh','fh','pt','spT','_k','_n','_sk','toEnd','seen'];
let SCROLL={},BOOT=true;
const mastersSnap=()=>({trades:TRADES.map(t=>Object.assign({},t)),own:ETYPES.filter(e=>e.own).map(e=>({n:e.n,kind:e.kind,tr:e.tr.slice()})),etr:ETYPES.map(e=>e.tr.slice()),dt:DTYPES.map(d=>[d.client,d.appr])});
function mastersApply(m){TRADES.slice(m.trades.length).forEach(t=>delete TX[t.id]);TRADES.length=Math.min(TRADES.length,m.trades.length);m.trades.slice(TRADES.length).forEach(t=>{TRADES.push(t);TX[t.id]=t});
 ETYPES.filter(e=>e.own).forEach(e=>{ETYPES.splice(ETYPES.indexOf(e),1);delete ETX[e.n]});(m.own||[]).forEach(e=>OP.etAdd(e));
 m.etr.forEach((tr,i)=>{if(ETYPES[i])ETYPES[i].tr=tr.slice()});m.dt.forEach((f,i)=>{if(DTYPES[i]){DTYPES[i].client=f[0];DTYPES[i].appr=f[1]}})}
const M0=JSON.stringify(mastersSnap());
function save(){try{document.querySelectorAll('#app [data-sc]').forEach(el=>{const d=el.closest('[data-dev]');SCROLL[(d?d.dataset.dev:'')+':'+el.dataset.sc]=[el.scrollTop,el.scrollLeft]});
  const devs={},ui={};Object.keys(UI.devs).forEach(k=>{const o={};Object.keys(UI.devs[k]).forEach(p=>{if(!TRANSIENT.includes(p))o[p]=UI.devs[k][p]});devs[k]=o});
  Object.keys(UI).forEach(k=>{if(!['devs','toast','focus','restored'].includes(k))ui[k]=UI[k]});
  localStorage.setItem(SKEY,JSON.stringify({v:3,DB,ui,devs,masters:mastersSnap(),sc:SCROLL}))}catch(e){}}
const queueSave=()=>{clearTimeout(queueSave.h);queueSave.h=setTimeout(save,350)};
function restore(){try{const raw=localStorage.getItem(SKEY);if(!raw)return false;const s=JSON.parse(raw);if(!s||s.v!==3||!s.DB||!Array.isArray(s.DB.projects)||!s.devs)return false;
  DB=s.DB;Object.assign(UI,s.ui);Object.keys(UI.devs).forEach(k=>{if(s.devs[k])UI.devs[k]=Object.assign(newDev(k,UI.devs[k].phone),s.devs[k])});mastersApply(s.masters);SCROLL=s.sc||{};
  OBU=Math.max(0,...Object.values(UI.devs).flatMap(d=>d.ob?d.ob.ents.map(e=>e.u||0):[]));UI.toast=null;return true}catch(e){return false}}

/* ---------- motion that needs a script: sliding selectors, tap rings, confetti, count-ups ---------- */
/* the clock the endless animations keep their phase by; a phone stops it while they rest */
let tNow=()=>((performance.now()-T0)/1000).toFixed(2);
const T0=performance.now(),RM=()=>UI.motion!=='on'&&matchMedia('(prefers-reduced-motion: reduce)').matches,SL={};let TAP=null;
/* the opening: the same splash at the size of the whole window, once, before the log-in page */
function intro(){if(RM())return;const old=document.getElementById('intro'),app=document.getElementById('app'),d=document.createElement('div');if(old)old.remove();d.id='intro';d.className='splash big';d.setAttribute('aria-hidden','true');d.innerHTML=splashInner(false);document.body.appendChild(d);
 app.classList.add('intro');UI.devs.desk._k='';clearTimeout(intro.h);intro.h=setTimeout(()=>{d.remove();app.classList.remove('intro')},5400)}
/* one indicator per tab bar, segment and menu; it slides from where it was to where it is now */
function sliders(root){root.querySelectorAll('.tabs,.seg,.vseg,.gn-menu,.pnav').forEach(c=>{const act=c.querySelector(':scope>[aria-selected="true"],:scope>[aria-pressed="true"],:scope>[aria-current]');if(!act)return;
  const d=c.closest('[data-dev]'),first=c.querySelector('[data-a]'),key=(d?d.dataset.dev:'top')+'|'+c.classList[0]+'|'+(first?first.dataset.a+':'+String(first.dataset.v||'').split('=')[0]:'');
  const r={x:act.offsetLeft,y:act.offsetTop,w:act.offsetWidth,h:act.offsetHeight},i=document.createElement('i');i.className='sld';i.style.cssText=`left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px`;c.prepend(i);
  const o=SL[key];SL[key]=r;if(o&&(o.x!==r.x||o.w!==r.w)&&r.w&&!RM())i.animate([{transform:`translate(${o.x-r.x}px,${o.y-r.y}px) scaleX(${o.w/r.w})`},{transform:'none'}],{duration:420,easing:'cubic-bezier(.3,1.35,.5,1)'})})}
function tapRing(){const fx=document.getElementById('fx');if(!TAP||!fx||RM()){TAP=null;return}const i=document.createElement('i');i.className='tapr';i.style.left=TAP.x+'px';i.style.top=TAP.y+'px';fx.appendChild(i);setTimeout(()=>i.remove(),650);TAP=null}
/* a burst of gold dust for the moments that matter, drawn at the screen's own pixel density */
function confetti(rect){const fx=document.getElementById('fx');if(!fx||RM()||!rect.width)return;const dpr=Math.min(3,window.devicePixelRatio||1),c=document.createElement('canvas'),W=rect.width,H=rect.height;c.width=W*dpr;c.height=H*dpr;c.style.cssText=`left:${rect.left}px;top:${rect.top}px;width:${W}px;height:${H}px`;fx.appendChild(c);
 const g=c.getContext('2d'),cols=['#F8D074','#E2A534','#FFF3C9','#EDCB7C'],P=[];g.scale(dpr,dpr);g.globalCompositeOperation='lighter';
 for(let i=0;i<70;i++){const a=Math.random()*6.28,v=1.5+Math.random()*6.5;P.push({x:W/2,y:H*.46,vx:Math.cos(a)*v,vy:Math.sin(a)*v-1.2,r:.8+Math.random()*2.2,ph:Math.random()*6.28,c:cols[i%cols.length],star:i%5===0})}
 const t0=performance.now();(function step(t){const k=(t-t0)/1900;g.clearRect(0,0,W,H);if(k>=1||!c.isConnected){c.remove();return}
  P.forEach(p=>{p.vx*=.965;p.vy=p.vy*.965+.045;p.x+=p.vx;p.y+=p.vy;const tw=.55+.45*Math.sin(p.ph+k*22),al=Math.max(0,1-k*k)*tw;g.globalAlpha=al;g.fillStyle=p.c;g.shadowColor='#E2A534';g.shadowBlur=8;
   if(p.star){const r=p.r*2.6;g.beginPath();g.moveTo(p.x,p.y-r);g.quadraticCurveTo(p.x,p.y,p.x+r,p.y);g.quadraticCurveTo(p.x,p.y,p.x,p.y+r);g.quadraticCurveTo(p.x,p.y,p.x-r,p.y);g.quadraticCurveTo(p.x,p.y,p.x,p.y-r);g.fill()}else{g.beginPath();g.arc(p.x,p.y,p.r,0,6.28);g.fill()}});requestAnimationFrame(step)})(t0)}
function countUp(root){if(RM())return;root.querySelectorAll('.enter [data-cu]').forEach(el=>{const to=+el.dataset.cu;if(!(to>0)||to>999)return;const sc=el.closest('.pscr'),sp=(sc&&sc.querySelector('.splash'))||document.getElementById('intro'),t0=performance.now()+(sp?(sp.classList.contains('quick')?1300:3350):0)+120,d=850;el.textContent='0';
  const step=t=>{const k=Math.max(0,Math.min(1,(t-t0)/d)),e=1-Math.pow(1-k,3);el.textContent=Math.round(to*e);if(k<1&&el.isConnected)requestAnimationFrame(step)};requestAnimationFrame(step)})}
/* a long row of chips (New Project › Site) keeps two lines; "More" takes the last place and lists them all */
function clipChips(root){(root||document).querySelectorAll('.chips.clip2').forEach(box=>{const more=box.querySelector('.more');if(!more)return;
 const kids=[...box.children].filter(c=>c!==more);kids.forEach(c=>c.style.display='');if(!box.offsetParent)return;
 const tops=[...new Set([...box.children].map(c=>c.offsetTop))].sort((a,b)=>a-b);if(tops.length<3)return;
 for(let i=kids.length-1;i>=0&&more.offsetTop>tops[1];i--)kids[i].style.display='none'})}
addEventListener('resize',()=>{clearTimeout(clipChips.t);clipChips.t=setTimeout(()=>clipChips(document),120)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>clipChips(document));
function afterRender(root){sliders(root);countUp(root);tapRing();clipChips(root);
 root.querySelectorAll('.pbody').forEach(b=>{if(b.scrollTop>6)b.closest('.pscr').classList.add('scrolled')});
 Object.values(UI.devs).forEach(d=>{const box=root.querySelector('.dv-'+d.id+' .pscr')||root.querySelector('.dv-'+d.id+' .bw');
  if(d.splash&&d.spT){const el=root.querySelector('.dv-'+d.id+' .splash'),dt=performance.now()-d.spT;if(el&&dt>80&&el.getAnimations)el.getAnimations({subtree:true}).forEach(a=>{try{a.currentTime=(a.currentTime||0)+dt}catch(e){}})}
  if(d.party){d.party=false;if(box)confetti(box.getBoundingClientRect())}});
 queueSave()}
/* what this person may not do: the buttons of those functions are hidden (styles.css, html[data-nacc]) */
function accMark(){let n='';try{n=ACCK.map(x=>x[0]).filter(k=>!can(k)).join(' ')}catch(e){}if(document.documentElement.dataset.nacc!==n)document.documentElement.dataset.nacc=n}
function render(){accMark();({staff:['staff'],agency:['agency'],client:['client'],all:['staff','agency','client']}[UI.view]||[]).forEach(k=>{const d=UI.devs[k];if(!d.seen){d.seen=true;splash(d,UI.restored&&(d.signed||(k==='client'&&UI.linkMode)))}});
 const root=document.getElementById('app'),sc={},key=el=>{const d=el.closest('[data-dev]');return (d?d.dataset.dev:'')+':'+el.dataset.sc};
 root.querySelectorAll('[data-sc]').forEach(el=>{sc[key(el)]=[el.scrollTop,el.scrollLeft]});const ae=document.activeElement,fid=ae&&ae.id,ss=ae&&ae.selectionStart;
 root.style.setProperty('--t',tNow());
 root.innerHTML=shellHTML();
 root.querySelectorAll('[data-sc]').forEach(el=>{const s=sc[key(el)]||(BOOT&&SCROLL[key(el)]);if(s){el.scrollTop=s[0];el.scrollLeft=s[1]}});
 Object.values(UI.devs).forEach(d=>{if(d.toEnd){d.toEnd=false;const b=root.querySelector('.dv-'+d.id+' .pbody');if(b)b.scrollTop=b.scrollHeight}});afterRender(root);
 const want=UI.focus||fid;UI.focus=null;if(want){const el=document.getElementById(want);if(el&&el.tagName!=='SELECT'){el.focus({preventScroll:true});try{el.setSelectionRange(ss==null?99:ss,ss==null?99:ss)}catch(e){}}}}
function boot(){const root=document.getElementById('app'),html=document.documentElement,back=restore();
 html.dataset.rv=UI.theme==='dark'?'dark':'light';html.dataset.pal=UI.pal||'emerald';html.dataset.motion=UI.motion||'';
 if(!document.getElementById('fx')){const f=document.createElement('div');f.id='fx';f.setAttribute('aria-hidden','true');document.body.appendChild(f)}
 const run=(el,fn)=>{fn(el.dataset.v==null?'':el.dataset.v,el,devOf(el));render()};
 root.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el||el.disabled)return;if(el.classList.contains('ovl')&&e.target!==el)return;const fn=A[el.dataset.a];if(!fn)return;
  if(e.clientX||e.clientY)TAP={x:e.clientX,y:e.clientY};
  if(el.dataset.a==='close'&&!RM()){const ov=el.closest('.ovl');if(ov){if(ov.classList.contains('out'))return;ov.classList.add('out');TAP=null;return setTimeout(()=>run(el,fn),170)}}
  run(el,fn)});
 root.addEventListener('input',e=>{const el=e.target,dev=devOf(el);if(el.dataset.m)dev.f[el.dataset.m]=el.value;if(el.dataset.mo&&dev.ob)setPath(dev.ob,el.dataset.mo,el.value);queueSave();if(el.dataset.ri&&!e.isComposing)render()});
 root.addEventListener('change',e=>{const el=e.target,dev=devOf(el);if(el.dataset.top){UI[el.dataset.top]=/^\d+$/.test(el.value)?+el.value:el.value;if(el.dataset.top!=='user'){UI.devs.agency.stack=[{s:'home'}];UI.devs.client.stack=[{s:'home'}]}if(el.dataset.top==='agency')UI.lang.agency=agOf(el.value).lang;return render()}
  if(el.dataset.ui){dev[el.dataset.ui]=el.value;return render()}if(el.dataset.r)render()});
 root.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.tagName==='INPUT'){const id=e.target.id||'';const b=id.endsWith('_m_text')?'addpt':id.endsWith('_aq')?'aask':/_th_/.test(id)?'thsend':id.endsWith('_kq')?'actquick':/_ar_ck_\d+$/.test(id)?'arckadd':null;if(b){const box=e.target.closest('.composer,.qa,.kq,.ckl'),btn=box&&box.querySelector(`[data-a="${b}"]`);if(btn){e.preventDefault();btn.click()}}
   /* Enter on a date typed in the calendar uses it; Enter on what has to change sends it back */
   const own=id.endsWith('_cal_t')?'.calw .use':id.endsWith('_pc_note')?'.ovl [data-a="dochange"]':null,ob=own&&e.target.closest('.dlg')&&e.target.closest('.dlg').querySelector(own);if(ob){e.preventDefault();ob.click()}}
  if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('g[data-a]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
 /* a phone's bar turns to glass once its page is scrolled; on the desk a soft light follows the pointer across a card */
 root.addEventListener('scroll',e=>{const t=e.target;if(t.classList&&t.classList.contains('pbody')){const s=t.closest('.pscr');if(s)s.classList.toggle('scrolled',t.scrollTop>6)}queueSave()},true);
 root.addEventListener('pointermove',e=>{const k=e.target.closest&&e.target.closest('.ink,.card,.todo,.site,.kpi');if(!k||e.pointerType==='touch')return;const r=k.getBoundingClientRect();k.style.setProperty('--mx',Math.round(e.clientX-r.left)+'px');k.style.setProperty('--my',Math.round(e.clientY-r.top)+'px')});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){let ch=false;Object.values(UI.devs).forEach(d=>{if(d.sheet){d.sheet=null;ch=true}});if(UI.panel){UI.panel=null;ch=true}if(ch)render()}});
 window.addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
 if(back){UI.restored=true;if(Object.values(UI.devs).some(d=>d.signed))toast('Welcome back. Everything is where you left it.')}
 if(!back)intro();
 render();BOOT=false}

/* ---------- Home › Action required: the buttons ---------- */
Object.assign(A,{
 actnew(v,el,dev){actForm(dev,null,{list:v==='list',t:(dev.f.kq||'').trim()});dev.f.kq='';openSheet(dev,'act',{});UI.focus=dev.id+(v==='list'?'_ar_ck_0':'_ar_t')},
 actopen(v,el,dev){const x=actOf(v);if(!x)return;openSheet(dev,'actv',{id:x.id})},
 /* only the one who made a card changes it (the server says the same) */
 actedit(v,el,dev){const x=actOf(v);if(!x)return;if(!x.ed)return toast('Only '+actName(x.by,x.byn)+', who made this card, can change it.','wait');actForm(dev,x);openSheet(dev,'act',{id:x.id})},
 /* Keep's "Take a note…": Enter (or Add) puts it on the board at once, for today, for oneself */
 actquick(v,el,dev){const t=(dev.f.kq||'').trim();if(!t)return A.actnew('',el,dev);OP.actSave({t,tx:'',ck:[],due:0,to:UI.user,ty:'todo',col:'',pin:false,link:null});dev.f.kq='';if(dev.f.kf==='gave'||dev.f.kf==='done')dev.f.kf='all';UI.focus=dev.id+'_kq';toast('Added for today. Tap the card to give it a date, a person or a list.')},
 actsave(v,el,dev){const f=dev.f,ck=[];for(let i=0;i<(+f.ar_ckn||0);i++){const t=String(f['ar_ck_'+i]||'').trim();if(t)ck.push({t,on:!!f['ar_ckon_'+i]})}
  const t=String(f.ar_t||'').trim(),tx=String(f.ar_tx||'').trim();if(!t&&!tx&&!ck.length)return toast('Write what needs doing.','wait');
  const due=dueOf(f,'ar_due');if(isNaN(due))return toast(DMYHINT,'wait');
  const x=v?actOf(v):null;let link=null;if(f.ar_lk==='keep')link=x?x.link:null;else if(f.ar_lk){link=actLink(f.ar_lk,f.ar_lid);if(!link)return toast('Choose what it is about, or tap Nothing.','wait')}
  const r=OP.actSave({id:v||'',t,tx,ck,due,to:f.ar_to||UI.user,ty:f.ar_ty||'todo',col:f.ar_col||'',pin:!!f.ar_pin,link});
  if(x&&!!x.pin!==!!f.ar_pin)OP.actPin(r.id,!!f.ar_pin);else if(!x&&f.ar_pin)OP.actPin(r.id,true);
  dev.sheet=null;const other=f.ar_to&&f.ar_to!==UI.user;if(!x&&(dev.f.kf==='done'||(other&&dev.f.kf==='me')||(!other&&dev.f.kf==='gave')))dev.f.kf='all';
  toast(x?'Saved.':other?'Given to '+stf(f.ar_to).n+'. They get a notification on their phone.':'Added.')},
 actdone(v,el,dev){if(!actOf(v))return;dev.f.ad_fb='';dev.f.ad_nx='1';delete dev.f.ad_nx_c;delete dev.f.ad_nx_t;openSheet(dev,'actd',{id:v});UI.focus=dev.id+'_ad_fb'},
 actfin(v,el,dev){OP.actDone(v,String(dev.f.ad_fb||'').trim(),null);dev.sheet=null;toast('Done. It stays under Done for 30 days.')},
 actfinnx(v,el,dev){const nx=dueOf(dev.f,'ad_nx');if(isNaN(nx))return toast(DMYHINT,'wait');OP.actDone(v,String(dev.f.ad_fb||'').trim(),nx);dev.sheet=null;toast('Done. It comes back '+(nx===1?'tomorrow':'on '+fd(nx))+'.')},
 actreopen(v,el,dev){OP.actReopen(v);dev.sheet=null;toast('Open again.')},
 actdel(v,el,dev){if(!dev.f.ar_del){dev.f.ar_del=true;return}OP.actDel(v);dev.sheet=null;toast('Deleted.')},
 actpin(v,el,dev){const x=actOf(v);if(x)OP.actPin(v,!x.pin)},
 actpal(v,el,dev){dev.f.kpal=dev.f.kpal===v?'':v},
 /* one person's whole log (cards for them and by them); empty: back to one's own */
 actp(v,el,dev){dev.f.kp=v||'';dev.f.ksq='';dev.f.kall=false;if(v&&dev.f.kf!=='done')dev.f.kf='log';if(!v&&dev.f.kf==='log')dev.f.kf='all'},
 actcol(v,el,dev){const i=v.lastIndexOf('|');OP.actCol(v.slice(0,i),v.slice(i+1));dev.f.kpal=''},
 actck(v,el,dev){const i=v.lastIndexOf('|'),id=v.slice(0,i),k=+v.slice(i+1),x=actOf(id);if(x&&x.ck[k])OP.actCheck(id,k,!x.ck[k].on)},
 actall(v,el,dev){if(dev.phone)dev.stack.push({s:'acts'});else dev.f.kall=!dev.f.kall},
 /* what a card is about: its screen here; in the back office on the desk when there is no screen for it */
 actlink(v,el,dev){const x=actOf(v),l=x&&x.link;if(!l)return;dev.sheet=null;
  if(l.k==='drawing'&&dOf(l.id))return openDwg(dev,l.id);
  if(['project','task','client'].includes(l.k)&&l.pid&&pOf(l.pid))return openProj(dev,l.pid,l.k==='client'?'client':l.k==='task'?'tasks':'picture');
  if(l.k==='agency'&&!dev.phone&&canSec('setup')){dev.sec='setup';dev.stab='agencies';return}
  if(!dev.phone&&l.url){window.open(l.url,'_blank','noopener');return}
  toast('Open it on the desk.','wait')},
 arckadd(v,el,dev){const i=+dev.f.ar_ckn||0;dev.f['ar_ck_'+i]='';dev.f['ar_ckon_'+i]=false;dev.f.ar_ckn=i+1;UI.focus=dev.id+'_ar_ck_'+i},
 arckdel(v,el,dev){const f=dev.f,n=+f.ar_ckn||0,k=+v;for(let i=k;i<n-1;i++){f['ar_ck_'+i]=f['ar_ck_'+(i+1)];f['ar_ckon_'+i]=f['ar_ckon_'+(i+1)]}delete f['ar_ck_'+(n-1)];delete f['ar_ckon_'+(n-1)];f.ar_ckn=Math.max(0,n-1)},
});
/* choosing another kind of "About" clears the record chosen for the previous kind */
{const set0=A.set;A.set=function(v,el,dev){const r=set0.apply(A,arguments);if(String(v).startsWith('ar_lk='))dev.f.ar_lid='';return r}}

/* ---- mobile.js ---- */
/* The adapter between the approved screens, the back end and the phone.
   - One snapshot per role fills DB; the project picture and Today come ready-made from the server.
   - Every operation runs on the screen first, exactly as in the preview, and is then sent. Without
     network it waits in an outbox kept on the phone and goes out, in order, when the network is back.
   - The app comes back where it was closed: screen, tab, scroll, drafts, and what is waiting to go.
   - What only a phone can do (camera, fingerprint, a drawing full screen) is asked of the app itself
     through /local/…, a small server inside the app. The sign-in token never reaches this code. */
const APP={s:null,role:null,ids:{},queue:[],busy:false,depth:0,img:{},timer:null,saved:null,at:0,devices:null,otp:null};
const EMPTY_PIC={status:'ok',progress:{ag:[0,0],dr:[0,0],wk:[0,0,0,0],pt:[0,0,0,0]},week:{rel:0,started:0,done:0,closed:0},blockers:[],next:{revert:[],agencies:[],client:[]},noDwg:[]};
const LOCAL0=9e6,localSeq=()=>({lid:LOCAL0,did:LOCAL0,ptid:LOCAL0,bid:LOCAL0,vid:LOCAL0,pid:LOCAL0,q:LOCAL0});
const API='/api/rvt/v1',SNAP={staff:'/staff/snapshot',agency:'/agency/snapshot',client:'/client/snapshot'};
const num=v=>String(v==null?'':v).replace(/\D/g,'');

/* ---------- talking to the phone and to the server ---------- */
class Refused extends Error{constructor(status,body){super(((body||{}).error||{}).message||'Something went wrong.');this.status=status;this.code=((body||{}).error||{}).code||'';this.body=body||{}}}
/* ``tag``: the mark of the copy the app holds. The server then answers "the same" with nothing else,
   and the answer comes back as {__same:true}. A fresh answer carries its own mark as __etag. */
async function ask(url,method,body,again,tag){let r;const head=body===undefined?{}:{'Content-Type':'application/json'};
 if(WEB&&WEB.access&&url.indexOf('/api/')===0)head.Authorization='Bearer '+WEB.access;
 if(tag)head['If-None-Match']=tag;
 try{r=await fetch(url,{method:method||'GET',headers:head,body:body===undefined?undefined:JSON.stringify(body)})}
 catch(e){throw new Refused(503,{error:{code:'OFFLINE',message:'No connection.'}})}
 if(r.status===401&&WEB&&!again){await webEnter();return ask(url,method,body,true,tag)}
 if(r.status===304)return {__same:true};
 let j=null;try{j=await r.json()}catch(e){}
 if(!r.ok)throw new Refused(r.status,j);
 const mark=r.headers.get('ETag');if(mark&&j&&typeof j==='object')Object.defineProperty(j,'__etag',{value:mark});return j}
const local=(name,body,method)=>WEB?webLocal(name,body):ask('/local/'+name,method||(body===undefined?'GET':'POST'),body);
const api=(method,path,body)=>ask(API+path,method,body);
const keep=(key,value)=>WEB?wset(key,value):fetch('/local/store/'+key,{method:'PUT',body:JSON.stringify(value)}).catch(()=>{});
const kept=async key=>{if(WEB)return wget(key);try{const r=await fetch('/local/store/'+key);const j=r.ok?await r.json():null;return j&&!j.empty?j:null}catch(e){return null}};
const forget=key=>WEB?wset(key,null):fetch('/local/store/'+key,{method:'DELETE'}).catch(()=>{});

/* ---------- the same screens in a browser, from the link a client was sent ----------
   No app, no sign-in: the page was served with the link's token, exchanges it for a session of one
   project, and keeps that session in memory only. What the phone's shell does is done here by the
   browser itself, or left out (camera, lock, PDF viewer: the drawing opens from its own link). */
const WEB=typeof window.RVT_LINK==='string'&&window.RVT_LINK?{token:window.RVT_LINK,access:null,me:null,blobs:{}}:null;
const wget=k=>{try{return JSON.parse(localStorage.getItem('rvt_c_'+k))}catch(e){return null}};
const wset=(k,v)=>{try{v==null?localStorage.removeItem('rvt_c_'+k):localStorage.setItem('rvt_c_'+k,JSON.stringify(v))}catch(e){}};
const WEBPREFS={theme:'light',lock:false,lockAfter:0,textSize:'normal',haptics:false,pal:'emerald'};
async function webEnter(){let d=wget('device');if(!d){d='web-'+Date.now().toString(36)+Math.random().toString(36).slice(2,10);wset('device',d)}
 let r;try{r=await fetch(API+'/auth/link',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({token:WEB.token,device:{uid:d,name:'Browser',platform:'web',app_version:'web'}})})}
 catch(e){throw new Refused(503,{error:{code:'OFFLINE',message:'No connection.'}})}
 let j=null;try{j=await r.json()}catch(e){}if(!r.ok)throw new Refused(r.status,j);WEB.access=j.access_token;WEB.me=j.me}
async function webLocal(name,b){b=b||{};const prefs=()=>Object.assign({},WEBPREFS,wget('prefs')||{});
 if(name==='session'){let dead='';try{await webEnter();wset('me',WEB.me)}catch(e){if(e.code==='OFFLINE')WEB.me=wget('me');else dead=e.message}
  return {signed:!!WEB.me,me:WEB.me,dead,base:location.origin,defaultBase:location.origin,version:'',build:'',insets:{top:10,bottom:0},prefs:prefs(),bio:{available:false}}}
 if(name==='prefs'){if(b.lock)throw new Refused(422,{error:{code:'NO_LOCK',message:'The lock is part of the app.'}});const p=Object.assign(prefs(),b);wset('prefs',p);return p}
 if(name==='me'){if(b.me)wset('me',b.me);return {ok:true}}
 return {ok:true}}
/* pictures need the session: they are fetched with it and shown from memory */
function hydrate(){document.querySelectorAll('[data-asrc]').forEach(el=>{const u=el.dataset.asrc;el.removeAttribute('data-asrc');
 (WEB.blobs[u]||(WEB.blobs[u]=fetch(u,{headers:{Authorization:'Bearer '+WEB.access}}).then(r=>r.ok?r.blob():Promise.reject(new Error('gone'))).then(b=>URL.createObjectURL(b))))
  .then(o=>{if(el.tagName==='IMG')el.src=o;else el.style.backgroundImage='url('+o+')'}).catch(()=>{delete WEB.blobs[u]})})}
if(WEB){document.documentElement.classList.add('web');const render0=render;render=function(){render0();hydrate()}}
const haptic=kind=>{if(!WEB&&APP.s&&APP.s.prefs.haptics)fetch('/local/haptic',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind:kind||''})}).catch(()=>{})};
const myDev=()=>UI.devs[APP.role||'auth'];
const L=()=>APP.role==='staff'?'en':(UI.lang[APP.role==='client'?'client':'agency']||'en');

/* ---------- words the app adds (en · gu · hi). Gujarati and Hindi need a native check. ---------- */
Object.assign(STR,{
 staffin:{en:'Revert staff? Log in here',gu:'Revert સ્ટાફ? અહીં લોગ ઇન કરો',hi:'Revert स्टाफ़? यहाँ लॉग इन करें'},
 custin:{en:'Agency or client? Use your mobile number',gu:'એજન્સી કે ક્લાયન્ટ? મોબાઇલ નંબર વાપરો',hi:'एजेंसी या क्लाइंट? मोबाइल नंबर इस्तेमाल करें'},
 codehint:{en:'The code arrives on WhatsApp. It is valid for 10 minutes.',gu:'કોડ WhatsApp પર આવશે. 10 મિનિટ માટે માન્ય.',hi:'कोड WhatsApp पर आएगा। 10 मिनट के लिए मान्य।'},
 again2:{en:'Send again',gu:'ફરી મોકલો',hi:'फिर भेजें'},changenum:{en:'Change number',gu:'નંબર બદલો',hi:'नंबर बदलें'},
 profile:{en:'Profile and settings',gu:'પ્રોફાઇલ અને સેટિંગ્સ',hi:'प्रोफ़ाइल और सेटिंग्स'},
 notif:{en:'Notifications',gu:'સૂચનાઓ',hi:'सूचनाएँ'},n_dr:{en:'Drawings',gu:'ડ્રોઇંગ',hi:'ड्रॉइंग'},n_dr2:{en:'A drawing is released, approved or asked about',gu:'ડ્રોઇંગ રિલીઝ થાય, મંજૂર થાય કે પ્રશ્ન આવે',hi:'ड्रॉइंग रिलीज़ हो, मंज़ूर हो या सवाल आए'},
 n_pt:{en:'Points and site visits',gu:'મુદ્દા અને સાઇટ મુલાકાત',hi:'बिंदु और साइट विज़िट'},n_pt2:{en:'A point is written for you or confirmed',gu:'તમારા માટે મુદ્દો લખાય કે કન્ફર્મ થાય',hi:'आपके लिए बिंदु लिखा जाए या पुष्टि हो'},
 n_bl:{en:'Bills',gu:'બિલ',hi:'बिल'},n_bl2:{en:'A bill is asked, returned, accepted or paid',gu:'બિલ માંગવામાં આવે, પરત થાય, સ્વીકારાય કે ચૂકવાય',hi:'बिल माँगा जाए, लौटे, स्वीकार हो या भुगतान हो'},
 n_rm:{en:'Reminders',gu:'રિમાઇન્ડર',hi:'रिमाइंडर'},n_rm2:{en:'Revert reminds you of one item',gu:'Revert કોઈ એક બાબત યાદ અપાવે',hi:'Revert किसी एक बात की याद दिलाए'},
 privacy:{en:'Privacy policy',gu:'ગોપનીયતા નીતિ',hi:'गोपनीयता नीति'},privacy2:{en:'What the app keeps, and how to have it deleted',gu:'એપ શું રાખે છે અને તે કેવી રીતે કાઢી શકાય',hi:'ऐप क्या रखता है और उसे कैसे हटवाएँ'},
 n_test:{en:'Send a test notification',gu:'ટેસ્ટ સૂચના મોકલો',hi:'टेस्ट सूचना भेजें'},n_test2:{en:'Checks that this phone gets Revert’s notifications',gu:'આ ફોન પર Revertની સૂચનાઓ આવે છે કે નહીં તે જુએ છે',hi:'देखता है कि इस फ़ोन पर Revert की सूचनाएँ आती हैं'},n_sent:{en:'Sent. It arrives on this phone in a few seconds.',gu:'મોકલી. થોડી સેકન્ડમાં આ ફોન પર આવશે.',hi:'भेज दी। कुछ सेकंड में इस फ़ोन पर आएगी।'},
 lock:{en:'App lock',gu:'એપ લોક',hi:'ऐप लॉक'},lock1:{en:'Unlock with fingerprint or face',gu:'ફિંગરપ્રિન્ટ કે ચહેરાથી ખોલો',hi:'फ़िंगरप्रिंट या चेहरे से खोलें'},lock2:{en:'The app asks before it opens. Your phone’s own lock is used.',gu:'એપ ખૂલતાં પહેલાં પૂછશે. ફોનનું પોતાનું લોક વપરાય છે.',hi:'ऐप खुलने से पहले पूछेगा। फ़ोन का अपना लॉक इस्तेमाल होता है।'},
 lockafter:{en:'Ask again',gu:'ફરી પૂછો',hi:'फिर पूछें'},la0:{en:'At once',gu:'તરત',hi:'तुरंत'},la60:{en:'After 1 min',gu:'1 મિનિટ પછી',hi:'1 मिनट बाद'},la300:{en:'After 5 min',gu:'5 મિનિટ પછી',hi:'5 मिनट बाद'},
 look:{en:'Appearance',gu:'દેખાવ',hi:'दिखावट'},light:{en:'Light',gu:'લાઇટ',hi:'लाइट'},dark:{en:'Dark',gu:'ડાર્ક',hi:'डार्क'},tsize:{en:'Text size',gu:'અક્ષરનું કદ',hi:'अक्षर का आकार'},tnormal:{en:'Normal',gu:'સામાન્ય',hi:'सामान्य'},tlarge:{en:'Large',gu:'મોટું',hi:'बड़ा'},
 vib:{en:'Vibrate on a tap',gu:'ટચ પર વાઇબ્રેશન',hi:'टैप पर कंपन'},vib2:{en:'A light tick when a button is pressed',gu:'બટન દબાવતાં હળવું વાઇબ્રેશન',hi:'बटन दबाने पर हल्का कंपन'},
 onphone:{en:'On this phone',gu:'આ ફોન પર',hi:'इस फ़ोन पर'},waiting:{en:'Waiting to go',gu:'મોકલવાનું બાકી',hi:'भेजना बाकी'},waiting0:{en:'Everything is sent',gu:'બધું મોકલાઈ ગયું છે',hi:'सब कुछ भेज दिया गया है'},sendnow:{en:'Send now',gu:'હમણાં મોકલો',hi:'अभी भेजें'},
 refresh:{en:'Refresh now',gu:'હમણાં તાજું કરો',hi:'अभी ताज़ा करें'},refresh2:{en:'Read everything again from Revert',gu:'Revert માંથી બધું ફરી વાંચો',hi:'Revert से सब कुछ फिर पढ़ें'},
 clear:{en:'Clear what is kept on this phone',gu:'આ ફોન પર સાચવેલું સાફ કરો',hi:'इस फ़ोन पर सहेजा हुआ साफ़ करें'},clear2:{en:'Drafts and the saved copy. Nothing is removed at Revert.',gu:'ડ્રાફ્ટ અને સાચવેલી નકલ. Revert પર કંઈ દૂર થતું નથી.',hi:'ड्राफ़्ट और सहेजी प्रति। Revert पर कुछ नहीं हटता।'},
 devices:{en:'Signed-in devices',gu:'સાઇન-ઇન થયેલાં ડિવાઇસ',hi:'साइन-इन किए हुए डिवाइस'},thisdev:{en:'this phone',gu:'આ ફોન',hi:'यह फ़ोन'},
 account:{en:'Account',gu:'એકાઉન્ટ',hi:'खाता'},chpw:{en:'Change password',gu:'પાસવર્ડ બદલો',hi:'पासवर्ड बदलें'},about:{en:'About',gu:'વિશે',hi:'जानकारी'},version:{en:'Version',gu:'વર્ઝન',hi:'संस्करण'},server:{en:'Server',gu:'સર્વર',hi:'सर्वर'},
 offline:{en:'No network. What you write is kept on this phone and goes out when the network is back.',gu:'નેટવર્ક નથી. તમે જે લખો તે આ ફોન પર સચવાય છે અને નેટવર્ક આવતાં મોકલાશે.',hi:'नेटवर्क नहीं है। आप जो लिखते हैं वह इस फ़ोन पर सुरक्षित है और नेटवर्क आते ही जाएगा।'},
 camera:{en:'Camera',gu:'કેમેરા',hi:'कैमरा'},gallery:{en:'Gallery',gu:'ગેલેરી',hi:'गैलरी'},addphoto:{en:'Add a photo',gu:'ફોટો ઉમેરો',hi:'फ़ोटो जोड़ें'},zoom:{en:'Open full screen',gu:'પૂરા સ્ક્રીન પર ખોલો',hi:'पूरी स्क्रीन पर खोलें'},
 aphoto:{en:'Photo',gu:'ફોટો',hi:'फ़ोटो'},shut:{en:'Close',gu:'બંધ કરો',hi:'बंद करें'},
 q_sent:{en:'Question sent to Revert.',gu:'પ્રશ્ન Revert ને મોકલાયો.',hi:'सवाल Revert को भेजा गया।'},b_sent:{en:'Bill sent to Revert.',gu:'બિલ Revert ને મોકલાયું.',hi:'बिल Revert को भेजा गया।'},
 c_ok:{en:'Approved. Recorded with your name, the date and the time.',gu:'મંજૂર. તમારા નામ, તારીખ અને સમય સાથે નોંધાયું.',hi:'मंज़ूर। आपके नाम, तारीख और समय के साथ दर्ज हुआ।'},
 c_chg:{en:'Sent to Revert. A new revision will follow.',gu:'Revert ને મોકલાયું. નવું રિવિઝન આવશે.',hi:'Revert को भेजा गया। नया रिविज़न आएगा।'},c_dn:{en:'Marked done.',gu:'પૂર્ણ તરીકે નોંધાયું.',hi:'पूरा दर्ज हुआ।'},
 yoursites:{en:'Your sites',gu:'તમારી સાઇટ',hi:'आपकी साइट'},
 addmedia:{en:'Add a photo or video',gu:'ફોટો કે વીડિયો ઉમેરો',hi:'फ़ोटो या वीडियो जोड़ें'},upload:{en:'Upload',gu:'અપલોડ કરો',hi:'अपलोड करें'},camhint:{en:'Tap for a photo, hold for a video',gu:'ફોટો માટે દબાવો, વીડિયો માટે દબાવી રાખો',hi:'फ़ोटो के लिए दबाएँ, वीडियो के लिए दबाए रखें'},
 vidbig:{en:'That video is still larger than 30 MB. Record a shorter one.',gu:'વીડિયો હજુ 30 MB થી મોટો છે. નાનો વીડિયો રેકોર્ડ કરો.',hi:'वीडियो अभी भी 30 MB से बड़ा है। छोटा वीडियो रिकॉर्ड करें।'},
 vidplay:{en:'Video: play',gu:'વીડિયો: ચલાવો',hi:'वीडियो: चलाएँ'}});
const T=k=>tr(k,L());

/* ---------- one snapshot fills everything ---------- */
function setMasters(m){if(!m)return;const fill=(a,b)=>{a.length=0;(b||[]).forEach(x=>a.push(x))},clear=o=>Object.keys(o).forEach(k=>delete o[k]);APP.masters=m;
 fill(TRADES,m.trades);clear(TX);TRADES.forEach(t=>TX[t.id]=t);fill(ETYPES,m.etypes);clear(ETX);ETYPES.forEach(e=>ETX[e.n]=e);
 fill(PRESETS,m.presets);fill(EXTRAS,m.extras);fill(DEFAULT_TRADES,m.default_trades);fill(DTYPES,m.dtypes);clear(PH);Object.assign(PH,m.phases||{});
 if(m.templates){clear(TPL);Object.assign(TPL,m.templates)}}
function setDay(iso){const [y,mo,d]=iso.split('-').map(Number);BASE=Date.UTC(y,mo-1,d);
 const t=new Date(),h=t.getHours();NOW=((h%12)||12)+':'+String(t.getMinutes()).padStart(2,'0')+(h<12?' am':' pm')}
const setFeatures=()=>{document.documentElement.dataset.nof=Object.keys(DB.features||{}).filter(k=>!DB.features[k]).join(' ')};
function applySnapshot(s){setMasters(s.masters);setDay(s.today_date);
 const seq=DB&&DB.seq&&DB.seq.ptid>=LOCAL0?DB.seq:localSeq();
 DB=Object.assign(seed(),{seq,set:s.set,staff:s.staff,agencies:s.agencies,projects:s.projects,drawings:s.drawings,visits:s.visits,points:s.points,bills:s.bills,wa:s.wa||[],notes:s.notes||[],
  features:s.features,mytasks:s.mytasks||[],today:s.today||[],company:s.company,prefix:'',admin:false,today_date:s.today_date,role:s.role||'staff',acts:s.acts||[]});
 DB.projects.forEach(p=>{if(p.pic)p.pic.noDwg=(p.pic.noDwg||[]).map(x=>p.lines.find(l=>l.id===x.id)).filter(Boolean)});
 if(s.me_info){APP.s.me=s.me_info;local('me',{me:s.me_info}).catch(()=>{})}
 bind(s);setFeatures();markQueue()}
/* the copy kept on the phone: what the app shows before, or without, the server */
function useKept(k){if(!k||!k.DB||!k.DB.today_date||!k.masters)return false;DB=k.DB;APP.queue=k.queue||[];APP.ids=k.ids||{};setMasters(k.masters);setDay(DB.today_date);bind({});setFeatures();if(APP.queue.length)APP.held=true;markQueue();return true}
/* what has not gone yet shows on the point itself and in the visit's pill */
function markQueue(){const waiting=new Set(APP.queue.filter(o=>o.tmp).map(o=>o.tmp));
 (DB.points||[]).forEach(x=>{x.pending=UI.offline&&waiting.has(x.id)});
 UI.outbox=UI.offline?APP.queue.filter(o=>!(o.tmp&&String(o.tmp).indexOf('pt')===0)):[];
 if(UI.offline||APP.queue.length)document.documentElement.dataset.off='1';else delete document.documentElement.dataset.off}
function bind(s){const me=APP.s.me||{};
 if(APP.role==='staff')UI.user=s.me||('s'+me.id);
 if(APP.role==='agency'){UI.agency=s.me||(DB.agencies[0]||{}).id;UI.lang.agency=(me.prefs||{}).lang||s.lang||'gu'}
 if(APP.role==='client'){if(!DB.projects.some(p=>p.id===UI.clientPid))UI.clientPid=s.clientPid||(DB.projects[0]||{}).id;UI.lang.client=(me.prefs||{}).lang||s.lang||'en'}}
picture=function(p){return p.pic||EMPTY_PIC};
todayFor=function(){return (DB.today||[]).map(n=>Object.assign({p:pOf(n.pid)},n)).filter(n=>n.p)};
canSee=function(){return true};
const agProjects0=agProjects;agProjects=function(a){return APP.role==='agency'?DB.projects:agProjects0(a)};
notify=function(){};pushStaff=function(){};

/* what is on the screen is also what is kept: the phone opens on it without network */
const stash=()=>{clearTimeout(stash.h);stash.h=setTimeout(()=>{if(APP.role&&DB.today_date)keep('data_'+APP.role,{DB,queue:APP.queue,ids:APP.ids,masters:APP.masters})},500)};
/* ``force`` after anything was sent or refused: the screen may hold a change the server did not take,
   and only a full answer puts it right. A passive refresh (coming back to the app) asks "the same?" first. */
async function load(force){const tag=!force&&APP.etag&&APP.etagFor===APP.role&&DB.today_date?APP.etag:null;
 const s=await ask(API+SNAP[APP.role],'GET',undefined,false,tag);
 if(s&&s.__same){APP.at=Date.now();setOffline(false);return false}
 APP.etag=(s&&s.__etag)||null;APP.etagFor=APP.role;applySnapshot(s);APP.at=Date.now();setOffline(false);stash();return true}
/* a quiet reading (the live line, coming back to the app) redraws only when something changed, and never under a
   person's fingers while they type: the new data is in place and shows with their next tap */
const typing=()=>{const a=document.activeElement;return !!(a&&/^(INPUT|TEXTAREA)$/.test(a.tagName))};
async function reload(quiet,force){const was=!!UI.offline;
 try{const changed=await load(force);if(quiet&&!changed&&was===!!UI.offline)return;if(quiet&&typing()){APP.stale=true;return}render()}
 catch(e){if(e.code==='OFFLINE')setOffline(true);else if(e.status===401)return signedOut();else if(!quiet)toast(e.message,'bad');if(!quiet||was!==!!UI.offline)render()}}
function setOffline(v){v=!!v;if(!!UI.offline===v)return;UI.offline=v;clearInterval(APP.timer);if(v){APP.timer=setInterval(pump,12000);if(APP.queue.length)APP.held=true}markQueue()}

/* ---------- the outbox: in order, one at a time; kept on the phone until it has gone ---------- */
const mapIds=v=>typeof v==='string'?(APP.ids[v]||v):Array.isArray(v)?v.map(mapIds):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([k,x])=>[k,mapIds(x)])):v;
function remapUI(){const d=myDev();['drawer','vid'].forEach(k=>{if(APP.ids[d[k]])d[k]=APP.ids[d[k]]});
 if(d.ob&&d.ob.tr)Object.keys(d.ob.tr).forEach(k=>{const n=APP.ids[k];if(n&&n!==k&&!d.ob.tr[n]){d.ob.tr[n]=d.ob.tr[k];delete d.ob.tr[k]}});(d.stack||[]).forEach(x=>{if(APP.ids[x.id])x.id=APP.ids[x.id]});if(d.sheet)Object.keys(d.sheet).forEach(k=>{if(APP.ids[d.sheet[k]])d.sheet[k]=APP.ids[d.sheet[k]]})}
function send(method,path,body,tmp){APP.queue.push({m:method,p:path,b:body,tmp});markQueue();stash();pump()}
const sync=(name,args,tmp)=>send('POST','/staff/op',{name,args},tmp);
async function pump(){if(APP.busy||!APP.role)return;if(!APP.queue.length){if(UI.offline)reload(true);return}
 APP.busy=true;document.documentElement.dataset.sync='1';let failed=null,sent=0;
 while(APP.queue.length){const o=APP.queue[0];
  try{const r=await api(o.m,mapIds(o.p),await withMedia(mapIds(o.b)));if(o.tmp&&r&&r.id)APP.ids[o.tmp]=r.id;APP.queue.shift();sent++;videoMarks(o.b).forEach(id=>local('video/sent',{id}).catch(()=>{}))}
  catch(e){if(e.code==='OFFLINE'){setOffline(true);break}if(e.status===401){APP.busy=false;return signedOut()}failed=e;APP.queue.length=0}}
 const offline=UI.offline&&APP.queue.length;
 if(!offline){try{await load(true);remapUI()}catch(e){if(e.code==='OFFLINE')setOffline(true);else failed=failed||e}}
 APP.busy=false;delete document.documentElement.dataset.sync;if(offline)APP.held=true;markQueue();stash();
 if(failed)toast(failed.message,'bad');else if(sent&&!offline&&APP.held){APP.held=false;toast(`Back online · ${plural(sent,'change')} sent.`)}
 if(APP.queue.length&&!UI.offline)return pump();render()}
function wrapOP(name,fn){const orig=OP[name];if(!orig)return;OP[name]=function(){APP.depth++;let r;try{r=orig.apply(OP,arguments)}finally{APP.depth--}if(!APP.depth)fn.apply(null,[r].concat(Array.prototype.slice.call(arguments)));return r}}
const wrapA=(name,after)=>{const o=A[name];A[name]=function(v,el,dev){const r=o.apply(A,arguments);after(v,el,dev);return r}};
const uid=()=>'m'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const takeImg=(...keys)=>{for(const k of keys){const g=APP.img[k];if(g){delete APP.img[k];return g.video?{__video:g.video,thumb:g.thumb||'',before:g.before||0}:g.b64}}return ''};
/* a video is made smaller on the phone in the background, as WhatsApp does: the request carries a mark of it,
   and the smaller file takes the mark's place only when it goes, so nothing on the screen waits for it */
const videoMarks=v=>!v||typeof v!=='object'?[]:v.__video?[v.__video]:Object.values(v).flatMap(videoMarks);
async function withMedia(v){if(!v||typeof v!=='object')return v;
 if(Array.isArray(v))return Promise.all(v.map(withMedia));const o={};
 for(const k of Object.keys(v)){const x=v[k];
  if(x&&typeof x==='object'&&x.__video){const r=await local('video/done',{id:x.__video});if(r.size>30e6)throw new Error(T('vidbig'));
   /* the video, its first frame (shown before it plays, as on WhatsApp) and the size it had before */
   o[k]=await (await fetch(r.blob+'?b64=1')).text();o[k+'_poster']=x.thumb?await (await fetch(x.thumb+'?b64=1')).text():'';o[k+'_orig']=x.before||r.before||0}
  else o[k]=await withMedia(x)}
 return o}

/* staff: the same operations as the desk */
wrapOP('setLine',(r,p,l,st,x)=>sync('set_line',Object.assign({line:l.id,state:st,cause:(x||{}).cause||'',ref:(x||{}).ref||'',note:(x||{}).note||'',agency:l.ag||''},x&&x.ph!==undefined?{phase:x.ph||''}:{})));
wrapOP('assign',(r,p,t,ag,by)=>sync('assign',{project:p.id,trade:t,agency:ag||'',by:by==null||isNaN(by)?7:by}));
wrapOP('sendForApproval',(r,d,note)=>{const f=APP.pdf;APP.pdf=null;sync('send_for_approval',{drawing:d.id,note:note||'',file:f?f.b64:'',name:f?f.name:''})});
wrapOP('approve',(r,d)=>sync('approve',{drawing:d.id}));
wrapOP('sendBack',(r,d,note)=>sync('send_back',{drawing:d.id,note:note||''}));
wrapOP('release',(r,d,to)=>sync('release',{drawing:d.id,to}));
wrapOP('answer',(r,d,qid,text)=>sync('answer',{question:qid,text}));
wrapOP('remind',(r,to,pid,text)=>sync('remind',{to,project:pid,text}));
wrapOP('confirmPoint',(r,x)=>sync('confirm_point',{point:x.id}));
wrapOP('reopenPoint',(r,x)=>sync('reopen_point',{point:x.id}));
wrapOP('access',(r,u,k,on)=>sync('access',{user:u.id,key:k,on:!!on}));
/* the check of a point an agency marked done, and a line of the office in a thread about a drawing */
wrapOP('solvePoint',(r,x)=>sync('solve_point',{point:x.id}));
wrapOP('changePoint',(r,x,note)=>sync('change_point',{point:x.id,note:note||''}));
wrapOP('say',(r,d,by,text)=>sync('say',{drawing:d.id,to:by,text},d.q[d.q.length-1].id));
/* the conversation on a point (30 Nov 2026): the office through its operation, the agency through its own route */
wrapOP('pointSay',(m,x,o)=>{const body={text:o.text||'',kind:o.k,secs:o.secs||0,file:o.k==='photo'||o.k==='video'?takeImg('pm_photo'):o.k==='voice'?o.voice.b64:'',mime:o.k==='voice'?o.voice.mime:o.k==='photo'?'image/jpeg':o.k==='video'?'video/mp4':''};
 if(APP.role==='agency')send('POST','/agency/points/'+num(x.id)+'/say',body);else sync('point_say',Object.assign({point:x.id},body))});
pmUrl=function(m,size){if(size==='poster'){if(m.thumb)return m.thumb;const pid=num(m.id);return m.poster&&pid&&pid.length<12?`${API}/files/pmsg/${pid}?poster=1`:''}if(m.url)return m.url;if(m.file===false)return '';const id=num(m.id);if(!id||id.length>=12)return '';return `${API}/files/pmsg/${id}${size?'?size='+size:''}`};
/* a trade added from the trades step of the wizard */
const addtrade0=A.doaddtrade;A.doaddtrade=function(v,el,dev){const f=dev.f,a={name:(f.nt_n||'').trim(),gu:f.nt_gu||'',hi:f.nt_hi||''},n=TRADES.length;addtrade0.apply(A,arguments);if(TRADES.length>n)sync('add_trade',a,TRADES[TRADES.length-1].id)};
/* New Project › Site (15 Dec 2026): a room or zone type typed there is saved for every project */
wrapOP('etAdd',(t,o)=>sync('etype_add',{name:o.n,kind:o.kind||'any',trades:o.tr||[]}));
wrapOP('addPhase',(ph,t,n)=>sync('add_phase',{trade:t,name:n}));
wrapOP('delPhase',(r,t,id)=>sync('del_phase',{phase:id}));
wrapOP('complete',(r,p,on)=>sync('complete',{project:p.id,on:!!on}));
/* Home › Action required (4 Dec 2026): each card is an activity on the server; a new card's id follows the server's */
wrapOP('actSave',(x,o)=>sync('act_save',{id:o.id||'',t:o.t,tx:o.tx,ck:o.ck,due:o.due,to:o.to,ty:o.ty,col:o.col,pin:!!o.pin,link:o.link?{k:o.link.k,id:o.link.id}:null},x.id));
wrapOP('actDone',(x,id,fb,nx)=>sync('act_done',{id,fb:fb||'',nx:nx==null?null:nx}));
wrapOP('actReopen',(x,id)=>sync('act_reopen',{id}));
wrapOP('actDel',(r,id)=>sync('act_delete',{id}));
wrapOP('actPin',(x,id,on)=>sync('act_pin',{id,on:!!on}));
wrapOP('actCol',(x,id,col)=>sync('act_colour',{id,col:col||''}));
wrapOP('actCheck',(x,id,i,on)=>sync('act_check',{id,i,on:!!on}));
wrapOP('agencyDone',(r,x,note)=>send('POST','/agency/points/'+num(x.id)+'/done',{note:note||'',photo:takeImg('ad_photo')}));
wrapOP('seenNotes',()=>send('POST','/me/notifications/seen',{}));
wrapOP('sendParty',(n,v,key)=>{if(n)sync('send_party',{visit:v.id,key})});
wrapOP('addPoint',(x,o)=>{sync('add_point',{pid:o.pid,vid:o.vid||'',kind:o.kind,party:o.party||'',text:o.text,e:o.e||'',t:o.t||'',due:o.due==null?null:+o.due,photo:o.photo?takeImg('m_photo','rp_photo'):'',client_uid:uid()},x.id)});
/* a question, opening a drawing, a client's decision and closing a point differ by who is signed in */
wrapOP('ask',(r,d,by,byName,text,photo)=>{const q=d.q[d.q.length-1].id;
 if(APP.role==='agency')send('POST','/agency/drawings/'+num(d.id)+'/questions',{text,photo:photo?takeImg('aq_photo'):''},q);
 else sync('ask',{drawing:d.id,by,name:byName||'',text},q)});
wrapOP('closePoint',(r,x,note,photo)=>{if(APP.role==='client')send('POST','/client/points/'+num(x.id)+'/done',{});
 else sync('close_point',{point:x.id,note:note||'',photo:photo?takeImg('cp_photo'):''})});
wrapOP('open',(first,d)=>{if(first&&APP.role!=='staff')send('POST','/'+APP.role+'/drawings/'+num(d.id)+'/open',{})});
wrapOP('clientDecide',(r,d,dec,note)=>send('POST','/client/drawings/'+num(d.id)+'/decide',{decision:dec,note:note||''}));

/* bills: staff ask, upload for an agency, review; the owner pays; an agency uploads its own */
wrapOP('askBill',(b,o)=>sync('ask_bill',{project:o.pid,agency:o.ag,trade:o.t||'',what:o.what,upto:o.upto||null,billedTo:o.billedTo||''},b.id));
wrapOP('uploadBill',(r,b,o)=>{const no=o.no==='—'?'':o.no;
 if(APP.role==='agency')send('POST','/agency/bills/'+num(b.id)+'/upload',{no,amount:o.amount,photo:takeImg('ab_doc')});
 else sync('upload_bill',{bill:b.id,no,amount:o.amount,file:takeImg('ub_doc')})});
wrapOP('reviewBill',(r,b,ok,reason)=>sync('review_bill',{bill:b.id,ok:!!ok,reason:reason||''}));
wrapOP('pay',(r,b,o)=>sync('pay_bill',{bill:b.id,amount:o.amount,by:o.by,mode:o.mode,file:takeImg('py_proof')}));

/* ---------- actions that differ from the preview ---------- */
['asuser','reset','scen','setview','jump','guide','wapanel','replay','linkmode','wachat','wadoc','closepanel','motion'].forEach(k=>A[k]=function(){});
A.offline=function(){if(UI.offline||APP.queue.length){toast(UI.offline?T('offline'):plural(APP.queue.length,'change')+' going out…','wait');pump()}else toast('Online. Everything is sent.')};
A.taskent=function(v,el,dev){const [pid,tid]=v.split('|'),p=pOf(pid),t=p.tasks.find(x=>String(x.id)===tid);if(!t)return;const ty=guessType(t.n);
 p.ents.push({id:'e'+t.id,n:t.n,ty});p.tasks=p.tasks.filter(x=>x!==t);sync('task_entity',{task:t.id,type:ty});toast(`“${t.n}” is now a room of ${p.name}. Tick its trades in Project configuration.`)};
const startmom0=A.startmom;A.startmom=function(v,el,dev){const had=new Set(DB.visits.map(x=>x.id));startmom0.call(A,v,el,dev);const nv=DB.visits.find(x=>!had.has(x.id));if(nv)sync('start_visit',{project:nv.pid},nv.id)};
wrapA('finishvisit',v=>sync('finish_visit',{visit:v}));
wrapA('dstart',v=>sync('dstart',{drawing:v}));
wrapA('newrev',v=>sync('new_revision',{drawing:v}));
wrapA('setting',v=>sync('setting',{key:v,value:DB.set[v]}));
wrapA('billto',v=>{const [id,to]=v.split('|');sync('bill_to',{bill:id,to})});
const addagency0=A.doaddagency;A.doaddagency=function(v,el,dev){const f=dev.f,a={name:(f.na_n||'').trim(),trades:f.na_t?[f.na_t]:[],lang:f.na_l||'gu',person:f.na_p||'',phone:f.na_ph||''},n=DB.agencies.length;addagency0.apply(A,arguments);
 if(DB.agencies.length>n){const g=DB.agencies[DB.agencies.length-1],was=g.id;g.id='anew'+Date.now();if(f.a_ag===was)f.a_ag=g.id;sync('add_agency',a,g.id)}};
A.sendparty=function(v,el,dev){const [vid,key]=v.split('|'),n=OP.sendParty(visOf(vid),key);if(n){flash(dev,UI.offline?'Saved':'Sent','wa');toast(UI.offline?`Saved. ${agN(key)}’s PDF goes out when the network returns.`:`${agN(key)}: ${plural(n,'point')} as a PDF · ${sent()}.`)}};
A.sendall=function(v,el,dev){const vi=visOf(v),ks=[...new Set(DB.points.filter(x=>x.vid===v&&x.st==='open'&&x.kind==='agency').map(x=>x.party))];ks.forEach(k=>OP.sendParty(vi,k));flash(dev,UI.offline?'Saved':'Sent','wa');
 toast(UI.offline?'Saved. Every party’s PDF goes out when the network returns.':`${plural(ks.length,'party','parties')} got their own PDF · ${sent()}. Client points wait for the office.`)};
A.invite=function(v,el,dev){const [pid,i]=v.split('|'),p=pOf(pid),c=p.client.contacts[+i];if(!c)return;c.inv=true;sync('invite',{project:p.id,contact:c.id});toast(`Invitation to ${c.n} · ${sent()}.`)};
A.copylink=function(v){const p=pOf(v),c=p&&p.client.contacts[0];if(!c)return;api('GET','/projects/'+p.id+'/client-link?contact_id='+c.id).then(r=>{try{navigator.clipboard.writeText(r.url)}catch(e){}toast('Link copied for '+c.n+'.')}).catch(e=>toast(e.message,'bad'))};

/* the preview narrates what the other side sees; the app speaks to the person holding the phone */
const say=(name,key)=>{const o=A[name];A[name]=function(v,el,dev){const was=UI.toast,r=o.apply(A,arguments);if(UI.toast&&UI.toast!==was&&UI.toast.k==='ok'){if(key)UI.toast.t=T(key);else UI.toast=null}return r}};
say('adwg');say('cdwg');say('aask','q_sent');say('asubmit','b_sent');say('capprove','c_ok');say('cchange','c_chg');say('cdone','c_dn');

/* onboarding: the wizard is the preview's; the result is written by the server in one go */
const obStart0=obStart;obStart=function(dev,pid){const ob=obStart0(dev,pid),u=me();
 if(!DB.staff.some(x=>x.id===ob.principal&&has(x,'principal'))){const pr=DB.staff.find(x=>has(x,'principal'))||DB.staff.find(x=>has(x,'owner'));ob.principal=pr?pr.id:''}
 if(!pid){if(has(u,'coordinator')&&!ob.coords.length)ob.coords=[u.id];if(has(u,'designer')&&!ob.designers.length)ob.designers=[u.id]}return ob};
function obPayload(ob){const p=ob.pid?pOf(ob.pid):null,on=obTrades(ob),ticks=[];ob.ents.forEach(e=>on.forEach(t=>{if(obTick(ob,e,t))ticks.push([String(e.u),t])}));
 return {pid:ob.pid||'',name:ob.name.trim(),client:ob.client.trim(),cphone:(ob.cphone||'').trim(),address:ob.address||'',area:ob.area||'',kind:ob.kind,label:ob.label||'',billedTo:ob.billedTo,
  principal:ob.principal||'',designers:ob.designers,coords:ob.coords,
  ents:ob.ents.map(e=>{const t=e.task&&p?p.tasks.find(x=>x.n===e.task):null;return {u:e.u,n:e.n,ty:e.ty,id:e.id||'',taskId:t?t.id:''}}),
  tr:ob.tr,ticks,dr:ob.dr.filter(d=>d.on&&!d.exists).map(d=>({code:d.code,n:d.n,t:d.t||'',ds:d.ds||'',due:+d.due||0,client:!!d.client,appr:!!d.appr})),inv:Object.keys(ob.inv).filter(k=>ob.inv[k])}}
A.obfinish=function(v,el,dev){const ob=dev.ob;if(!ob||APP.saving)return;if(obCheck(ob))return toast(obCheck(ob),'wait');
 if(UI.offline)return toast('Onboarding needs the network. Your entries stay here until it is back.','wait');
 const was=!!(ob.pid&&pOf(ob.pid)&&pOf(ob.pid).onb);APP.saving=true;document.documentElement.dataset.sync='1';
 api('POST','/staff/op',{name:'onboard',args:obPayload(ob)}).then(async r=>{await load(true);dev.ob=null;dev.stack=[{s:'projects'}];openProj(dev,r.pid,'picture');flash(dev,was?'Saved':'Project started','check',!was);
   const p=pOf(r.pid);toast(`${p?p.name:'Project'}: ${was&&!r.nl&&!r.nd?'changes saved':plural(r.nl,'work line')+' and '+plural(r.nd,'drawing')+' added'}${r.inv?' · '+plural(r.inv,'invitation')+' '+sent():''}.`)})
  .catch(e=>toast(e.message,'bad')).finally(()=>{APP.saving=false;delete document.documentElement.dataset.sync;render()})};

/* ---------- camera, files, drawings ---------- */
const fmtSize=n=>n>=1e6?(n/1e6).toFixed(1)+' MB':Math.max(1,Math.round(n/1e3))+' KB';
/* a photo from the camera is made screen-size here, as the gallery's already is (1800 px, JPEG) */
function shrinkPhoto(url){return new Promise(done=>{const im=new Image();im.onload=()=>{try{const k=Math.min(1,1800/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');
 c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);done(c.toDataURL('image/jpeg',.8).split(',')[1])}catch(e){done('')}};im.onerror=()=>done('');im.src=url})}
async function pick(kind,key){const r=await local('pick',{kind,video:!!key&&VIDEO_KEYS.includes(key),hint:key&&VIDEO_KEYS.includes(key)?T('camhint'):''});if(!r||r.cancelled)return null;
 if(!r.video&&/^image\//.test(r.mime||'')&&r.size>1.6e6){const small=await shrinkPhoto(r.blob);if(small)return {name:r.name,size:Math.round(small.length*.75),b64:small,mime:'image/jpeg'}}
 if(r.video)return {name:r.name,size:r.size,b64:'',video:r.video,mime:r.mime||'video/mp4',thumb:r.thumb||'',before:r.before||0};
 const b64=await (await fetch(r.blob+'?b64=1')).text();return {name:r.name,size:r.size,b64,mime:r.mime||'image/jpeg',thumb:r.thumb||'',before:r.before||0,secs:r.secs||0}}
/* the buttons where a video may go as well as a photo (30 Nov 2026) */
const VIDEO_KEYS=['pm_photo','m_photo','rp_photo','cp_photo','aq_photo','ad_photo'];
const PHOTO_KEYS=['pm_photo','m_photo','rp_photo','cp_photo','aq_photo','ad_photo','ab_doc','ub_doc','py_proof'];
const tog0=A.tog;A.tog=function(v,el,dev){if(!PHOTO_KEYS.includes(v))return tog0.call(A,v,el,dev);
 if(dev.f[v]&&APP.img[v]){dev.f[v]=false;delete APP.img[v];return}
 /* asked from inside a sheet (raise a point, close a point, a bill): that sheet comes back, with the photo, after the camera */
 dev.f[v]=false;openSheet(dev,'picksrc',{key:v,back:dev.sheet&&dev.sheet.k!=='picksrc'?dev.sheet:null})};
SHEETS.picksrc=function(dev,s){return {title:VIDEO_KEYS.includes(s.key)?T('addmedia'):T('addphoto'),body:`<div class="langs">${Bt(T('camera'),'pickimg',s.key+'|camera','gold lg blk','cam')}${Bt(VIDEO_KEYS.includes(s.key)?T('upload'):T('gallery'),'pickimg',s.key+'|gallery','lg blk','layers')}</div>`}};
/* the photo just taken shows on its button: a small copy of it, made once */
const thumbOf=b64=>new Promise(done=>{const im=new Image();im.onload=()=>{try{const k=Math.min(1,180/Math.max(im.naturalWidth,im.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(im.naturalWidth*k));c.height=Math.max(1,Math.round(im.naturalHeight*k));
   c.getContext('2d').drawImage(im,0,0,c.width,c.height);done(c.toDataURL('image/jpeg',.72))}catch(e){done('')}};im.onerror=()=>done('');im.src='data:image/jpeg;base64,'+b64});
pickedImg=function(k){const g=APP.img[k];return g&&g.thumb?g.thumb:''};
A.pickimg=function(v,el,dev){const [key,kind]=v.split('|'),vid=kind==='video'||kind==='vgallery';dev.sheet=(dev.sheet&&dev.sheet.back)||null;
 pick(kind,key).then(g=>{if(g){APP.img[key]=g;dev.f[key]=true;if(kind!=='pdf'&&!vid)thumbOf(g.b64).then(t=>{if(t&&APP.img[key]===g){g.thumb=t;render()}})}render()}).catch(e=>{toast(e.message,'bad');render()})};
pickedVid=function(k){const g=APP.img[k];return !!(g&&/^video\//.test(g.mime||''))};
pickedTag=function(k){const g=APP.img[k];if(!g)return '';return pickedVid(k)?`<span class="vthumb">${g.thumb?`<img alt="" src="${g.thumb}">`:''}${ic('play')}</span>`:`<img alt="" src="${pickedImg(k)}">`};
/* a stored photo may be a video: a play mark, and it plays where a photo opens */
const isVid=(kind,x,after)=>kind==='point'?!!(after?x.cvid:x.pvid):!!(x&&x.vid);
A.pickpdf=function(v,el,dev){pick('pdf').then(g=>{if(!g)return;if(g.size>15e6){toast('That file is larger than 15 MB. Send it from the desk.','wait')}else{APP.pdf=g;dev.f.sa_file=true}render()}).catch(e=>{toast(e.message,'bad');render()})};
A.droppdf=function(v,el,dev){APP.pdf=null;dev.f.sa_file=false};
const sendappr0=SHEETS.sendappr;SHEETS.sendappr=function(dev,s){const o=sendappr0(dev,s),f=dev.f,p=APP.pdf,r=cur(dOf(s.id)),on=!!(f.sa_file&&p);
 const label=on?`<b>${esc(p.name)}</b> · ${fmtSize(p.size)} · tap to remove`:r.file?`<b>${esc(r.fname)}</b> · on file · tap to replace`:'Choose the PDF';
 o.body=o.body.replace(/<button type="button" class="drop[^]*?<\/button>/,`<button type="button" class="drop ${on||r.file?'on':''}" data-a="${on?'droppdf':'pickpdf'}">${ic(on||r.file?'file':'plus')}<span>${label}</span></button>`);return o};
const dosend0=A.dosend;A.dosend=function(v,el,dev){const d=dOf(v);if(dev.f.sa_file&&!APP.pdf)dev.f.sa_file=false;if(!dev.f.sa_file&&cur(d).file)dev.f.sa_file=true;return dosend0.call(A,v,el,dev)};
const lastFile=d=>[...d.revs].reverse().find(x=>x.file);
const pdfPath=r=>API+'/files/revision/'+r.id+(APP.role==='staff'?'':'?open=1');
const dwgPaper0=dwgPaper;dwgPaper=function(d){const r=lastFile(d);if(!r)return dwgPaper0(d);
 if(WEB)return `<div class="pdft web" role="button" tabindex="0" data-a="openpdf" data-v="${d.id}" aria-label="${esc(T('zoom'))}">${dwgPaper0(d)}<span class="zm">${ic('eye')}${esc(T('zoom'))}</span></div>`;
 return `<button type="button" class="pdft" data-a="openpdf" data-v="${d.id}" aria-label="${esc(T('zoom'))}"><img alt="${esc(sheetNo(d)+' '+d.title)}" src="/local/pdf/thumb?path=${encodeURIComponent(API+'/files/revision/'+r.id)}"><span class="zm">${ic('eye')}${esc(T('zoom'))}</span></button>`};
A.openpdf=function(v){const d=dOf(v),r=d&&lastFile(d);if(!r)return;
 if(WEB){if(d.url)window.open(d.url,'_blank','noopener');return}   /* the receiver's own link: it also records the opening */
 local('pdf/open',{path:pdfPath(r),title:sheetNo(d)+' '+d.title,sub:pOf(d.pid).name+' · rev '+r.n}).catch(e=>toast(e.message,'bad'))};
A.view=function(v){A.openpdf(v)};
A.pdf=function(v){const [kind,a,b]=v.split('|');let path,title;
 if(kind==='open'){path=API+'/files/project/'+num(a)+'/open-points';title='Open points'}
 else{path=API+'/files/visit/'+num(a)+'/pdf'+(b&&b!=='all'&&b[0]==='a'?'?partner_id='+num(b):'');title='MOM'}
 local('pdf/open',{path,title,sub:''}).catch(e=>toast(e.message,'bad'))};
/* the MOM of a project, cut by visit and by party: the real PDF, full screen */
A.dopdf=function(v,el,dev){const f=dev.f,p=pOf(v),q=['party='+encodeURIComponent(f.pf_p||'all'),'state='+(f.pf_st==='all'?'all':'open')];if(f.pf_v)q.push('visit_id='+num(f.pf_v));dev.sheet=null;
 local('pdf/open',{path:API+'/files/project/'+num(v)+'/points-pdf?'+q.join('&'),title:f.pf_v&&visOf(f.pf_v)?'MOM · visit '+visOf(f.pf_v).no:'Points',sub:p?p.name:''}).catch(e=>toast(e.message,'bad'))};
phOf=function(kind,x,after){const id=num(x.id);if(!id||+id>=LOCAL0)return `<span class="ph ${after?'aft':''}"></span>`;
 if(isVid(kind,x,after)){const pst=kind==='point'?(after?x.cvp:x.pvp):x.vp,secs=kind==='point'?(after?x.cvs:x.pvs):x.vs,src=pst?`${API}/files/${kind}/${id}/photo?poster=1${after?'&close=1':''}&v=${x.pv||0}`:'';
  return `<span class="ph real vid ${after?'aft':''}" role="button" tabindex="0" data-a="photo" data-v="${kind}|${x.id}${after?'|1':''}" aria-label="${esc(T('vidplay'))}" ${src?`style="background-image:url(${src})"`:''}>${ic('play')}${secs?`<i class="vdur">${secsTxt(secs)}</i>`:''}</span>`}const src=`${API}/files/${kind}/${id}/photo?size=thumb${after?'&close=1':''}&v=${x.pv||0}`;
 return `<span class="ph real ${after?'aft':''}" role="button" tabindex="0" data-a="photo" data-v="${kind}|${x.id}${after?'|1':''}" aria-label="${esc(T('aphoto'))}" ${WEB?`data-asrc="${src}"`:`style="background-image:url(${src})"`}></span>`};
ptPhoto=function(x,after){const id=num(x.id);if(!id||+id>=LOCAL0)return `<span class="ph full ${after?'aft':''}"></span>`;
 if(isVid('point',x,after)){const pst=after?x.cvp:x.pvp;return vidTile(pst?`${API}/files/point/${id}/photo?poster=1${after?'&close=1':''}&v=${x.pv||0}`:'',after?x.cvs:x.pvs,0,`data-a="photo" data-v="point|${x.id}|${after?1:0}"`,'big')}
 return `<img class="phv" alt="" role="button" tabindex="0" data-a="photo" data-v="point|${x.id}|${after?1:0}" ${WEB?'data-asrc':'src'}="${API}/files/point/${id}/photo?size=view${after?'&close=1':''}&v=${x.pv||0}">`};
A.photo=function(v,el,dev){const [a,b,c]=v.split('|');openSheet(dev,'photo',b?{kind:a,id:b,close:c==='1',back:dev.sheet&&dev.sheet.k!=='photo'?dev.sheet:null}:{kind:'point',id:a})};
SHEETS.photo=function(dev,s){const x=s.kind==='point'?ptOf(s.id):null,b=s.kind==='bill'?billOf(s.id):null;
 return {title:b?(b.no||T('bills')):(x&&x.cphoto?tr(s.close?'after':'before',L()):T('aphoto'))+(x&&APP.role==='staff'?' · point '+x.n:''),sub:x?x.text:b?b.what:'',body:(()=>{const q=s.kind==='question'?(DB.drawings.flatMap(d=>d.q).find(y=>String(y.id)===String(s.id))||{}):null,vid=x?isVid('point',x,s.close):!!(q&&q.vid);
  const pst=x?(s.close?x.cvp:x.pvp):!!(q&&q.vp),base=`${API}/files/${s.kind}/${num(s.id)}/photo?${s.close?'close=1&':''}${x?'v='+(x.pv||0):''}`;
  return vid?`<div class="vpw"><video class="vpv" controls autoplay playsinline ${pst?`poster="${base}&poster=1"`:''} src="${base}"></video></div>`:`<div class="phw"><img class="phv" alt="" ${WEB?'data-asrc':'src'}="${API}/files/${s.kind}/${num(s.id)}/${b?'document':'photo?size=view'+(s.close?'&close=1':'')+(x?'&v='+(x.pv||0):'')}"></div>`})(),foot:Bt(T('shut'),'close',null,'ghost')}};
/* one tap on a video: the phone plays it full screen at once; back returns here (as WhatsApp does) */
A.vplay=function(v){const [k,pt,id]=String(v).split('|'),x=ptOf(pt),m=x&&(x.msgs||[]).find(y=>y.id===id),mid=m&&num(m.id);
 if(!m||!mid||mid.length>=12||m.file===false)return;local('video/play',{path:`${API}/files/pmsg/${mid}`,title:m.byName||''}).catch(e=>toast(e.message,'bad'))};
const photo0=A.photo;A.photo=function(v,el,dev){const [a,b,c]=String(v).split('|'),kind=b?a:'point',id=b||a,close=c==='1',x=kind==='point'?ptOf(id):null,
 q=kind==='question'?(DB.drawings.flatMap(d=>d.q).find(y=>String(y.id)===String(id))||{}):null;
 if(x?isVid('point',x,close):!!(q&&q.vid))return local('video/play',{path:`${API}/files/${kind}/${num(id)}/photo?${close?'close=1&':''}v=${x?x.pv||0:0}`,title:x?'Point '+x.n:''}).catch(e=>toast(e.message,'bad'));
 return photo0.apply(A,arguments)};
/* a bill's document is the file that was uploaded, or nothing: never a made-up file name */
const bill0=SHEETS.bill;SHEETS.bill=function(dev,s){const o=bill0(dev,s),b=billOf(s.id);
 o.body=o.body.replace(/<div class="docrow">[^]*?<\/div>/,b.doc&&+num(b.id)<LOCAL0?`<button type="button" class="docrow" data-a="billdoc" data-v="${b.id}">${ic('file')}<span><b>${b.doc==='pdf'?'PDF':'Photo'} of the bill</b> · open</span></button>`:'');return o};
A.billdoc=function(v,el,dev){const b=billOf(v);if(!b||!b.doc)return;
 if(b.doc==='pdf')local('pdf/open',{path:API+'/files/bill/'+num(v)+'/document',title:b.no||'Bill',sub:agN(b.ag)}).catch(e=>toast(e.message,'bad'));else openSheet(dev,'photo',{kind:'bill',id:v})};

/* ---------- sign-in: one app for everybody ---------- */
function authHTML(dev){const si=dev.si||(dev.si={step:'lang'}),lang=UI.lang.auth||'gu',t=k=>tr(k,lang),f=dev.f;let b='';
 const off=UI.offline?`<div class="offb">${ic('off')}<span>No connection to Revert.</span></div>`:'';
 if(si.step==='lang')b=`<div class="auth">${authHero(1)}<h2 class="serif">ભાષા · भाषा · Language</h2><div class="langs">${[['gu','ગુજરાતી'],['hi','हिंदी'],['en','English']].map(x=>`<button type="button" class="btn lg blk ${lang===x[0]?'gold':''}" data-a="silang" data-v="${x[0]}"><span>${x[1]}</span></button>`).join('')}</div><button type="button" class="alt" data-a="sistaff">${tr('staffin','en')}</button></div>`;
 if(si.step==='phone')b=`<div class="auth">${authHero()}<h2 class="serif">${t('signin')}</h2>${fld(t('mobile'),`<div class="phin"><span>+91</span><input class="inp" id="auth_si_ph" data-m="si_ph" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="12" value="${esc(f.si_ph||'')}" placeholder="98xxx xxxxx"></div>`)}${off}${Bt(t('getcode'),'sicode',null,'wa lg blk','wa')}<button type="button" class="alt" data-a="sistaff">${t('staffin')}</button></div>`;
 if(si.step==='otp')b=`<div class="auth">${authHero()}<h2 class="serif">${t('code')}</h2><div class="otp"><input class="inp" id="auth_si_otp" data-m="si_otp" type="tel" inputmode="numeric" autocomplete="one-time-code" maxlength="4" value="${esc(f.si_otp||'')}" placeholder="• • • •"></div>${off}${Bt(t('signin'),'siverify',null,'gold lg blk','check')}
   <div class="note ok">${ic('wa')}<span>${t('codehint')}${si.test?` <b>Test copy: the code is ${esc(si.test)}.</b>`:''}</span></div><div class="chips cen"><button type="button" class="chip" data-a="sicode">${t('again2')}</button><button type="button" class="chip" data-a="siback">${t('changenum')}</button></div></div>`;
 if(si.step==='staff')b=`<div class="auth">${authHero(1)}<h2 class="serif">Welcome back</h2>${fld('Login',`<input class="inp" id="auth_st_login" data-m="st_login" type="text" autocapitalize="off" autocomplete="username" value="${esc(f.st_login||'')}">`)}${fld('Password',`<input class="inp" id="auth_st_pw" data-m="st_pw" type="password" autocomplete="current-password" value="${esc(f.st_pw||'')}">`)}${off}${Bt('Sign in','signin',null,'gold lg blk')}
   <p class="mu f12 ac">Staff use their office login. The app covers every function of the desk.</p><button type="button" class="alt" data-a="sicust">${tr('custin','en')}</button></div>`;
 return phone(dev,{key:'si'+si.step,cls:'p-auth '+(lang!=='en'&&si.step!=='staff'?'gu':''),body:b})}
const busy=(dev,on)=>{dev.si.busy=on;document.documentElement.dataset.sync=on?'1':'';if(!on)delete document.documentElement.dataset.sync};
A.silang=function(v,el,dev){if(APP.role)return A.plang(v,el,dev);UI.lang.auth=v;dev.si.step='phone'};
A.sistaff=function(v,el,dev){dev.si.step='staff'};A.sicust=function(v,el,dev){dev.si.step=UI.lang.auth?'phone':'lang'};A.siback=function(v,el,dev){dev.si.step='phone';dev.f.si_otp=''};
A.sicode=function(v,el,dev){const ph=num(dev.f.si_ph);if(ph.length<10)return toast(tr('mobile',UI.lang.auth||'en')+'?','wait');if(dev.si.busy)return;busy(dev,true);
 local('otp/request',{phone:ph,lang:UI.lang.auth||''}).then(r=>{dev.si.step='otp';dev.si.test=r.test_code||'';dev.f.si_otp='';UI.focus='auth_si_otp';setOffline(false)})
  .catch(e=>{if(e.code==='OFFLINE')setOffline(true);toast(e.message,'bad')}).finally(()=>{busy(dev,false);render()})};
A.siverify=function(v,el,dev){const code=num(dev.f.si_otp);if(code.length<4)return toast(tr('code',UI.lang.auth||'en'),'wait');if(dev.si.busy)return;busy(dev,true);
 local('otp/verify',{phone:num(dev.f.si_ph),code,lang:UI.lang.auth||''}).then(r=>enter(r.me,true)).catch(e=>{toast(e.message,'bad');busy(dev,false);render()})};
A.signin=function(v,el,dev){const f=dev.f;if(!(f.st_login||'').trim()||!f.st_pw)return toast('Type your login and password.','wait');if(dev.si.busy)return;busy(dev,true);
 local('login',{login:f.st_login.trim(),password:f.st_pw}).then(r=>{f.st_pw='';return enter(r.me,true)}).catch(e=>{if(e.code==='OFFLINE')setOffline(true);toast(e.message,'bad');busy(dev,false);render()})};
A.signout=function(v,el,dev){APP.queue.length&&!confirmLeave()?0:local('logout',{}).then(signedOut)};
const confirmLeave=()=>{if(APP.leave)return true;APP.leave=true;toast(plural(APP.queue.length,'change')+' not sent yet. Tap Sign out again to leave anyway.','wait');setTimeout(()=>APP.leave=false,6000);return false};
function signedOut(){liveShut();if(WEB){APP.dead=APP.dead||'This link is no longer valid. Ask the Revert office for a new one.';APP.role=null;return render()}
 ['staff','agency','client'].forEach(k=>{forget('data_'+k);UI.devs[k]=newDev(k,true);UI.devs[k].seen=true});UI.devs.agency.stack=[{s:'home'}];UI.devs.client.stack=[{s:'home'}];forget('ui');
 APP.role=null;APP.queue=[];APP.ids={};APP.etag=null;APP.s.signed=false;APP.s.me=null;DB=seed();UI.view='auth';const d=UI.devs.auth;d.si={step:UI.lang.auth?'phone':'lang'};d.f.st_pw='';d.f.si_otp='';d.sheet=null;setOffline(false);render()}
async function enter(me,fresh){APP.s.me=me;APP.s.signed=true;APP.role=me.role;UI.view=me.role;const dev=UI.devs[me.role];dev.signed=true;dev.seen=true;
 if(fresh){dev.stack=[{s:me.role==='staff'?'today':'home'}];dev.sheet=null;dev._k=''}
 const had=useKept(await kept('data_'+me.role));
 /* with changes still waiting, the kept copy stays on screen: the outbox goes first and reads the server after */
 if(!(had&&APP.queue.length))try{await load()}catch(e){if(e.code==='OFFLINE'&&DB.today_date)setOffline(true);else if(e.status===401)return signedOut();else if(!DB.today_date){toast(e.message,'bad');APP.role=null;UI.view='auth';busy(UI.devs.auth,false);return render()}}
 if(fresh){busy(UI.devs.auth,false);flash(dev,me.role==='staff'?'Welcome, '+me.short:tr(me.role==='agency'?'hello':'c_hi',L()))}
 if(APP.queue.length)pump();liveStart();render()}

/* ---------- profile and settings (every role) ---------- */
const seenOn=iso=>{const d=new Date(String(iso||'').replace(' ','T')+(/Z|[+-]\d\d:?\d\d$/.test(iso||'')?'':'Z'));return isNaN(d)?'':d.toLocaleDateString('en-GB',{day:'numeric',month:'short'})};
const sw=(key,on,label,hint)=>`<button type="button" class="sw-row" data-a="pset" data-v="${key}" aria-pressed="${!!on}"><i class="switch"></i><div><b>${esc(label)}</b><small>${esc(hint||'')}</small></div></button>`;
function profileBody(dev){const s=APP.s,me=s.me||{},pf=s.prefs,push=(me.prefs||{}).push||{},role=APP.role,solid=role==='agency'?'solid':'',lang=L();
 const chipset=(key,val,opts)=>`<div class="chips">${opts.map(o=>`<button type="button" class="chip" data-a="pset" data-v="${key}=${o[0]}" aria-pressed="${String(val)===String(o[0])}">${esc(o[1])}</button>`).join('')}</div>`;
 const devs=APP.devices||[];if(!WEB&&!APP.devices&&!UI.offline){APP.devices=[];api('GET','/me').then(r=>{APP.devices=r.devices||[];render()}).catch(()=>{})}
 const firm=role==='agency'?(me.agency||{}).name:role==='staff'?roleLabel({roles:me.roles||[]}):(pOf(UI.clientPid)||{}).name||'';
 return `<div class="stack prof"><div class="card ${solid}"><div class="rw"><div class="m"><div class="t1">${av(me.short||me.name||'?','lg')}<span>${esc(me.name||'')}</span></div><div class="t2">${esc(firm||'')}${me.phone?' · <span class="mono">'+esc(me.phone)+'</span>':''}${role==='staff'&&me.login?' · <span class="mono">'+esc(me.login)+'</span>':''}</div></div></div></div>
  ${WEB?'':card(T('notif'),'',sw('push.drawings',push.drawings,T('n_dr'),T('n_dr2'))+sw('push.points',push.points,T('n_pt'),T('n_pt2'))+(DB.features.bills?sw('push.bills',push.bills,T('n_bl'),T('n_bl2')):'')+sw('push.reminders',push.reminders,T('n_rm'),T('n_rm2'))+`<div class="rows"><button type="button" class="rw lk" data-a="ptest"><span class="mi">${ic('bell')}</span><div class="m"><div class="t1">${T('n_test')}</div><div class="t2">${T('n_test2')}</div></div><div class="r">${ic('chev','mu')}</div></button></div>`,solid)}
  ${WEB||!(s.bio||{}).available?'':card(T('lock'),'',sw('lock',pf.lock,T('lock1'),T('lock2'))+(pf.lock?`<div class="lbl mt">${T('lockafter')}</div>${chipset('lockAfter',pf.lockAfter,[[0,T('la0')],[60,T('la60')],[300,T('la300')]])}`:''),solid)}
  ${role!=='staff'?card(T('lang'),'',`<div class="langs">${[['gu','ગુજરાતી'],['hi','हिंदी'],['en','English']].map(x=>`<button type="button" class="btn lg blk ${lang===x[0]?'gold':''}" data-a="plang" data-v="${x[0]}"><span>${x[1]}</span></button>`).join('')}</div>`,solid):''}
  ${card(T('look'),'',chipset('theme',pf.theme,[['light',T('light')],['dark',T('dark')]])+`<div class="lbl mt">${T('tsize')}</div>`+chipset('textSize',pf.textSize,[['normal',T('tnormal')],['large',T('tlarge')]])+(WEB?'':sw('haptics',pf.haptics,T('vib'),T('vib2'))),solid)}
  ${WEB?'':card(T('onphone'),'',`<div class="rows"><div class="rw"><div class="m"><div class="t1">${T('waiting')}</div><div class="t2 ${APP.queue.length?'c-wait':''}">${APP.queue.length?plural(APP.queue.length,'change')+(UI.offline?' · offline':''):T('waiting0')}</div></div><div class="r">${APP.queue.length?Bt(T('sendnow'),'psend',null,'sm gold','send'):''}</div></div>
    <button type="button" class="rw lk" data-a="prefresh"><div class="m"><div class="t1">${T('refresh')}</div><div class="t2">${T('refresh2')}</div></div><div class="r">${ic('refresh','mu')}</div></button>
    <button type="button" class="rw lk" data-a="pclear"><div class="m"><div class="t1">${T('clear')}</div><div class="t2">${T('clear2')}</div></div><div class="r">${ic('chev','mu')}</div></button></div>`,solid)}
  ${!WEB&&devs.length>1?card(T('devices'),'',`<div class="rows">${devs.map(d=>`<div class="rw"><span class="mi">${ic('phone')}</span><div class="m"><div class="t1">${esc(d.name)}</div><div class="t2">${d.this?T('thisdev'):esc(seenOn(d.last_seen))}</div></div><div class="r">${d.this?'':Bt(T('signout'),'pdevout',d.id,'sm')}</div></div>`).join('')}</div>`,solid):''}
  ${role==='staff'?card(T('account'),'',`<div class="rows"><button type="button" class="rw lk" data-a="sheet" data-v="chpw"><span class="mi">${ic('lock')}</span><div class="m"><div class="t1">${T('chpw')}</div></div><div class="r">${ic('chev','mu')}</div></button></div>`):''}
  ${WEB?'':card(T('about'),'',`<div class="kv"><div><span>${T('version')}</span><b class="mono">${esc(s.version)}${s.build?' ('+esc(s.build)+')':''}</b></div>${role==='staff'||s.base!==s.defaultBase?`<div><span>${T('server')}</span><b class="mono">${esc(s.base.replace(/^https?:\/\//,''))}</b></div>`:''}</div><div class="rows"><button type="button" class="rw lk" data-a="pprivacy"><span class="mi">${ic('lock')}</span><div class="m"><div class="t1">${T('privacy')}</div><div class="t2">${T('privacy2')}</div></div><div class="r">${ic('chev','mu')}</div></button></div>`,solid)}
  ${WEB?'':Bt(T('signout'),'signout',null,'blk','out')}<p class="ver">Revert Architects · Ahmedabad</p></div>`}
A.pset=function(v,el,dev){const i=v.indexOf('='),k=i<0?v:v.slice(0,i),val=i<0?null:v.slice(i+1),pf=APP.s.prefs,me=APP.s.me;
 if(k.startsWith('push.')){const key=k.slice(5),push=(me.prefs=me.prefs||{push:{}}).push;push[key]=!push[key];api('PUT','/me/preferences',{push:{[key]:push[key]}}).catch(e=>{push[key]=!push[key];toast(e.message,'bad');render()});return}
 const body=k==='lock'?{lock:!pf.lock}:k==='haptics'?{haptics:!pf.haptics}:k==='lockAfter'?{lockAfter:+val}:{[k]:val};
 local('prefs',body).then(r=>{APP.s.prefs=r;look();render()}).catch(e=>{toast(e.message,'wait');render()})};
A.plang=function(v,el,dev){const k=APP.role==='client'?'client':'agency';UI.lang[k]=v;if(APP.s.me.prefs)APP.s.me.prefs.lang=v;api('PUT','/me/preferences',{lang:v}).catch(()=>{})};
A.alang=A.plang;A.clang=function(v,el,dev){A.plang(UI.lang.client==='en'?'gu':'en',el,dev)};
A.theme=function(){A.pset('theme='+(APP.s.prefs.theme==='dark'?'light':'dark'))};
A.psend=function(){pump();toast(UI.offline?T('offline'):'Sending…','wait')};
/* the privacy page the stores link to (it opens in the phone's browser) */
A.pprivacy=function(){local('open-url',{url:'https://erp.revert.co.in/app/privacy'})};
/* a test notification, all the way through the server and Google to this phone */
A.ptest=function(){api('POST','/me/device/test',{}).then(r=>{toast(r.sent?T('n_sent'):(r.reason||T('n_test')),r.sent?'':'bad');render()}).catch(e=>{toast(e.message,'bad');render()})};
A.prefresh=function(){reload(false,true).then(()=>{if(!UI.offline)toast('Up to date.')})};
A.pclear=function(v,el,dev){if(APP.queue.length)return toast(plural(APP.queue.length,'change')+' still waiting to go. Send them first.','wait');forget('ui');forget('data_'+APP.role);dev.f={};toast('Cleared. The app reads everything again.');reload(false,true)};
A.pdevout=function(v){api('DELETE','/me/devices/'+v).then(()=>{APP.devices=null;render()}).catch(e=>toast(e.message,'bad'))};
SHEETS.chpw=function(dev){const f=dev.f;return {title:'Change password',sub:'Other devices are signed out',body:fld('Present password',`<input class="inp" id="staff_pw_old" data-m="pw_old" type="password" value="${esc(f.pw_old||'')}">`)+fld('New password',`<input class="inp" id="staff_pw_new" data-m="pw_new" type="password" value="${esc(f.pw_new||'')}">`,'At least 8 characters.'),foot:cancelB()+Bt('Change','dochpw',null,'gold','check')}};
A.dochpw=function(v,el,dev){const f=dev.f;api('PUT','/me/password',{old:f.pw_old||'',new:f.pw_new||''}).then(()=>{f.pw_old=f.pw_new='';dev.sheet=null;APP.devices=null;toast('Password changed.');render()}).catch(e=>{toast(e.message,'bad');render()})};
function look(){const pf=APP.s.prefs,h=document.documentElement;UI.theme=pf.theme;h.dataset.rv=pf.theme==='dark'?'dark':'light';h.dataset.pal=pf.pal||'emerald';h.dataset.text=pf.textSize||'normal';fit()}
/* The approved phone is 382 wide. Every phone shows that same layout, scaled to its own width;
   "large text" enlarges the whole of it, so nothing breaks out of its place. */
const DESIGN_W=382;
function fit(){const s=APP.s,el=document.getElementById('app');if(!s||!el)return;const z=Math.max(.8,Math.min(1.6,Math.min(window.innerWidth||DESIGN_W,WEB?430:9999)/DESIGN_W))*(s.prefs.textSize==='large'?1.12:1),st=document.documentElement.style;
 el.style.zoom=z;st.setProperty('--sat',((s.insets.top||0)/z)+'px');st.setProperty('--sab',((s.insets.bottom||0)/z)+'px')}
const profileScreen=(dev,cls)=>phone(dev,{key:'prof',cls,bar:abar(T('profile'),'',{back:1,serif:1}),body:profileBody(dev)});

/* each role's screens, with the few places where the app differs from the preview */
const offBar=()=>UI.offline?`<div class="offb">${ic('off')}<span>${T('offline')}</span></div>`:'';
const staffHTML0=staffHTML;staffHTML=function(dev){if(top(dev).s==='prof')return profileScreen(dev,'');let h=staffHTML0(dev);
 if(top(dev).s==='more')h=h.replace(/<button type="button" class="rw lk" data-a="offline">[^]*?<\/button>/,`<button type="button" class="rw lk" data-a="go" data-v="prof"><i class="mi">${ic('user')}</i><div class="m"><div class="t1">Profile and settings</div><div class="t2">Notifications, app lock, appearance, this phone</div></div><div class="r">${ic('chev','mu')}</div></button>${APP.queue.length||UI.offline?`<button type="button" class="rw lk" data-a="offline"><i class="mi">${ic('off')}</i><div class="m"><div class="t1">${UI.offline?'Offline':'Sending'}</div><div class="t2">${plural(APP.queue.length,'change')} waiting to go</div></div><div class="r">${ic('refresh','mu')}</div></button>`:''}`);
 if(UI.offline&&['today','projects','mom'].includes(top(dev).s))h=h.replace('<div class="pbody','<div class="pbody').replace(/(<div class="pbody[^>]*>)/,'$1'+offBar());return h};
const agencyHTML0=agencyHTML;agencyHTML=function(dev){const g=UI.lang.agency!=='en'?'gu':'';if(top(dev).s==='profile'||top(dev).s==='prof')return profileScreen(dev,'ag '+g);
 let h=agencyHTML0(dev);if(top(dev).s==='home')h=h.replace(/<button type="button" class="ib" data-a="go" data-v="profile"[^>]*>[^]*?<\/button>/,`<button type="button" class="ib" data-a="go" data-v="prof" aria-label="${esc(T('profile'))}">${ic('user')}</button>`);
 if(UI.offline&&top(dev).s==='home')h=h.replace(/(<div class="pbody[^>]*>)/,'$1'+offBar());return h};
const clientHTML0=clientHTML;clientHTML=function(dev){const g=UI.lang.client!=='en'?'gu':'';if(top(dev).s==='prof')return profileScreen(dev,'cl '+g);if(!pOf(UI.clientPid))return phone(dev,{key:'none',cls:'cl',body:`<div class="card"><div class="empty calm">${ic('check')}<span>${T('c_none')}</span></div></div>${WEB?'':Bt(T('signout'),'signout',null,'blk','out')}`});
 let h=clientHTML0(dev);if(top(dev).s==='home'){h=h.replace(/<button type="button" class="ib oni" data-a="clang"[^]*?<\/button>/,m=>`<span class="cbt"><button type="button" class="ib oni" data-a="go" data-v="prof" aria-label="${esc(T('profile'))}">${ic('user')}</button>${m}</span>`);
  if(DB.projects.length>1)h=h.replace('<div class="sech">',`<div class="chips scroll">${DB.projects.map(p=>`<button type="button" class="chip" data-a="csite" data-v="${p.id}" aria-pressed="${p.id===UI.clientPid}">${esc(p.name)}</button>`).join('')}</div><div class="sech">`)}
 if(UI.offline&&top(dev).s==='home')h=h.replace(/(<div class="pbody[^>]*>)/,'$1'+offBar());return h};
A.csite=function(v,el,dev){UI.clientPid=+v;dev._k=''};

/* ---------- the window: one phone, the whole screen ---------- */
shellHTML=function(){if(APP.dead)return `<div class="stage"><div class="dv dv-auth" data-dev="auth">${phone(UI.devs.auth,{key:'dead',cls:'p-auth',body:`<div class="auth">${authHero(1)}<h2 class="serif">This link has expired</h2><p class="mu ac">${esc(APP.dead)}</p><p class="mu ac gu">આ લિંક હવે માન્ય નથી. Revert ઓફિસ પાસેથી નવી લિંક માગો.</p></div>`})}</div></div><div id="toast"></div>`;
 const v=APP.role||'auth',d=UI.devs[v],html=v==='staff'?staffHTML(d):v==='agency'?agencyHTML(d):v==='client'?clientHTML(d):authHTML(d);
 return `<div class="stage"><div class="dv dv-${v}" data-dev="${v}">${html}</div></div><div id="toast" aria-live="polite">${UI.toast?`<div class="toast ${UI.toast.k}">${ic(UI.toast.k==='ok'?'check':'alert')}<span>${esc(UI.toast.t)}</span></div>`:''}</div>`};

/* ---------- the session: where the app was closed ---------- */
save=function(){try{document.querySelectorAll('#app [data-sc]').forEach(el=>{const d=el.closest('[data-dev]');SCROLL[(d?d.dataset.dev:'')+':'+el.dataset.sc]=[el.scrollTop,el.scrollLeft]});
  if(!APP.role)return keep('ui',{v:1,lang:UI.lang});const d=UI.devs[APP.role],o={};Object.keys(d).forEach(k=>{if(!TRANSIENT.includes(k))o[k]=d[k]});if(o.f){o.f=Object.assign({},o.f);delete o.f.st_pw;delete o.f.pw_old;delete o.f.pw_new}
  keep('ui',{v:1,role:APP.role,user:(APP.s.me||{}).id,lang:UI.lang,clientPid:UI.clientPid,dev:o,sc:SCROLL})}catch(e){}};
restore=function(){const s=APP.saved;if(!s||s.v!==1)return false;if(s.lang)Object.assign(UI.lang,s.lang);if(!APP.role||s.role!==APP.role||s.user!==(APP.s.me||{}).id||!s.dev)return false;
 const d=UI.devs[APP.role];Object.assign(d,s.dev);d.signed=true;d.sheet=null;if(!d.stack||!d.stack.length)d.stack=[{s:APP.role==='staff'?'today':'home'}];
 d.stack=d.stack.filter(x=>!(x.s==='onboard'&&!d.ob)&&!(x.s==='project'&&!pOf(x.id))&&!(x.s==='dwg'&&!dOf(x.id))&&!(x.s==='visit'&&!visOf(x.id))&&!(x.s==='bill'&&!billOf(x.id))&&!(x.s==='point'&&!ptOf(x.id)));if(!d.stack.length)d.stack=[{s:APP.role==='staff'?'today':'home'}];
 if(s.clientPid)UI.clientPid=s.clientPid;SCROLL=s.sc||{};OBU=Math.max(0,...(d.ob?d.ob.ents.map(e=>e.u||0):[]));UI.toast=null;return true};
intro=function(){};

/* ---------- the phone speaks to the screens ---------- */
window.__back=function(){const d=myDev();let done=true;
 if(d.sheet)d.sheet=null;else if(d.stack&&d.stack.length>1)d.stack.pop();else if(!APP.role&&d.si&&d.si.step!=='lang'&&d.si.step!=='staff')d.si.step=d.si.step==='otp'?'phone':'lang';else if(!APP.role&&d.si&&d.si.step==='staff'&&UI.lang.auth)d.si.step='phone';else done=false;
 if(done){render();wakeSoon(900)}return done};
/* notifications (Firebase): one that arrives while the app is open is a line on the screen and the data is read
   again; one tapped in the notification bar opens the app at what it is about */
window.__push=function(n){if(!APP.role)return;toast(n.body||n.title||'');render();if(!APP.queue.length&&!UI.offline)reload(true)};
window.__pushOpen=async function(n){if(!APP.role)return;try{await reload(true,true)}catch(e){}
 const role=APP.role,d=UI.devs[role],home={s:role==='staff'?'today':'home'},pid=+n.pid||0;let t=null;
 /* a card of Action required: Home, with the card open (the morning list of what is due: Home) */
 if(role==='staff'&&(n.event==='act_given'||n.event==='act_due')){d.stack=[home];d.f.kf='me';const x=n.act&&actOf(n.act);d.sheet=x?{k:'actv',id:x.id}:null;return render()}
 if(n.dwg&&dOf(n.dwg))t={s:'dwg',id:n.dwg};
 else if(role==='agency'&&n.pt&&ptOf(n.pt))t={s:'point',id:n.pt};
 else if(role==='agency'&&n.bill&&billOf(n.bill))t={s:'bill',id:n.bill};
 else if(pid&&pOf(pid)&&(role==='agency'||role==='staff'))t={s:role==='agency'?'site':'project',id:pid};
 if(t){d.sheet=null;d.stack=[home,t]}render()};
window.__pause=function(){save();stash();restNow()};
window.__resume=function(away){wakeSoon(300);if(!APP.role)return;if(APP.queue.length||UI.offline)pump();else reload(true);liveOpen()};
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&APP.role&&!APP.busy&&!APP.queue.length&&Date.now()-APP.at>4000){reload(true);liveOpen()}});
document.addEventListener('focusout',()=>{if(APP.stale)setTimeout(()=>{if(APP.stale&&!typing()){APP.stale=false;render()}},80)});

/* ---------- live: the server says "something changed", and the screen reads again ----------
   The message itself carries nothing; the data still comes through the signed-in API, so listening
   gives nothing away. Where the live line cannot be had (an older server, a network that blocks it)
   the app asks by itself every ten seconds while it is open; the answer is "the same" when nothing changed. */
const LV={ws:null,on:false,last:0,wait:2000,t:null,r:null,poll:null};
function liveSoon(){clearTimeout(LV.t);LV.t=setTimeout(()=>{if(!APP.role||document.hidden)return;if(APP.busy||APP.saving||APP.queue.length)return liveSoon();reload(true)},350)}
function liveOpen(){const L=DB.set&&DB.set.live;if(!APP.role||!L||LV.ws||UI.offline||typeof WebSocket==='undefined')return;let ws;
 try{ws=new WebSocket((location.protocol==='https:'?'wss://':'ws://')+location.host+'/websocket?version='+encodeURIComponent(L.v))}catch(e){return}
 LV.ws=ws;
 /* the first time the line listens from now on (a number past the newest message is brought back to the newest by the
    server, which says where that is); after a break it asks for what it missed. Either way one quiet reading follows. */
 ws.onopen=()=>{LV.on=true;LV.wait=2000;try{ws.send(JSON.stringify({event_name:'subscribe',data:{channels:[L.ch],last:LV.last||2147483647,check_outdated:false}}))}catch(e){}liveSoon()};
 ws.onmessage=e=>{let m=null;try{m=JSON.parse(e.data)}catch(x){}if(!Array.isArray(m))return;let hit=false;m.forEach(n=>{if(!n)return;if(n.internal){if(n.type==='bus/last_id_reset'&&typeof n.payload==='number')LV.last=n.payload;return}
  if(n.id>LV.last)LV.last=n.id;if(n.message&&n.message.type==='rvt.changed')hit=true});if(hit)liveSoon()};
 ws.onclose=()=>{if(LV.ws!==ws)return;LV.ws=null;LV.on=false;clearTimeout(LV.r);if(APP.role)LV.r=setTimeout(liveOpen,LV.wait);LV.wait=Math.min(LV.wait*2,60000)};
 ws.onerror=()=>{try{ws.close()}catch(e){}}}
function liveShut(){clearTimeout(LV.r);clearTimeout(LV.t);clearInterval(LV.poll);LV.poll=null;const w=LV.ws;LV.ws=null;LV.on=false;if(w){try{w.close()}catch(e){}}}
function liveStart(){liveOpen();if(LV.poll)return;LV.poll=setInterval(()=>{if(!APP.role||document.hidden||UI.offline)return;if(!LV.ws)liveOpen();if(!LV.on&&!APP.busy&&!APP.saving&&!APP.queue.length)reload(true)},10000)}

/* ---------- smooth under the finger, and a phone that stays cool ----------
   Nothing of the approved motion is taken away; it is given its moments. Measured on a Samsung M31:
   - any endless animation, even the small pulsing dot, makes the phone draw the whole screen sixty times a second
     for as long as it runs: about two processor cores, for ever (with all of them held: next to nothing). A phone
     that does this through a working day runs warm and slows down;
   - while a finger scrolls, the same motion takes frames away from the scroll.
   So the endless ambient motion (the drifting colour field, the gold shimmer, the sheen, the moving grid, the
   pulsing dots) plays for ten seconds whenever the app opens or a finger lifts, and then holds its pose until the
   next touch; it holds at once while a finger is on the screen. Entrances, sheets, the splash and everything that
   plays once are never touched. The clock those animations keep their phase by stops with them, so nothing jumps
   when a screen is redrawn while they hold. */
const AWAKE=10000;
const REST={on:false,vt:0,since:performance.now(),h:null,held:new WeakSet()};
const vclock=()=>REST.on?REST.vt:REST.vt+(performance.now()-REST.since)/1000;
const endless=fn=>{try{document.getAnimations().forEach(a=>{const tm=a.effect&&a.effect.getTiming&&a.effect.getTiming();if(tm&&tm.iterations===Infinity)fn(a)})}catch(e){}};
const holdStill=()=>endless(a=>{if(a.playState==='running'){a.pause();REST.held.add(a)}});
function restNow(){clearTimeout(REST.h);if(REST.on)return;REST.vt=vclock();REST.on=true;holdStill()}
function wakeSoon(ms){clearTimeout(REST.h);REST.h=setTimeout(()=>{if(REST.on){REST.on=false;REST.since=performance.now();endless(a=>{if(REST.held.has(a)&&a.playState==='paused'){REST.held.delete(a);a.play()}})}
  REST.h=setTimeout(restNow,AWAKE)},ms)}
tNow=function(){return vclock().toFixed(2)};
const renderS=render;render=function(){renderS();document.documentElement.classList.toggle('docked',!!document.querySelector('.momb .dock'));if(REST.on)holdStill()};
document.addEventListener('touchstart',restNow,{passive:true,capture:true});
document.addEventListener('touchend',()=>wakeSoon(900),{passive:true,capture:true});document.addEventListener('touchcancel',()=>wakeSoon(900),{passive:true,capture:true});
document.addEventListener('scroll',()=>{restNow();wakeSoon(350)},{passive:true,capture:true});   /* a fling goes on after the finger lifts */

/* ---------- pull down at the top of a screen: read everything again ---------- */
(function(){let y0=null,box=null,pull=0,busy=false;const ind=document.createElement('div');ind.id='ptr';ind.setAttribute('aria-hidden','true');ind.innerHTML='<i></i>';
 const put=(px,on)=>{if(!ind.parentNode)document.body.appendChild(ind);ind.style.transform=`translate(-50%,${Math.round(px)}px) rotate(${Math.round(px*4)}deg)`;ind.style.opacity=px>6?Math.min(1,px/50):0;ind.classList.toggle('on',!!on);ind.classList.toggle('go',px>=64)};
 const bodyOf=el=>el&&el.closest?el.closest('.pbody'):null;
 document.addEventListener('touchstart',e=>{y0=null;if(busy||!APP.role||e.touches.length!==1)return;const d=myDev();if(d.sheet||d.splash)return;const b=bodyOf(e.target);if(!b||b.scrollTop>0)return;
  for(let n=e.target;n&&n!==b;n=n.parentNode){if(n.scrollTop>0||(n.classList&&(n.classList.contains('scroll')||n.classList.contains('gw')||n.classList.contains('hscroll')||n.classList.contains('tabs'))))return}
  y0=e.touches[0].clientY;box=b;pull=0},{passive:true});
 document.addEventListener('touchmove',e=>{if(y0==null)return;const d=e.touches[0].clientY-y0;if(box.scrollTop>0){y0=null;pull=0;return put(0)}pull=d>0?Math.min(96,d*.45):0;put(pull)},{passive:true});
 const end=()=>{if(y0==null)return;y0=null;if(pull<64){pull=0;return put(0)}pull=0;busy=true;put(64,true);haptic();const t0=Date.now();
  reload(false,true).then(()=>{setTimeout(()=>{busy=false;put(0)},Math.max(0,450-(Date.now()-t0)))})};
 document.addEventListener('touchend',end,{passive:true});document.addEventListener('touchcancel',()=>{y0=null;pull=0;if(!busy)put(0)},{passive:true})})();
window.addEventListener('online',()=>{if(APP.role)pump()});

/* ---------- start ---------- */
async function appBoot(){UI.devs.auth=newDev('auth',true);UI.devs.auth.si={step:'lang'};UI.lang.auth='';UI.view='auth';['staff','agency','client'].forEach(k=>UI.devs[k].signed=false);
 try{APP.s=await local('session');if(APP.s.dead)APP.dead=APP.s.dead}catch(e){document.getElementById('app').innerHTML='<p style="padding:40px;font:600 15px system-ui;color:#fff">The app could not start. Close it and open it again.</p>';return}
 const h=document.documentElement;look();window.addEventListener('resize',fit);
 APP.saved=await kept('ui');if(APP.saved&&APP.saved.lang)Object.assign(UI.lang,APP.saved.lang);if(UI.lang.auth)UI.devs.auth.si.step='phone';
 let later=null;
 if(APP.s.signed&&APP.s.me){APP.role=APP.s.me.role;UI.view=APP.role;UI.devs[APP.role].signed=true;
  const had=useKept(await kept('data_'+APP.role));
  const first=async()=>{try{await load()}catch(e){if(e.status===401){await local('logout',{});APP.role=null;UI.view='auth';APP.s.signed=false}else if(e.code==='OFFLINE'&&DB.today_date)setOffline(true);else if(!DB.today_date){APP.role=null;UI.view='auth';UI.offline=true}}};
  /* with a copy kept on the phone, the screens open on it under the splash and the server is read meanwhile, so the
     splash is seen whole instead of waiting behind the app's cover; without a copy there is nothing to open on yet */
  if(had&&!APP.queue.length&&!WEB)later=first;else if(!(had&&APP.queue.length))await first()}
 /* every cold start opens with the approved splash, whole; a session that comes back is read underneath it */
 if(!WEB){const d0=UI.devs[APP.role||'auth'];d0.seen=true;splash(d0,false)}else if(!APP.role)splash(UI.devs.auth,false);   /* the link in a browser keeps the short one when it comes back */
 boot();
 document.addEventListener('click',e=>{const el=e.target.closest&&e.target.closest('[data-a]');if(el&&!el.disabled)haptic(el.classList.contains('gold')||el.classList.contains('fab')?'heavy':'')},true);
 if(window.visualViewport){const vv=window.visualViewport,full=vv.height;vv.addEventListener('resize',()=>h.classList.toggle('kb',vv.height<full-120))}
 /* the "welcome back" notice belongs to the screen, not on top of the splash: it comes when the splash has gone */
 if(UI.toast&&!WEB){const t=UI.toast.t;UI.toast=null;clearTimeout(toast.h);setTimeout(()=>{if(APP.role){toast(t);render()}},4700)}
 wakeSoon(5300);local('ready',{}).catch(()=>{});if(later){await later();render()}if(APP.role){liveStart();if(APP.queue.length)pump()}}

appBoot();})();
