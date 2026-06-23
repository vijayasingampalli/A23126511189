const express = require("express");
const axios = require("axios");
const dotenv = require("dotenv");
const scheduleVehicles = require("./scheduler");

dotenv.config();

const app = express();

const BASE_URL =
  "http://4.224.186.213/evaluation-service";

const token = process.env.TOKEN;

app.get("/schedule", async (req, res) => {
  try {
    const depotsResponse = await axios.get(
      `${BASE_URL}/depots`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const vehiclesResponse = await axios.get(
      `${BASE_URL}/vehicles`,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const depots = depotsResponse.data.depots;
    const vehicles = vehiclesResponse.data.vehicles;

    let result = [];

    for (const depot of depots) {
      const schedule = scheduleVehicles(
        vehicles,
        depot.MechanicHours
      );

      result.push({
        depotId: depot.ID,
        mechanicHours: depot.MechanicHours,
        totalImpact: schedule.totalImpact,
        selectedVehicles: schedule.selectedVehicles
      });
    }

    res.json(result);
  } catch (err) {
    console.log(err.message);
    res.status(500).json({
      error: err.message
    });
  }
});

module.exports = app;