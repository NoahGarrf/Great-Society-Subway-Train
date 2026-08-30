// Noah's Great Society - Subway Builder
(function () {
    const api = window.SubwayBuilderAPI;

    if (!api) {
        console.error("[Noah's Great Society] SubwayBuilderAPI not found!");
        return;
    }

    console.log("[Noah's Great Society] Loading...");

    api.trains.registerTrainType({
        id: "gsm",
        name: "Great Society Metro",
        description: "Generic heavy rail metro train based off Great Society Metro trains typically used in systems built in the 1960s and later",

        stats: {
            // Performance
            maxSpeed: 31.3,
            maxAcceleration: 1.25,
            maxDeceleration: 0.98,
            maxLateralAcceleration: 1.00,
            maxSlopePercentage: 5.5,
            maxSpeedLocalStation: 14,
            crossoverSpeed: 6.7,
            stopTimeSeconds: 25,
			turnaroundTimeSeconds: 90,

            // Track geometry
            minTurnRadius: 45,
            minStationTurnRadius: 900,
            parallelTrackSpacing: 3.76,
            trackClearance: 1.0,

            // Rolling stock
            minCars: 4,
            maxCars: 8,
            carsPerCarSet: 2,
            capacityPerCar: 200,
            carLength: 22.86,
            trainWidth: 3.09,
            minStationLength: 100,
            maxStationLength: 190,

            // Costs
            carCost: 2750000,
            baseTrackCost: 35000,
            baseStationCost: 65000000,
            trainOperationalCostPerHour: 215,
            carOperationalCostPerHour: 22,
            trackMaintenanceCostPerMeter: 360,
            stationMaintenanceCostPerYear: 320,

            // Capacity
            tphLimit: 42
        },

        compatibleTrackTypes: [
            "gsm"
        ],

        appearance: {
            color: "#9D9F9C"
        },

        elevationMultipliers: {
            DEEP_BORE: 4.6,
            STANDARD_TUNNEL: 2.02,
            CUT_AND_COVER: 1.01,
            AT_GRADE: 0.3,
            ELEVATED: 0.81,
            TRENCHED: 0.51,
            RAMP: 0.51
        },

        allowGradeCrossing: false,

        portalCost: 15000000,
        rampCost: 5000000,
        maxOverpassSpan: 50
    });

    console.log("[Noah's Great Society] Great Society Metro registered!");
})();