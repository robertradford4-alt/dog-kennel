function saveGame(data){
  localStorage.setItem("save", JSON.stringify(data));
}
function loadGame(){
  return JSON.parse(localStorage.getItem("save"));
}
