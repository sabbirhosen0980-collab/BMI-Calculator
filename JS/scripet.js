// let age = document.getElementById("age");
// let gender = document.getElementById("gender");
// let height = document.getElementById("height");
// let weihgt = document.getElementById("weihgt");
// let calculate = document.getElementById("calculate");
// let store = document.getElementById("store");




// calculate.addEventListener("Click", () => {

//   let heightupdate = Number(height.value);
//   let weihgtupdate = Number(weihgt.value);

//   if (!heightupdate || !weihgtupdate) {
//     alert("Enter input first");
//   }

//   let heightMetar = heightupdate / 100;

//   let heightSqaure = heightMetar * heightMetar;

//   let bmi = weihgtupdate / heightSqaure;

//   console.log(bmi);

//   store.innerText = bmi;

// })

const form = document.getElementById("myForm");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Get input values
  let age = Number(document.getElementById("age").value);
  let gender = document.getElementById("gender").value;
  let height = Number(document.getElementById("height").value);
  let weight = Number(document.getElementById("weight").value);

  let store = document.getElementById("store");

  // Validation
  if (
    age <= 0 ||
    gender === "" ||
    height <= 0 ||
    weight <= 0
  ) {
    store.innerHTML = "⚠️ Please enter all valid information!";
    return;
  }

  // BMI Calculation
  let heightInMeter = height / 100;
  let bmi = weight / (heightInMeter * heightInMeter);

  // BMI Result
  let result;

  if (bmi < 18.5) {
    result = "Underweight";
  }
  else if (bmi < 25) {
    result = "Normal Weight";
  }
  else if (bmi < 30) {
    result = "Overweight";
  }
  else {
    result = "Obesity";
  }

  // Display Result
  store.innerHTML = `
        <div style="line-height: 1.8;">
            <h3> Your Result </h3>
            Age: ${age} Years <br>
            Gender: ${gender} <br>
            Height: ${height} cm <br>
            Weight: ${weight} kg <br>
            <hr>
            BMI: ${bmi.toFixed(2)} <br>
            Category: ${result}
        </div>
    `;
});

