
// Function to render generators
function renderGenerators(generators) {
  const container = document.querySelector(".lswp-list");
  
  // Clear existing content
  container.innerHTML = "";

  generators.forEach(gen => {
    const percent = gen.averagePower;
    const name = gen.generatorName;

    // Determine the fill color class based on percentage
    let colorClass = '';
    if (percent > 49) {
      colorClass = 'green';
    } else if (percent > 19) {
      colorClass = 'orange';
    } else {
      colorClass = 'red';
    }

    // Create the HTML block
    const block = `
      <h1 class="title">${name}</h1>
      <div class="progress-bar-wrapper">
        <div class="progress-bar">
          <div class="progress-fill ${colorClass}" style="width: ${percent}%"></div>
        </div>
        <div class="progress-text">${percent}%</div>
      </div>
    `;

    container.insertAdjacentHTML('beforeend', block);
  });
}



window.addEventListener("message", function(event) {
    if (event.data.type === "updateGeneratorData") {
        SetupGenerators(event.data.data);
    }
	if (event.data.action === "setSignal") {
		console.log("Signal Changed")
		setPhoneSignal(event.data.hasSignal);
	}
});


function SetupGenerators(generators) {
    generators.forEach(gen => {
        /*console.log(`${gen.generatorName}: ${gen.averagePower}%`);*/
        renderGenerators(generators);
    });
}




function setPhoneSignal(hasSignal) {
    const signalIcon = document.getElementById("phone-signal");

    if (!signalIcon) return;

    if (hasSignal) {
        signalIcon.className = "fas fa-signal";  // Normal icon
        signalIcon.title = "5G";
    } else {
        signalIcon.className = "fas fa-times-circle text-danger";  // No signal icon
        signalIcon.title = "No Signal";
    }
}