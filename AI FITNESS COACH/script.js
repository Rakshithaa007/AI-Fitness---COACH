function generatePlan() {
  let height = document.getElementById("height").value;
  let weight = document.getElementById("weight").value;

  let bmi = weight / ((height / 100) * (height / 100));

  document.getElementById("result").innerHTML = `
        <h3>Your BMI : ${bmi.toFixed(2)}</h3>
        <p>Workout: 30 min Walking + Squats + Push-ups</p>
        <p>Diet: Fruits, Vegetables, Protein, 3L Water</p>
    `;
}
