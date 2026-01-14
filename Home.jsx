import { useEffect, useState } from "react";
import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Grid,
  Typography,
  Box,
} from "@mui/material";
import axios from "axios";

const dummyData = [
  { EmpName: "John Doe", designation: "Software Engineer", empId: "EMP001", img_url: "https://randomuser.me/api/portraits/men/1.jpg" },
  { EmpName: "Jane Smith", designation: "Product Manager", empId: "EMP002", img_url: "https://randomuser.me/api/portraits/women/2.jpg" },
  { EmpName: "Michael Johnson", designation: "UI/UX Designer", empId: "EMP003", img_url: "https://randomuser.me/api/portraits/men/3.jpg" },
  { EmpName: "Emily Davis", designation: "QA Engineer", empId: "EMP004", img_url: "https://randomuser.me/api/portraits/women/4.jpg" },
  { EmpName: "David Wilson", designation: "DevOps Engineer", empId: "EMP005", img_url: "https://randomuser.me/api/portraits/men/5.jpg" }
];

const Home = () => {
  // Initialize with dummy data
  const [data, setData] = useState(dummyData);

  useEffect(() => {
    axios
      .get("http://localhost:5000/get")
      .then((res) => {
        if (res.data.length > 0) {
          setData(res.data); // Use backend data if available
        }
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  const deleteData = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/delete/${id}`);
      setData(data.filter((item) => item._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 } }}>
      <Typography variant="h4" sx={{ mb: 4, textAlign: "center", fontWeight: "bold" }}>
        Employee List
      </Typography>

      <Grid container spacing={4}>
        {data.length === 0 ? (
          <Typography variant="h6" sx={{ textAlign: "center", width: "100%" }}>
            No employees found.
          </Typography>
        ) : (
          data.map((val, index) => (
            <Grid item xs={12} sm={6} md={4} key={val._id || index}>
              <Card sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
                <CardMedia
                  component="img"
                  height="180"
                  image={val.img_url || "https://via.placeholder.com/150"}
                  alt={val.EmpName}
                />
                <CardContent sx={{ flexGrow: 1 }}>
                  <Typography gutterBottom variant="h5">{val.EmpName}</Typography>
                  <Typography variant="body1" color="text.secondary">{val.designation}</Typography>
                  <Typography variant="body2" color="text.secondary">ID: {val.empId}</Typography>
                </CardContent>
                <CardActions sx={{ justifyContent: "center" }}>
                  <Button
                    size="small"
                    variant="contained"
                    color="error"
                    onClick={() => deleteData(val._id)}
                    disabled={!val._id} // Disable delete if it's dummy data
                  >
                    Delete
                  </Button>
                  <Button size="small" variant="contained" color="primary">
                    Update
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))
        )}
      </Grid>
    </Box>
  );
};

export default Home;
