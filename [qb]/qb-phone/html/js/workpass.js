window.addEventListener("message", function (event) {
    if (event.data.app === "workpass" && event.data.action === "LoadJobStatus") {
        /*console.log("✅ Job Info Received from Lua:");
        console.log("Job:", event.data.job);
        console.log("Grade:", event.data.gradeLabel);
        console.log("On Duty:", event.data.onDuty); */

        // Update your HTML here
        $("#wp-job-status").text(event.data.job);
        $("#wp-job-grade").text(event.data.gradeLabel);
        $("#wp-duty-status").text(event.data.onDuty ? "Yes" : "No");
		
		//remove the block so job grade and job duty is shown
		document.getElementById("wp-job-details").style.display = "block";
    }
});

$("#wp-toggle-duty").on("click", function () {
    console.log("🔁 Toggle Duty button clicked");
    $.post("https://qb-phone/ToggleDuty", JSON.stringify({}));
	
	$.post('https://qb-phone/ClearGeneralAlerts', JSON.stringify({
		app: "mail"
	}));
});




