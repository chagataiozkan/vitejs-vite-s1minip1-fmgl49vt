function sortHelper(a, b) {
  return a - b;
}
function difMaxMin(examNotes) {
  examNotes.sort(sortHelper);
  let biggestDif =
    Number(examNotes[examNotes.length - 1]) - Number(examNotes[0]);
  return biggestDif;
}

module.exports = difMaxMin;
