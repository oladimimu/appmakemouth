// ========================================
// GET THE MOUTH WE ARE VIEWING
// ========================================

const mouths = JSON.parse(localStorage.getItem("mouths")) || [];

// We will use the last published mouth for now.
// Later, the View button will send the exact mouth ID.
const selectedMouthIndex =
    Number(localStorage.getItem("selectedMouthIndex"));

const mouth = mouths[selectedMouthIndex];



if (!mouth) {

    alert("No mouth found.");

} else {
    document.getElementById("categoryBadge").textContent =
        mouth.category || "GENERAL";

    document.getElementById("predictionCategory").textContent =
        mouth.category || "GENERAL";

    document.getElementById("mouthTitle").textContent =
        mouth.title || "Untitled mouth";

    document.getElementById("mouthDescription").textContent =
        mouth.description || "No description provided.";

    document.getElementById("creatorName").textContent =
    mouth.creator || "Unknown";
    // ========================================
    // STAKE & CALCULATED VALUES
    // ========================================

    const stake = Number(mouth.stake) || 0;
    const odds = Number(mouth.odds) || 0;

    const potentialWin =
        Number(mouth.potentialReturn) || 0;

    const expectedAmount =
        Number(mouth.expectedAmount) || 0;


    document.getElementById("yourStake").textContent =
        `₦${stake.toFixed(2)}`;

    document.getElementById("creatorStake").textContent =
        `₦${stake.toFixed(2)}`;

    document.getElementById("creatorAmount").textContent =
        `₦${stake.toFixed(2)}`;

    document.getElementById("yourPotentialWin").textContent =
        `₦${potentialWin.toFixed(2)}`;

    document.getElementById("estimatedPayout").textContent =
        `₦${potentialWin.toFixed(2)}`;

    document.getElementById("livePool").textContent =
        `₦${expectedAmount.toFixed(2)}`;

    document.getElementById("fullMouthAmount").textContent =
        `₦${expectedAmount.toFixed(2)}`;

    document.getElementById("poolOpen").textContent =
        `₦${stake.toFixed(2)} open`;

    document.getElementById("counterAmount").textContent =
        `₦0 / ₦${expectedAmount.toFixed(2)}`;

    document.getElementById("predictionOdds").textContent =
        `${odds}:1`;


    // ========================================
    // CREATOR
    // ========================================

    document.getElementById("creatorDisplay").textContent =
        mouth.referee || "Unknown";


    // ========================================
    // STATUS
    // ========================================

    document.getElementById("statusBadge").textContent =
        "OPEN";

    document.getElementById("bottomStatus").textContent =
        "OPEN";


    // ========================================
    // COUNTERS
    // ========================================

    document.getElementById("countersJoined").textContent = "0";

    document.getElementById("counterCount").textContent =
        "0 counters joined";

    document.getElementById("filledBadge").textContent =
        "0% filled";


    // ========================================
    // DATES
    // ========================================

if (mouth.counterDeadline) {
    const deadline = new Date(
        mouth.counterDeadline.replace(" ", "T")
    );
    if (!isNaN(deadline.getTime())) {
        // rest of your code...
        document.getElementById("timelineCloses").textContent =
            deadline.toLocaleString();
        function updateTimeLeft() { 
            const now = new Date();
            const difference = deadline.getTime() - now.getTime();

            if (difference <= 0) {
                document.getElementById("timeLeft").textContent =
                    "Closed";
                return;
            }

            const totalSeconds = Math.floor(difference / 1000);

            const days = Math.floor(totalSeconds / 86400);
            const hours = Math.floor((totalSeconds % 86400) / 3600);
            const minutes = Math.floor((totalSeconds % 3600) / 60);

            document.getElementById("timeLeft").textContent =
                `${days}d ${hours}h ${minutes}m left`;
        }

        updateTimeLeft();
        setInterval(updateTimeLeft, 60000);

    } else {

        document.getElementById("timeLeft").textContent =
            "Invalid deadline";

        console.log("Saved counter deadline:", mouth.counterDeadline);
    }

}

    if (mouth.earliestOutcome) {

        const outcome =
            new Date(mouth.earliestOutcome);

        document.getElementById("timelineOutcome").textContent =
            outcome.toLocaleString();

    }


    // Created date
    const now = new Date();

    document.getElementById("createdDate").textContent =
        now.toLocaleString();

    document.getElementById("timelineCreated").textContent =
        now.toLocaleString();


    // ========================================
    // PROGRESS
    // ========================================

    document.getElementById("counterProgress").style.width =
        "0%";


    // ========================================
    // REFEREE
    // ========================================

    if (mouth.referee) {

        document.getElementById("refereeInput").value =
            mouth.referee;

    }

}
const shareBtn = document.getElementById("shareBtn");

if (shareBtn) {
    shareBtn.addEventListener("click", async () => {

        const shareUrl = window.location.href;

        try {
            await navigator.clipboard.writeText(shareUrl);

            alert("Mouth link copied!");

        } catch (error) {

            console.error("Could not copy link:", error);

            alert("Could not copy the link.");
        }
    });
}
const copyLinkBtn = document.getElementById("copyLinkBtn");

if (copyLinkBtn) {
    copyLinkBtn.addEventListener("click", async () => {

        const link = window.location.href;

        try {
            await navigator.clipboard.writeText(link);

            alert("Link copied!");

        } catch (error) {

            console.error("Could not copy link:", error);

            alert("Could not copy the link.");
        }
    });
}
const cancelMouthBtn = document.getElementById("cancelMouthBtn");

if (cancelMouthBtn) {
    cancelMouthBtn.addEventListener("click", function () {

        const selectedMouthIndex =
            Number(localStorage.getItem("selectedMouthIndex"));

        const mouths =
            JSON.parse(localStorage.getItem("mouths")) || [];

        if (
            isNaN(selectedMouthIndex) ||
            !mouths[selectedMouthIndex]
        ) {
            alert("Mouth not found.");
            return;
        }

        const confirmCancel = confirm(
            "Are you sure you want to cancel this mouth?"
        );

        if (!confirmCancel) {
            return;
        }

        // Remove the selected mouth
        mouths.splice(selectedMouthIndex, 1);

        // Save the updated mouths
        localStorage.setItem(
            "mouths",
            JSON.stringify(mouths)
        );

        // Clear the selected mouth
        localStorage.removeItem("selectedMouthIndex");

        // Return to the dashboard
        window.location.href = "mouth.html";
    });
}