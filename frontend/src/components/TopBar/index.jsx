import React, { useEffect, useState } from "react";
import { AppBar, Toolbar, Typography, Box, Checkbox, FormControlLabel } from "@mui/material";
import { useLocation } from "react-router-dom";

import "./styles.css";
import { fetchUser } from "../../lib/fetchModelData";

function TopBar({ advancedFeaturesEnabled, onAdvancedFeaturesChange }) {
    const location = useLocation();
    const [contextText, setContextText] = useState("Photo Sharing App");

    useEffect(() => {
      const pathParts = location.pathname.split('/').filter(p => p);
      if (pathParts.length === 0 || (pathParts[0] === 'users' && pathParts.length === 1)) {
        setContextText("Users");
        return;
      }

      const userId = pathParts[1];
      if (!userId) {
        setContextText("Photo Sharing App");
        return;
      }

      fetchUser(userId)
        .then((user) => {
          if (!user) {
            setContextText("Users");
            return;
          }
          if (pathParts[0] === 'users') {
            setContextText(`${user.first_name} ${user.last_name}`);
          } else if (pathParts[0] === 'photos') {
            setContextText(`Photos of ${user.first_name} ${user.last_name}`);
          } else {
            setContextText("Photo Sharing App");
          }
        })
        .catch(() => {
          setContextText("Photo Sharing App");
        });
    }, [location.pathname]);

    const handleAdvancedFeatures = (event) => {
      if (typeof onAdvancedFeaturesChange === 'function') {
        onAdvancedFeaturesChange(event.target.checked);
      }
    };

    return (
      <AppBar className="topbar-appBar" position="absolute">
        <Toolbar>
          <Typography variant="h6" color="inherit" className="topbar-left">
            Trần Hoàng Nam
          </Typography>
          
          <Box sx={{ flexGrow: 1 }} />
          
          <Box className="topbar-center">
            <Typography variant="h6" color="inherit">
              {contextText}
            </Typography>
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          <FormControlLabel
            control={
              <Checkbox
                checked={advancedFeaturesEnabled}
                onChange={handleAdvancedFeatures}
                color="default"
              />
            }
            label={
              <Typography variant="body2" color="inherit" style={{ whiteSpace: 'nowrap' }}>
                Advanced Features
              </Typography>
            }
            className="topbar-advanced-checkbox"
          />
        </Toolbar>
      </AppBar>
    );
}

export default TopBar;
