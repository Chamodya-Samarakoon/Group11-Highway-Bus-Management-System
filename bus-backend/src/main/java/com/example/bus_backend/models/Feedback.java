package com.example.bus_backend.models;

import com.fasterxml.jackson.annotation.JsonProperty;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.Instant;

@Document("feedback")
public class Feedback {
    @Id
    private String feedbackID;
    private String passengerID;
    private String message;
    private int rating;
    private Instant date;
    private String response;

    // Frontend-compatible fields
    private String type;        // "Feedback" or "Complaint"
    private String busNumber;   // optional bus number
    private String subject;     // brief summary
    private String status;      // "NEW", "IN_PROGRESS", "RESOLVED"
    private Instant createdAt;  // when submitted

    @JsonProperty("id")
    public String getFeedbackID() { return feedbackID; }
    public void setFeedbackID(String feedbackID) { this.feedbackID = feedbackID; }

    public String getPassengerID() { return passengerID; }
    public void setPassengerID(String passengerID) { this.passengerID = passengerID; }

    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }

    public int getRating() { return rating; }
    public void setRating(int rating) { this.rating = rating; }

    public Instant getDate() { return date; }
    public void setDate(Instant date) { this.date = date; }

    public String getResponse() { return response; }
    public void setResponse(String response) { this.response = response; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public String getBusNumber() { return busNumber; }
    public void setBusNumber(String busNumber) { this.busNumber = busNumber; }

    public String getSubject() { return subject; }
    public void setSubject(String subject) { this.subject = subject; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public Instant getCreatedAt() { return createdAt; }
    public void setCreatedAt(Instant createdAt) { this.createdAt = createdAt; }
}
