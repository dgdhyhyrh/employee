import { Box, Button, TextField, Typography } from "@mui/material";
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Add = () => {
  const navigate = useNavigate();
  const [inputs, setInputs] = useState({
    EmpName: "",
    designation: "",
    empId: "",
    img_url: ""
  });

  const inputHandler = (e) => {
    setInputs({ ...inputs, [e.target.name]: e.target.value });
  };

  const addData = async () => {
    try {
      await axios.post("http://localhost:5000/add", inputs);
      alert("Employee added successfully");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Error adding data");
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "90vh", bgcolor: "#f9f9f9" }}>
      <Typography variant="h4" gutterBottom>Add Employee</Typography>

      <Box component="form" sx={{ display: "flex", flexDirection: "column", gap: 2, width: { xs: "90%", sm: "400px", md: "600px" }, p: 3, bgcolor: "white", boxShadow: 3, borderRadius: 2 }}>
        <TextField label="Employee Name" onChange={inputHandler} name="EmpName" value={inputs.EmpName} fullWidth />
        <TextField label="Designation" onChange={inputHandler} name="designation" value={inputs.designation} multiline rows={2} fullWidth />
        <TextField label="Employee ID" onChange={inputHandler} name="empId" value={inputs.empId} fullWidth />
        <TextField label="Photo URL" onChange={inputHandler} name="img_url" value={inputs.img_url} fullWidth />
        <Button variant="contained" color="primary" onClick={addData}>Submit</Button>
      </Box>
    </Box>
  );
};

export default Add;
