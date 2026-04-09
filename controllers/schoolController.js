import db from "../config/db.js";
import getDistance from "../utils/distance.js";

// Add School
export const addSchool = (req, res) => {
  const {
    name,
    address,
    latitude,
    longitude,
    city,
    state,
    pincode,
    description,
  } = req.body;

  // Required fields
  if (!name || !address || !latitude || !longitude) {
    return res.status(400).json({ message: "Required fields missing" });
  }

  // Validate coordinates
  if (isNaN(latitude) || isNaN(longitude)) {
    return res.status(400).json({ message: "Invalid coordinates" });
  }

  const sql = `
    INSERT INTO schools 
    (name, address, latitude, longitude, city, state, pincode, description)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      name,
      address,
      latitude,
      longitude,
      city || null,
      state || null,
      pincode || null,
      description || null,
    ],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.status(201).json({
        message: "School added successfully",
        id: result.insertId,
      });
    }
  );
};

// List Schools (Sorted by Distance)
export const listSchools = (req, res) => {
  const { latitude, longitude } = req.query;

  if (!latitude || !longitude) {
    return res.status(400).json({ message: "Latitude & Longitude required" });
  }

  db.query("SELECT * FROM schools", (err, results) => {
    if (err) return res.status(500).json(err);

    const sorted = results
      .map((school) => ({
        ...school,
        distance: getDistance(
          Number(latitude),
          Number(longitude),
          school.latitude,
          school.longitude
        ),
      }))
      .sort((a, b) => a.distance - b.distance);

    res.json(sorted);
  });
};