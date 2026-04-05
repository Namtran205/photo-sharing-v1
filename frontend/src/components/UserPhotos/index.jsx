import React, { useEffect, useState } from "react";
import {
  Typography,
  Paper,
  Grid,
  Divider,
  Card,
  CardContent,
  CardMedia,
  Link as MuiLink,
  Button,
  Box,
} from "@mui/material";
import { useParams, Link as RouterLink, useNavigate } from "react-router-dom";

import "./styles.css";
import { fetchUser, fetchUserPhotos } from "../../lib/fetchModelData";

const imageMap = {
  "ouster.jpg": require("../../images/ouster.jpg"),
  "malcolm2.jpg": require("../../images/malcolm2.jpg"),
  "malcolm1.jpg": require("../../images/malcolm1.jpg"),
  "ripley1.jpg": require("../../images/ripley1.jpg"),
  "ripley2.jpg": require("../../images/ripley2.jpg"),
  "kenobi1.jpg": require("../../images/kenobi1.jpg"),
  "kenobi2.jpg": require("../../images/kenobi2.jpg"),
  "kenobi3.jpg": require("../../images/kenobi3.jpg"),
  "kenobi4.jpg": require("../../images/kenobi4.jpg"),
  "took1.jpg": require("../../images/took1.jpg"),
  "took2.jpg": require("../../images/took2.jpg"),
};

function formatDateTime(dateTimeStr) {
  try {
    const date = new Date(dateTimeStr);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  } catch (e) {
    return dateTimeStr;
  }
}

function UserPhotos({ advancedFeaturesEnabled }) {
    const { userId, photoId } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [photos, setPhotos] = useState([]);
    const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
      let isMounted = true;
      setLoading(true);
      setError(null);

      Promise.all([fetchUser(userId), fetchUserPhotos(userId)])
        .then(([userData, photoData]) => {
          if (isMounted) {
            setUser(userData);
            setPhotos(photoData);
          }
        })
        .catch((err) => {
          if (isMounted) {
            setError(err.message || "Unable to load photos.");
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

    useEffect(() => {
      if (!advancedFeaturesEnabled || photos.length === 0) {
        return;
      }

      const index = photoId ? photos.findIndex((photo) => photo._id === photoId) : 0;
      if (index >= 0) {
        setCurrentPhotoIndex(index);
      } else if (!photoId) {
        navigate(`/photos/${userId}/${photos[0]._id}`, { replace: true });
      } else {
        setError("Photo not found.");
      }
    }, [advancedFeaturesEnabled, photoId, photos, navigate, userId]);

    const handlePrevious = () => {
      if (currentPhotoIndex > 0) {
        navigate(`/photos/${userId}/${photos[currentPhotoIndex - 1]._id}`);
      }
    };

    const handleNext = () => {
      if (currentPhotoIndex < photos.length - 1) {
        navigate(`/photos/${userId}/${photos[currentPhotoIndex + 1]._id}`);
      }
    };

    if (loading) {
      return <Typography>Loading photos...</Typography>;
    }

    if (error) {
      return <Typography color="error">{error}</Typography>;
    }

    if (!user) {
      return <Typography color="error">User not found</Typography>;
    }

    if (!photos || photos.length === 0) {
      return (
        <Typography variant="body1" className="userphotos-empty">
          No photos for this user.
        </Typography>
      );
    }

    const selectedPhoto = advancedFeaturesEnabled ? photos[currentPhotoIndex] : null;

    return (
      <div className="userphotos-container">
        <Typography variant="h5" className="userphotos-header">
          Photos
        </Typography>
        {advancedFeaturesEnabled ? (
          <>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="subtitle1">
                Photo {currentPhotoIndex + 1} of {photos.length}
              </Typography>
              <Box>
                <Button
                  variant="outlined"
                  onClick={handlePrevious}
                  disabled={currentPhotoIndex === 0}
                  sx={{ mr: 1 }}
                >
                  Previous
                </Button>
                <Button
                  variant="outlined"
                  onClick={handleNext}
                  disabled={currentPhotoIndex === photos.length - 1}
                >
                  Next
                </Button>
              </Box>
            </Box>
            <Grid container spacing={2} className="userphotos-grid">
              <Grid item xs={12} key={selectedPhoto._id}>
                <Paper className="userphotos-photo-container">
                  <Card>
                    <CardMedia
                      component="img"
                      height="500"
                      image={imageMap[selectedPhoto.file_name]}
                      alt="Photo"
                      className="userphotos-image"
                    />
                    <CardContent>
                      <Typography variant="body2" color="textSecondary">
                        Date: {formatDateTime(selectedPhoto.date_time)}
                      </Typography>

                      <Divider style={{ margin: '16px 0' }} />

                      <Typography variant="h6" className="userphotos-comments-header">
                        Comments
                      </Typography>

                      {selectedPhoto.comments && selectedPhoto.comments.length > 0 ? (
                        selectedPhoto.comments.map((comment) => (
                          <Paper
                            key={comment._id}
                            className="userphotos-comment"
                            elevation={0}
                          >
                            <Typography variant="body2" color="textSecondary">
                              <strong>
                                <MuiLink
                                  component={RouterLink}
                                  to={`/users/${comment.user._id}`}
                                  underline="hover"
                                >
                                  {comment.user.first_name} {comment.user.last_name}
                                </MuiLink>
                              </strong>
                              {' - '}
                              {formatDateTime(comment.date_time)}
                            </Typography>
                            <Typography variant="body2" className="userphotos-comment-text">
                              {comment.comment}
                            </Typography>
                          </Paper>
                        ))
                      ) : (
                        <Typography variant="body2" color="textSecondary">
                          No comments yet.
                        </Typography>
                      )}
                    </CardContent>
                  </Card>
                </Paper>
              </Grid>
            </Grid>
          </>
        ) : (
          <Grid container spacing={2} className="userphotos-grid">
            {photos.map((photo) => (
              <Grid item xs={12} key={photo._id}>
                <Paper className="userphotos-photo-container">
                  <Card>
                    <CardMedia
                      component="img"
                      height="400"
                      image={imageMap[photo.file_name]}
                      alt="Photo"
                      className="userphotos-image"
                    />
                    <CardContent>
                      <Typography variant="body2" color="textSecondary">
                        Date: {formatDateTime(photo.date_time)}
                      </Typography>

                      <Divider style={{ margin: '16px 0' }} />

                      <Typography variant="h6" className="userphotos-comments-header">
                        Comments
                      </Typography>

                      {photo.comments && photo.comments.length > 0 ? (
                        photo.comments.map((comment) => (
                          <Paper
                            key={comment._id}
                            className="userphotos-comment"
                            elevation={0}
                          >
                            <Typography variant="body2" color="textSecondary">
                              <strong>
                                <MuiLink
                                  component={RouterLink}
                                  to={`/users/${comment.user._id}`}
                                  underline="hover"
                                >
                                  {comment.user.first_name} {comment.user.last_name}
                                </MuiLink>
                              </strong>
                              {' - '}
                              {formatDateTime(comment.date_time)}
                            </Typography>
                            <Typography variant="body2" className="userphotos-comment-text">
                              {comment.comment}
                            </Typography>
                          </Paper>
                        ))
                      ) : (
                        <Typography variant="body2" color="textSecondary">
                          No comments yet.
                        </Typography>
                      )}
                    </CardContent>
                  </Card>
                </Paper>
              </Grid>
            ))}
          </Grid>
        )}
      </div>
    );
}

export default UserPhotos;
