document.addEventListener("DOMContentLoaded", () => {
    const gridContainer = document.getElementById("submissionsContainer");

    if (gridContainer) {
        
        const localData = localStorage.getItem("edtechSubmissions");
        const submissionsList = localData ? JSON.parse(localData) : [];

        
        if (submissionsList.length === 0) {
            gridContainer.innerHTML = `
                <div style="grid-column: 1/-1; text-align: center; padding: 3rem; background: #fff; border-radius: 8px; border: 1px dashed #cbd5e1;">
                    <p style="color: #64748b; font-weight: 500;">No captured leads inside database yet. Go submit the contact form!</p>
                </div>`;
            return;
        }

        
        submissionsList.forEach(item => {
            const elementCard = document.createElement("div");
            elementCard.className = "submission-card";

            elementCard.innerHTML = `
                <h3>${item.name}</h3>
                <p><strong>Email Address:</strong> ${item.email}</p>
                <p><strong>Message Log:</strong> ${item.message}</p>
                <small>Timestamp: ${item.date}</small>
            `;

            gridContainer.appendChild(elementCard);
        });
    }
});