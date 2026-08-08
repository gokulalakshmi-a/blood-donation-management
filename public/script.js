// =====================================================
// BLOOD TRACKER FRONTEND
// =====================================================


// =====================================================
// 1. ADD BLOOD DONATION
// =====================================================

const donationForm =
    document.getElementById("donation-form");


if (donationForm) {

    donationForm.addEventListener(
        "submit",
        async function (e) {

            e.preventDefault();


            const bloodType =
                document.getElementById(
                    "donor-blood-type"
                ).value;


            const amount =
                Number(
                    document.getElementById(
                        "donor-amount"
                    ).value
                );


            try {

                const response =
                    await fetch("/api/donations", {

                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({

                            bloodType: bloodType,

                            amount: amount

                        })

                    });


                const result =
                    await response.json();


                if (!response.ok) {

                    throw new Error(
                        result.error ||
                        "Failed to add donation"
                    );

                }


                alert(result.message);


                donationForm.reset();


                // Refresh inventory

                loadDonations();

            }

            catch (error) {

                console.error(
                    "Donation Error:",
                    error
                );


                alert(
                    error.message ||
                    "Unable to connect to server."
                );

            }

        }
    );

}



// =====================================================
// 2. ADD BLOOD REQUEST
// =====================================================

const requestForm =
    document.getElementById("request-form");


if (requestForm) {

    requestForm.addEventListener(
        "submit",
        async function (e) {

            e.preventDefault();


            const name =
                document.getElementById(
                    "receiver-name"
                ).value;


            const bloodType =
                document.getElementById(
                    "receiver-blood-type"
                ).value;


            const amount =
                Number(
                    document.getElementById(
                        "request-amount"
                    ).value
                );


            try {

                const response =
                    await fetch("/api/requests", {

                        method: "POST",

                        headers: {

                            "Content-Type":
                                "application/json"

                        },

                        body: JSON.stringify({

                            name: name,

                            bloodType: bloodType,

                            amount: amount

                        })

                    });


                const result =
                    await response.json();


                if (!response.ok) {

                    throw new Error(
                        result.error ||
                        "Failed to add request"
                    );

                }


                alert(result.message);


                requestForm.reset();


                // Refresh request list

                loadRequests();

            }

            catch (error) {

                console.error(
                    "Request Error:",
                    error
                );


                alert(
                    error.message ||
                    "Unable to connect to server."
                );

            }

        }
    );

}



// =====================================================
// 3. LOAD DONATIONS
// =====================================================

async function loadDonations() {

    try {

        const response =
            await fetch("/api/donations");


        const donations =
            await response.json();


        if (!response.ok) {

            throw new Error(
                donations.error ||
                "Failed to load donations"
            );

        }


        updateInventory(donations);

    }

    catch (error) {

        console.error(
            "Load Donations Error:",
            error
        );

    }

}



// =====================================================
// 4. UPDATE INVENTORY
// =====================================================

function updateInventory(donations) {

    const tableBody =
        document.querySelector(
            "#inventory-table tbody"
        );


    if (!tableBody) {

        return;

    }


    tableBody.innerHTML = "";


    const bloodGroups = [

        "A+",
        "A-",
        "B+",
        "B-",
        "AB+",
        "AB-",
        "O+",
        "O-"

    ];


    bloodGroups.forEach(
        function (bloodType) {

            let totalAmount = 0;


            donations.forEach(
                function (donation) {

                    if (
                        donation.bloodType ===
                        bloodType
                    ) {

                        totalAmount +=
                            Number(
                                donation.amount
                            ) || 0;

                    }

                }
            );


            const row =
                document.createElement("tr");


            row.innerHTML = `

                <td>
                    ${bloodType}
                </td>

                <td>
                    ${totalAmount} ml
                </td>

                <td>
                    ${
                        totalAmount > 0
                            ? "Available"
                            : "Unavailable"
                    }
                </td>

            `;


            tableBody.appendChild(row);

        }
    );

}



// =====================================================
// 5. LOAD BLOOD REQUESTS
// =====================================================

async function loadRequests() {

    try {

        const response =
            await fetch("/api/requests");


        const requests =
            await response.json();


        if (!response.ok) {

            throw new Error(
                requests.error ||
                "Failed to load requests"
            );

        }


        displayRequests(requests);

    }

    catch (error) {

        console.error(
            "Load Requests Error:",
            error
        );

    }

}



// =====================================================
// 6. DISPLAY BLOOD REQUESTS
// =====================================================

function displayRequests(requests) {

    const tableBody =
        document.querySelector(
            "#requests-table tbody"
        );


    if (!tableBody) {

        return;

    }


    tableBody.innerHTML = "";


    requests.forEach(
        function (request) {

            const row =
                document.createElement("tr");


            const status =
                request.allocated
                    ? "Allocated"
                    : "Pending";


            row.innerHTML = `

                <td>
                    ${request.name || ""}
                </td>

                <td>
                    ${request.bloodType || ""}
                </td>

                <td>
                    ${request.amount || 0} ml
                </td>

                <td>
                    ${status}
                </td>

                <td>

                    ${
                        request.allocated

                        ?

                        `<button disabled>
                            Allocated
                         </button>`

                        :

                        `<button
                            onclick="allocateRequest('${request._id}')">
                            Allocate
                         </button>`
                    }


                    <button
                        onclick="deleteRequest('${request._id}')">
                        Delete
                    </button>

                </td>

            `;


            tableBody.appendChild(row);

        }
    );

}



// =====================================================
// 7. ALLOCATE BLOOD
// =====================================================

async function allocateRequest(id) {

    try {

        const response =
            await fetch(
                `/api/requests/${id}/allocate`,
                {

                    method: "PUT"

                }
            );


        const result =
            await response.json();


        if (!response.ok) {

            throw new Error(
                result.error ||
                "Allocation failed"
            );

        }


        alert(result.message);


        loadRequests();

        loadDonations();

    }

    catch (error) {

        console.error(
            "Allocation Error:",
            error
        );


        alert(error.message);

    }

}



// =====================================================
// 8. DELETE BLOOD REQUEST
// =====================================================

async function deleteRequest(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this request?"
        );


    if (!confirmDelete) {

        return;

    }


    try {

        const response =
            await fetch(
                `/api/requests/${id}`,
                {

                    method: "DELETE"

                }
            );


        const result =
            await response.json();


        if (!response.ok) {

            throw new Error(
                result.error ||
                "Delete failed"
            );

        }


        alert(result.message);


        loadRequests();

    }

    catch (error) {

        console.error(
            "Delete Error:",
            error
        );


        alert(error.message);

    }

}



// =====================================================
// 9. LOAD DATA WHEN PAGE OPENS
// =====================================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadDonations();

        loadRequests();

    }
);