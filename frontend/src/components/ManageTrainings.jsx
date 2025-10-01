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
    duration,
} from "@mui/material";

const ManageTrainings = () => {
    const [trainings, setTrainings] = useState([]);
    const [editingTrainingId, setEditingTrainingId] = useState(null);
    const [editedTraining, setEditedTraining] = useState({});
    const [expandedTrainingIds, setExpandedTrainingIds] = useState([]);

    const token = localStorage.getItem("token"); // Admin JWT

    useEffect(() => {
        fetchTrainings();
    }, []);

    const fetchTrainings = () => {
        axios
            .get("http://localhost:4000/api/trainings")
            .then((res) => setTrainings(res.data))
            .catch((err) => console.error(err));
    };

    const handleEditClick = (job) => {
        setEditingTrainingId(job._id);
        setEditedTraining(job);
    };

    const handleSave = async (id) => {
        try {
            await axios.put(`http://localhost:4000/api/trainings/${id}`, editedTraining, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setEditingTrainingId(null);
            fetchTrainings();
        } catch (err) {
            console.error(err.response?.data || err.message);
            alert("Failed to update training");
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm("Are you sure you want to delete this training?")) {
            try {
                await axios.delete(`http://localhost:4000/api/trainings/${id.trim()}`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                fetchTrainings();
            } catch (err) {
                console.error(err.response?.data || err.message);
                alert("Failed to delete training");
            }
        }
    };

    const toggleExpand = (id) => {
        setExpandedTrainingIds((prev) =>
            prev.includes(id)
                ? prev.filter((trainingId) => trainingId !== id)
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
                Manage Training
            </Typography>

            <Stack spacing={3}>
                {trainings.map((training) => {
                    const isEditing = editingTrainingId === training._id;
                    const isExpanded = expandedTrainingIds.includes(training._id);
                    const shouldShowLearnMore = training.description.length > 100;

                    return (
                        <Card key={training._id} elevation={3}>
                            <CardContent>
                                {isEditing ? (
                                    <Stack spacing={2}>
                                        <TextField
                                            label="Title"
                                            fullWidth
                                            value={editedTraining.title}
                                            onChange={(e) =>
                                                setEditedTraining({ ...editedTraining, title: e.target.value })
                                            }
                                        />
                                        <TextField
                                            label="Description"
                                            multiline
                                            fullWidth
                                            rows={isExpanded ? 6 : 2}
                                            value={editedTraining.description}
                                            onChange={(e) =>
                                                setEditedTraining({ ...editedTraining, description: e.target.value })
                                            }
                                        />
                                        <TextField
                                            label="Duration"
                                            fullWidth
                                            value={editedTraining.duration}
                                            onChange={(e) =>
                                                setEditedTraining({ ...editedTraining, duration: e.target.value })
                                            }
                                        />
                                        <TextField
                                            label="Location"
                                            multiline
                                            rows={isExpanded ? 6 : 2}
                                            fullWidth
                                            value={editedTraining.location}
                                            onChange={(e) =>
                                                setEditedTraining({
                                                    ...editedTraining,
                                                    location: e.target.value,
                                                })
                                            }
                                        />
                                        <TextField
                                            label="Start Date"
                                            type="date"
                                            fullWidth
                                            value={editedTraining.startDate}
                                            onChange={(e) =>
                                                setEditedTraining({ ...editedTraining, startDate: e.target.value })
                                            }
                                            InputLabelProps={{ shrink: true }}
                                        />

                                        <TextField
                                            label="End Date"
                                            type="date"
                                            fullWidth
                                            value={editedTraining.endDate}
                                            onChange={(e) =>
                                                setEditedTraining({ ...editedTraining, endDate: e.target.value })
                                            }
                                            InputLabelProps={{ shrink: true }}
                                        />
                                    </Stack>
                                ) : (
                                    <>
                                        <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                                            {training.title}
                                        </Typography>

                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                            {isExpanded
                                                ? training.description
                                                : `${training.description.slice(0, 100)}${training.description.length > 100 ? "..." : ""
                                                }`}
                                            {shouldShowLearnMore && (
                                                <Button
                                                    size="small"
                                                    variant="text"
                                                    sx={{ textTransform: "none", ml: 1 }}
                                                    onClick={() => toggleExpand(training._id)}
                                                >
                                                    {isExpanded ? "Show Less" : "Learn More"}
                                                </Button>
                                            )}
                                        </Typography>
                                        <Typography variant="body1" sx={{ mt: 1 }}>
                                            <strong>Duration:</strong>{training.duration}
                                        </Typography>
                                        <Typography variant="body1" sx={{ mt: 1 }}>
                                            <strong>Location:</strong>{training.location}
                                        </Typography>
                                        <Typography variant="body1" sx={{ mt: 1 }}>
                                            StartDate:{training.startDate}
                                        </Typography>
                                        <Typography variant="body1">
                                            EndDate:{training.endDate}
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
                                            onClick={() => handleSave(training._id)}
                                        >
                                            Save
                                        </Button>
                                        <Button
                                            size="small"
                                            variant="outlined"
                                            color="secondary"
                                            onClick={() => setEditingTrainingId(null)}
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
                                            onClick={() => handleEditClick(training)}
                                        >
                                            Edit
                                        </Button>
                                        <Button
                                            size="small"
                                            variant="outlined"
                                            color="error"
                                            onClick={() => handleDelete(training._id)}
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

export default ManageTrainings;
