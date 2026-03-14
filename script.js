const playBtn=document.getElementById("play")
const nextBtn=document.getElementById("next")
const prevBtn=document.getElementById("prev")

const volumeSlider=document.getElementById("volumeSlider")
const volumeValue=document.getElementById("volumeValue")
const muteBtn=document.getElementById("muteBtn")

const title=document.getElementById("title")
const artist=document.getElementById("artist")
const cover=document.getElementById("cover")

const playlist=document.getElementById("playlist")
const lyricsBox=document.getElementById("lyrics")

const searchBtn=document.getElementById("searchBtn")
const searchInput=document.getElementById("searchInput")

let songs=[]
let songIndex=0
let lastVolume=1

/* WAVESURFER */

const wavesurfer = WaveSurfer.create({

container: '#waveform',

waveColor: '#999',

progressColor: '#ff4081',

cursorColor: '#fff',

barWidth: 2,

barRadius: 3,

height: 80,

responsive:true

})

/* LOAD SONG */

function loadSong(song){

title.innerText=song.trackName
artist.innerText=song.artistName
cover.src=song.artworkUrl100

wavesurfer.load(song.previewUrl)

loadLyrics(song.artistName,song.trackName)

}

/* PLAY PAUSE */

function playSong(){

wavesurfer.play()

playBtn.innerText="⏸"

}

function pauseSong(){

wavesurfer.pause()

playBtn.innerText="▶"

}

playBtn.onclick=()=>{

wavesurfer.isPlaying()?pauseSong():playSong()

}

/* NEXT */

nextBtn.onclick=()=>{

songIndex=(songIndex+1)%songs.length

loadSong(songs[songIndex])

playSong()

}

/* PREVIOUS */

prevBtn.onclick=()=>{

songIndex=(songIndex-1+songs.length)%songs.length

loadSong(songs[songIndex])

playSong()

}

/* VOLUME */

volumeSlider.oninput=()=>{

const vol=volumeSlider.value/100

wavesurfer.setVolume(vol)

volumeValue.innerText=volumeSlider.value+"%"

}

/* MUTE */

muteBtn.onclick=()=>{

if(wavesurfer.getVolume()>0){

lastVolume=wavesurfer.getVolume()

wavesurfer.setVolume(0)

volumeSlider.value=0

muteBtn.innerText="🔇"

}else{

wavesurfer.setVolume(lastVolume)

volumeSlider.value=lastVolume*100

muteBtn.innerText="🔊"

}

}

/* SEARCH SONGS */

async function searchSongs(){

const term=searchInput.value+" bollywood"

const res=await fetch(`https://itunes.apple.com/search?term=${term}&entity=song&limit=50`)

const data=await res.json()

songs=data.results

showPlaylist()

}

/* PLAYLIST */

function showPlaylist(){

playlist.innerHTML=""

songs.forEach((song,i)=>{

const li=document.createElement("li")

li.innerText=`${song.trackName} - ${song.artistName}`

li.onclick=()=>{

songIndex=i

loadSong(song)

playSong()

}

playlist.appendChild(li)

})

}

searchBtn.onclick=searchSongs

/* LYRICS */

async function loadLyrics(artist,title){

lyricsBox.innerText="Loading lyrics..."

try{

const res=await fetch(`https://api.lyrics.ovh/v1/${artist}/${title}`)

const data=await res.json()

lyricsBox.innerText=data.lyrics || "Lyrics not found"

}catch{

lyricsBox.innerText="Lyrics unavailable"

}

}