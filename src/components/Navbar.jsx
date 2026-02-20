import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <AppBar position="sticky" sx={{ background: "#0f172a" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>

        {/* LOGO */}
        <Typography
          variant="h6"
          fontWeight="bold"
          component={Link}
          to="/"
          sx={{
            textDecoration: "none",
            color: "white",
          }}
        >
          PORTFOLIO
        </Typography>

        {/* MENU */}
        <div>
          <Button color="inherit" component={Link} to="/">
            HOME
          </Button>

          <Button color="inherit" component={Link} to="/about">
            ABOUT
          </Button>

          <Button color="inherit" component={Link} to="/skills">
            SKILLS
          </Button>

          <Button color="inherit" component={Link} to="/projects">
            PROJECTS
          </Button>

          <Button color="inherit" component={Link} to="/education">
            EDUCATION
          </Button>

          <Button color="inherit" component={Link} to="/contact">
            CONTACT
          </Button>
        </div>

      </Toolbar>
    </AppBar>
  );
}

export default Navbar;