import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Container,
  Typography,
  Card,
  CardContent,
  CardActions,
  Button,
  Stack,
  TextField,
} from "@mui/material";

const ManageSchemes = () => {
  const [schemes, setSchemes] = useState([]);
  const [editingSchemeId, setEditingSchemeId] = useState(null);
  const [editedScheme, setEditedScheme] = useState({});
  const [expandedSchemeIds, setExpandedSchemeIds] = useState([]);

  const token = localStorage.getItem("token"); 

  useEffect(() => {
    fetchSchemes();
  }, []);

  const fetchSchemes = () => {
    axios
      .get("http://localhost:4000/api/schemes")
      .then((res) => setSchemes(res.data))
      .catch((err) => console.error(err));
  };

  const handleEditClick = (scheme) => {
    setEditingSchemeId(scheme._id);
    setEditedScheme(scheme);
  };

  const handleSave = async (id) => {
    try {
      await axios.put(`http://localhost:4000/api/schemes/${id}`, editedScheme, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEditingSchemeId(null);
      fetchSchemes();
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Failed to update schemes");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this scheme?")) {
      try {
        await axios.delete(`http://localhost:4000/api/schemes/${id.trim()}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        fetchSchemes();
      } catch (err) {
        console.error(err.response?.data || err.message);
        alert("Failed to delete scheme");
      }
    }
  };

  const toggleExpand = (id) => {
    setExpandedSchemeIds((prev) =>
      prev.includes(id)
        ? prev.filter((schemeId) => schemeId !== id)
        : [...prev, id]
    );
  };

  return (
    <Container maxWidth="md" sx={{ pt: 10, pb: 6 }}>
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{ fontWeight: "bold", color: "primary.main", mb: 4 }}
      >
        Manage Schemes
      </Typography>

      <Stack spacing={3}>
        {schemes.map((scheme) => {
          const isEditing = editingSchemeId === scheme._id;
          const isExpanded = expandedSchemeIds.includes(scheme._id);
          const shouldShowLearnMore = scheme.description.length > 100;

          return (
            <Card key={scheme._id} elevation={3}>
              <CardContent>
                {isEditing ? (
                  <Stack spacing={2}>
                    <TextField
                      label="Name"
                      fullWidth
                      value={editedScheme.title}
                      onChange={(e) =>
                        setEditedScheme({ ...editedScheme, name: e.target.value })
                      }
                    />
                    <TextField
                      label="Description"
                      multiline
                      rows={isExpanded ? 6 : 2}
                      fullWidth
                      value={editedScheme.description}
                      onChange={(e) =>
                        setEditedScheme({
                          ...editedScheme,
                          description: e.target.value,
                        })
                      }
                    />
                     <TextField
                      label="Eligibility"
                      fullWidth
                      value={editedScheme.eligibility}
                      onChange={(e) =>
                        setEditedScheme({ ...editedScheme, eligibility: e.target.value })
                      }
                    />
                    <TextField
                      label="LastDate"
                      type="date"
                      fullWidth
                      value={editedScheme.lastdate}
                      onChange={(e) =>
                        setEditedScheme({ ...editedScheme, lastDate: e.target.value })
                      }
                    />
                  </Stack>
                ) : (
                  <>
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                      {scheme.name}
                    </Typography>

                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      {isExpanded
                        ? scheme.description
                        : `${scheme.description.slice(0, 100)}${
                            scheme.description.length > 100 ? "..." : ""
                          }`}
                      {shouldShowLearnMore && (
                        <Button
                          size="small"
                          variant="text"
                          sx={{ textTransform: "none", ml: 1 }}
                          onClick={() => toggleExpand(scheme._id)}
                        >
                          {isExpanded ? "Show Less" : "Learn More"}
                        </Button>
                      )}
                    </Typography>

                    <Typography variant="body1" sx={{ mt: 1 }}>
                      <strong>Eligibility:</strong>{scheme.eligibility}
                    </Typography>
                    <Typography variant="body1">
                      <strong>LastDate:</strong>{scheme.lastDate}
                    </Typography>
                  </>
                )}
              </CardContent>

              <CardActions>
                {isEditing ? (
                  <>
                    <Button
                      size="small"
                      variant="contained"
                      color="primary"
                      onClick={() => handleSave(scheme._id)}
                    >
                      Save
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      color="secondary"
                      onClick={() => setEditingSchemeId(null)}
                    >
                      Cancel
                    </Button>
                  </>
                ) : (
                  <>
                    <Button
                      size="small"
                      variant="contained"
                      color="primary"
                      onClick={() => handleEditClick(scheme)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      color="error"
                      onClick={() => handleDelete(scheme._id)}
                    >
                      Delete
                    </Button>
                  </>
                )}
              </CardActions>
            </Card>
          );
        })}
      </Stack>
    </Container>
  );
};

export default ManageSchemes;
