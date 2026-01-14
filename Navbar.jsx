import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <AppBar position="static" sx={{ backgroundColor: "#6a1b9a" }}>
      <Toolbar>
        <Typography
          variant="h6"
          component="div"
          sx={{ flexGrow: 1, fontWeight: "bold" }}
        >
          Employee Management
        </Typography>

        <Box>
          <Button color="inherit" component={Link} to="/" sx={{ textTransform: "none" }}>
            Home
          </Button>
          <Button color="inherit" component={Link} to="/add" sx={{ textTransform: "none" }}>
            Add
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
