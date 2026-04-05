import React, { useEffect, useState } from "react";
import {
  Divider,
  List,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";

import "./styles.css";
import { fetchUserList } from "../../lib/fetchModelData";

function UserList () {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
      let isMounted = true;

      fetchUserList()
        .then((data) => {
          if (isMounted) setUsers(data);
        })
        .catch((err) => {
          if (isMounted) setError(err.message || "Unable to load users.");
        })
        .finally(() => {
          if (isMounted) setLoading(false);
        });

      return () => {
        isMounted = false;
      };
    }, []);

    if (loading) {
      return <Typography>Loading users...</Typography>;
    }

    if (error) {
      return <Typography color="error">{error}</Typography>;
    }

    if (!users || users.length === 0) {
      return <Typography>No users found.</Typography>;
    }

    return (
      <div>
        <Typography variant="h6" className="userlist-header">
          Users
        </Typography>
        <List component="nav">
          {users.map((item) => (
            <div key={item._id}>
              <ListItem
                button
                component={Link}
                to={`/users/${item._id}`}
              >
                <ListItemText 
                  primary={`${item.first_name} ${item.last_name}`}
                  secondary={item.location}
                />
              </ListItem>
              <Divider />
            </div>
          ))}
        </List>
      </div>
    );
}

export default UserList;
