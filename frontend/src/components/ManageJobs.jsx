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

const ManageJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [editingJobId, setEditingJobId] = useState(null);
  const [editedJob, setEditedJob] = useState({});
  const [expandedJobIds, setExpandedJobIds] = useState([]);

  const token = localStorage.getItem("token"); // Admin JWT

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = () => {
    axios
      .get("http://localhost:4000/api/jobs")
      .then((res) => setJobs(res.data))
      .catch((err) => console.error(err));
  };

  const handleEditClick = (job) => {
    setEditingJobId(job._id);
    setEditedJob(job);
  };

  const handleSave = async (id) => {
    try {
      await axios.put(`http://localhost:4000/api/jobs/${id}`, editedJob, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEditingJobId(null);
      fetchJobs();
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert("Failed to update job");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this job?")) {
      try {
        await axios.delete(`http://localhost:4000/api/jobs/${id.trim()}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        fetchJobs();
      } catch (err) {
        console.error(err.response?.data || err.message);
        alert("Failed to delete job");
      }
    }
  };

  const toggleExpand = (id) => {
    setExpandedJobIds((prev) =>
      prev.includes(id)
        ? prev.filter((jobId) => jobId !== id)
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
        Manage Jobs
      </Typography>

      <Stack spacing={3}>
        {jobs.map((job) => {
          const isEditing = editingJobId === job._id;
          const isExpanded = expandedJobIds.includes(job._id);
          const shouldShowLearnMore = job.description.length > 100;

          return (
            <Card key={job._id} elevation={3}>
              <CardContent>
                {isEditing ? (
                  <Stack spacing={2}>
                    <TextField
                      label="Title"
                      fullWidth
                      value={editedJob.title}
                      onChange={(e) =>
                        setEditedJob({ ...editedJob, title: e.target.value })
                      }
                    />
                    <TextField
                      label="Company"
                      fullWidth
                      value={editedJob.company}
                      onChange={(e) =>
                        setEditedJob({ ...editedJob, company: e.target.value })
                      }
                    />
                    <TextField
                      label="Salary"
                      type="number"
                      fullWidth
                      value={editedJob.salary}
                      onChange={(e) =>
                        setEditedJob({ ...editedJob, salary: e.target.value })
                      }
                    />
                    <TextField
                      label="Description"
                      multiline
                      rows={isExpanded ? 6 : 2}
                      fullWidth
                      value={editedJob.description}
                      onChange={(e) =>
                        setEditedJob({
                          ...editedJob,
                          description: e.target.value,
                        })
                      }
                    />
                  </Stack>
                ) : (
                  <>
                    <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                      {job.title}
                    </Typography>

                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      {isExpanded
                        ? job.description
                        : `${job.description.slice(0, 100)}${
                            job.description.length > 100 ? "..." : ""
                          }`}
                      {shouldShowLearnMore && (
                        <Button
                          size="small"
                          variant="text"
                          sx={{ textTransform: "none", ml: 1 }}
                          onClick={() => toggleExpand(job._id)}
                        >
                          {isExpanded ? "Show Less" : "Learn More"}
                        </Button>
                      )}
                    </Typography>

                    <Typography variant="body1" sx={{ mt: 1 }}>
                      <strong>Company:</strong> {job.company}
                    </Typography>
                    <Typography variant="body1">
                      <strong>Salary:</strong> ₹{job.salary}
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
                      onClick={() => handleSave(job._id)}
                    >
                      Save
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      color="secondary"
                      onClick={() => setEditingJobId(null)}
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
                      onClick={() => handleEditClick(job)}
                    >
                      Edit
                    </Button>
                    <Button
                      size="small"
                      variant="outlined"
                      color="error"
                      onClick={() => handleDelete(job._id)}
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

export default ManageJobs;
