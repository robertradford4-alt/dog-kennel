let player = { money: 500 };
let dogs = [
  { name: "Rex", breed: "Shepherd", strength: 80, agility: 70 },
  { name: "Bella", breed: "Lab", strength: 65, agility: 85 }
];

function giveDailyReward() {
  const today = new Date().toDateString();
  if (localStorage.getItem("daily") !== today) {
    player.money += 300;
    localStorage.setItem("daily", today);
    alert("Daily reward claimed! +300 coins");
  }
}

function startFetchGame() {
  const reward = Math.floor(Math.random() * 200) + 50;
  player.money += reward;
  alert("Fetch success! +" + reward);
}

function startBoneHunt() {
  const reward = Math.floor(Math.random() * 150) + 25;
  player.money += reward;
  alert("Bone found! +" + reward);
}
