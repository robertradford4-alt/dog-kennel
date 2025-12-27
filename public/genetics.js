function breedDogs(d1, d2){
  const puppy = {
    name: "Puppy",
    breed: d1.breed + " Mix",
    strength: Math.floor((d1.strength + d2.strength)/2),
    agility: Math.floor((d1.agility + d2.agility)/2),
    rarity: Math.random() > 0.9 ? "Rare" : "Common"
  };
  dogs.push(puppy);
  alert("A puppy was born!");
}
