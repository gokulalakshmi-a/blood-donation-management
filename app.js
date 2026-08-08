// =====================================================
// BLOOD TRACKER - NODE.JS + MONGODB BACKEND
// =====================================================

const express = require("express");

const {
    MongoClient,
    ObjectId
} = require("mongodb");

const cors = require("cors");


// =====================================================
// CREATE EXPRESS APP
// =====================================================

const app = express();


// =====================================================
// MIDDLEWARE
// =====================================================

app.use(cors());

app.use(express.json());


// Serve frontend from public folder

app.use(
    express.static("public")
);


// =====================================================
// MONGODB CONFIGURATION
// =====================================================

const mongoURL =
    "mongodb://127.0.0.1:27017";

const databaseName =
    "blood_tracker";


const client =
    new MongoClient(mongoURL);


let db;


// =====================================================
// CONNECT TO MONGODB
// =====================================================

async function connectDatabase() {

    try {

        await client.connect();


        db =
            client.db(databaseName);


        console.log(
            "MongoDB connected successfully!"
        );

    }

    catch (error) {

        console.error(
            "MongoDB connection error:",
            error
        );

    }

}


connectDatabase();



// =====================================================
// HOME ROUTE
// =====================================================

app.get("/", function (req, res) {

    res.sendFile(
        __dirname + "/public/index.html"
    );

});



// =====================================================
// ADD BLOOD DONATION
// =====================================================

app.post(
    "/api/donations",
    async function (req, res) {

        try {

            const {
                bloodType,
                amount
            } = req.body;


            if (
                !bloodType ||
                !amount
            ) {

                return res.status(400).json({

                    error:
                        "Blood type and amount are required"

                });

            }


            await db
                .collection("donations")
                .insertOne({

                    bloodType:
                        bloodType,

                    amount:
                        Number(amount),

                    date:
                        new Date()

                });


            res.json({

                message:
                    "Donation added successfully!"

            });

        }

        catch (error) {

            console.error(error);


            res.status(500).json({

                error:
                    error.message

            });

        }

    }
);



// =====================================================
// GET DONATIONS
// =====================================================

app.get(
    "/api/donations",
    async function (req, res) {

        try {

            const donations =
                await db
                    .collection("donations")
                    .find({})
                    .sort({
                        date: -1
                    })
                    .toArray();


            res.json(donations);

        }

        catch (error) {

            console.error(error);


            res.status(500).json({

                error:
                    error.message

            });

        }

    }
);



// =====================================================
// ADD BLOOD REQUEST
// =====================================================

app.post(
    "/api/requests",
    async function (req, res) {

        try {

            const {
                name,
                bloodType,
                amount
            } = req.body;


            if (
                !name ||
                !bloodType ||
                !amount
            ) {

                return res.status(400).json({

                    error:
                        "Name, blood type and amount are required"

                });

            }


            await db
                .collection("requests")
                .insertOne({

                    name:
                        name,

                    bloodType:
                        bloodType,

                    amount:
                        Number(amount),

                    allocated:
                        false,

                    date:
                        new Date()

                });


            res.json({

                message:
                    "Blood request added successfully!"

            });

        }

        catch (error) {

            console.error(error);


            res.status(500).json({

                error:
                    error.message

            });

        }

    }
);



// =====================================================
// GET BLOOD REQUESTS
// =====================================================

app.get(
    "/api/requests",
    async function (req, res) {

        try {

            const requests =
                await db
                    .collection("requests")
                    .find({})
                    .sort({
                        date: -1
                    })
                    .toArray();


            res.json(requests);

        }

        catch (error) {

            console.error(error);


            res.status(500).json({

                error:
                    error.message

            });

        }

    }
);



// =====================================================
// DELETE BLOOD REQUEST
// =====================================================

app.delete(
    "/api/requests/:id",
    async function (req, res) {

        try {

            const id =
                req.params.id;


            await db
                .collection("requests")
                .deleteOne({

                    _id:
                        new ObjectId(id)

                });


            res.json({

                message:
                    "Blood request deleted successfully!"

            });

        }

        catch (error) {

            console.error(error);


            res.status(500).json({

                error:
                    error.message

            });

        }

    }
);



// =====================================================
// ALLOCATE BLOOD REQUEST
// =====================================================

app.put(
    "/api/requests/:id/allocate",
    async function (req, res) {

        try {

            const id =
                req.params.id;


            // Find request

            const request =
                await db
                    .collection("requests")
                    .findOne({

                        _id:
                            new ObjectId(id)

                    });


            if (!request) {

                return res.status(404).json({

                    error:
                        "Request not found"

                });

            }


            // Check already allocated

            if (
                request.allocated === true
            ) {

                return res.status(400).json({

                    error:
                        "Request already allocated"

                });

            }


            // Find matching donations

            const donations =
                await db
                    .collection("donations")
                    .find({

                        bloodType:
                            request.bloodType,

                        amount: {
                            $gt: 0
                        }

                    })
                    .sort({
                        date: 1
                    })
                    .toArray();


            let requiredAmount =
                Number(request.amount);


            let availableAmount = 0;


            donations.forEach(
                function (donation) {

                    availableAmount +=
                        Number(
                            donation.amount
                        );

                }
            );


            // Check available blood

            if (
                availableAmount <
                requiredAmount
            ) {

                return res.status(400).json({

                    error:
                        "Not enough blood available"

                });

            }


            // Deduct blood from donations

            for (
                const donation of donations
            ) {

                if (
                    requiredAmount <= 0
                ) {

                    break;

                }


                const donationAmount =
                    Number(
                        donation.amount
                    );


                if (
                    donationAmount <=
                    requiredAmount
                ) {

                    await db
                        .collection("donations")
                        .updateOne(

                            {
                                _id:
                                    donation._id
                            },

                            {
                                $set: {
                                    amount: 0
                                }
                            }

                        );


                    requiredAmount -=
                        donationAmount;

                }

                else {

                    await db
                        .collection("donations")
                        .updateOne(

                            {
                                _id:
                                    donation._id
                            },

                            {
                                $set: {

                                    amount:
                                        donationAmount -
                                        requiredAmount

                                }

                            }

                        );


                    requiredAmount = 0;

                }

            }


            // Mark request allocated

            await db
                .collection("requests")
                .updateOne(

                    {
                        _id:
                            new ObjectId(id)
                    },

                    {
                        $set: {

                            allocated:
                                true,

                            allocatedDate:
                                new Date()

                        }

                    }

                );


            res.json({

                message:
                    "Blood allocated successfully!"

            });

        }

        catch (error) {

            console.error(error);


            res.status(500).json({

                error:
                    error.message

            });

        }

    }
);



// =====================================================
// START SERVER
// =====================================================

app.listen(
    3000,
    function () {

        console.log(
            "Server running at http://localhost:3000"
        );

    }
);