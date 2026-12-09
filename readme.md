# Giffy

A lightweight, full-screen ascii animation thats look very awsome i created it with the help of html css and js file , everything runs on a single <canvas> on a black background with no generative patterns and it also have three color themes 

## overview 

Most Ascii background effect render characters inside dom nodes (<pre> or <span>), but it is different it avoid the dom completly and draw directly onto a html 2d canvas, it keeps the animation steady on both desktop monitor and low-end mobile devices 

## features 
 **wave** it is a type of theme that curved a dark horizon at the top 
 **Aurora** is an another type of theme the name of it inspired by a image that is printed in my book that why i research it and created it by js 

user have options to switch theme into three color and change the patterns directly 

## performance 

to keep it smooth without frame drop at zero on weaker hardware i initialized `{ alpha: false }`
 so the browser skip alpha compositing ebery frame 

 and many other things like like capped DPR , 36 fps frame pacing , empty cell skipping 
 tab visibilty 
 and resizing 

## for typography 
**syne** for the giffy wordmark .
**fragment mono** for the evva that the mine signature , it is the proof of purity of code that is not the ai-generated

## how to run it locally 

no build tool or any extra library needed 
just install the all file by just 
  
```bash
git clone (https://github.com/evvacarter/giffy.git)
cd giffy
```

copy and paste it into the terminal and after download 

open the index.html directly into browser or run it with vs code 
