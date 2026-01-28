export const getData = async (req, res) => {
  try {
    res.status(200).json({
      message: "Data fetched successfully",
      userId: req.headers.userid,
      ip: req.ip
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching data"
    });
  }
};
