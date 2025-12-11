const asideContent = document.querySelector('aside');
const highlightButton = document.getElementById('highlightButton');

function highLight(){

  asideContent.style.backgroundColor = "#FFD700";
  asideContent.style.color = `hsl(${Math.random()*360}, 70%, 30%)`;
  asideContent.style.border = "4px solid hsl(" + Math.random()*360 + ",80%,40%)";

}

if (highlightButton){
highlightButton.addEventListener("click", highLight);
}

const vaccineBtn = document.getElementById("vaccine-btn");
const vaccineFact = document.getElementById("vaccine-fact");


function showVaccineFact() {
    vaccineFact.innerHTML = facts;
    vaccineBtn.innerHTML = "Here are some facts!";
    vaccineBtn.style.backgroundColor = "#6aa969";
    vaccineBtn.style.color = "white";
    vaccineBtn.style.fontWeight = "bold";
}

let facts = "Vaccines save millions of lives by training your immune system to fight diseases, using weakened or dead germs to build protective antibodies without causing illness, and are rigorously tested for safety. They prevent severe illness, disability, and death from diseases like measles, polio, and hepatitis, while also reducing antibiotic resistance by stopping infections. While no vaccine is 100% effective, they offer strong protection (often 85-99%), and community immunity protects vulnerable people. ";

if (vaccineBtn){
vaccineBtn.addEventListener("click", showVaccineFact);
}

