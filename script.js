// ================= SEARCH FUNCTION =================

const searchInput = document.querySelector(".form-control");

if (searchInput) {

    const rows = document.querySelectorAll("tbody tr");

    searchInput.addEventListener("keyup", () => {

        let value = searchInput.value.toLowerCase();

        rows.forEach((row) => {

            let text = row.innerText.toLowerCase();

            if (text.includes(value)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }

        });

    });

}


// ================= SETTINGS SAVE =================

const saveBtn = document.querySelector(".btn-primary");

if (saveBtn) {

    saveBtn.addEventListener("click", () => {

        alert("Profile Updated Successfully!");

    });

}


// ================= CARD STATUS CHANGE =================

const badges = document.querySelectorAll(".badge");

badges.forEach((badge) => {

    badge.addEventListener("click", () => {

        if (badge.innerText === "Blocked") {

            badge.innerText = "Active";
            badge.classList.remove("bg-danger");
            badge.classList.add("bg-success");

        }

        else if (badge.innerText === "Active") {

            badge.innerText = "Blocked";
            badge.classList.remove("bg-success");
            badge.classList.add("bg-danger");

        }

    });

});


// ================= LOAN APPROVAL =================

const loanRows = document.querySelectorAll("tbody tr");

loanRows.forEach((row) => {

    row.addEventListener("click", () => {

        row.style.backgroundColor = "#d1fae5";

    });

});


// ================= DASHBOARD CARD ANIMATION =================

const cards = document.querySelectorAll(".card-box");

cards.forEach((card) => {

    card.addEventListener("mouseenter", () => {

        card.style.transform = "scale(1.05)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = "scale(1)";

    });

});