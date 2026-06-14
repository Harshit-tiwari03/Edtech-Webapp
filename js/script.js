document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const statusMsg = document.getElementById("formStatus");

    if (form) {
        form.addEventListener("submit", (event) => {
            event.preventDefault(); 
            
            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const message = document.getElementById("message").value.trim();

            // Step 2: Client-side validation check
            if (!name || !email || !message) {
                statusMsg.textContent = "Error: Please complete all operational fields.";
                statusMsg.className = "status-msg error";
                return;
            }

            // Step 3: LocalStorage array state update pipeline
            let submissionsList = [];
            const localData = localStorage.getItem("edtechSubmissions");
            
            if (localData) {
                submissionsList = JSON.parse(localData);
            }

            // Step 4: Immutable structure design payload create karna
            const userPayload = {
                name: name,
                email: email,
                message: message,
                date: new Date().toLocaleString()
            };

            // Step 5: Data serialize karke state persistence execute karna
            submissionsList.push(userPayload);
            localStorage.setItem("edtechSubmissions", JSON.stringify(submissionsList));

            // Success configuration triggers
            statusMsg.textContent = "Success: Query securely locked inside LocalStorage!";
            statusMsg.className = "status-msg success";
            form.reset();

            // Status message clean-up task
            setTimeout(() => {
                statusMsg.textContent = "";
                statusMsg.className = "status-msg";
            }, 3500);
        });
    }
});