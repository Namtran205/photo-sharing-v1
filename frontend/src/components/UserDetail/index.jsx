import React, { useEffect, useState } from "react";
import {
  Typography,
  Paper,
  Grid,
  Button,
} from "@mui/material";
import { useParams, Link as RouterLink } from "react-router-dom";

import "./styles.css";
import { fetchUser } from "../../lib/fetchModelData";

function UserDetail() {
    const { userId } = useParams();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
      let isMounted = true;
      setLoading(true);
      setError(null);

      fetchUser(userId)
        .then((data) => {
          if (isMounted) {
            setUser(data);
          }
        })
        .catch((err) => {
          if (isMounted) {
            setError(err.message || "Unable to load user details.");
          }
        })
        .finally(() => {
          if (isMounted) {
            setLoading(false);
          }
        });

      return () => {
        isMounted = false;
      };
    }, [userId]);

    if (loading) {
      return <Typography>Loading user details...</Typography>;
    }

    if (error) {
      return <Typography color="error">{error}</Typography>;
    }

    if (!user) {
      return <Typography color="error">User not found</Typography>;
    }

    return (
      <div className="userdetail-container">
        <Paper className="userdetail-paper">
          <Typography variant="h4" className="userdetail-name">
            {user.first_name} {user.last_name}
          </Typography>
          
          <Grid container spacing={2} className="userdetail-grid">
            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle1" className="userdetail-label">
                <strong>Location:</strong>
              </Typography>
              <Typography variant="body1">
                {user.location}
              </Typography>
            </Grid>

            <Grid item xs={12} sm={6}>
              <Typography variant="subtitle1" className="userdetail-label">
                <strong>Occupation:</strong>
              </Typography>
              <Typography variant="body1">
                {user.occupation}
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Typography variant="subtitle1" className="userdetail-label">
                <strong>Description:</strong>
              </Typography>
              <Typography variant="body1">
                {user.description}
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Button
                variant="contained"
                color="primary"
                component={RouterLink}
                to={`/photos/${userId}`}
              >
                View Photos
              </Button>
            </Grid>
          </Grid>
        </Paper>
      </div>
    );
}

export default UserDetail;
