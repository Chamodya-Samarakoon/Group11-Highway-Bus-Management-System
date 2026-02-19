package com.example.bus_backend.models;

import com.fasterxml.jackson.annotation.JsonProperty;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.Instant;
import java.util.ArrayList;
import java.util.List;

@Document(collection = "schedules")
public class Schedule {

    @Id
    private String scheduleId;

    private String busId;
    private String routeId;

    // Frontend-compatible fields
    private String code; // e.g., "HB-101"
    private String type; // "Express" or "Regular"
    private Double priceLkr; // ticket price

    // Locations
    private String departureLocation;
    private String arrivalLocation;

    // Time Tracking
    private Instant departureTime;
    private Instant arrivalTime;

    // Operational Details
    private String frequency;
    private Integer totalSeats;
    private Integer availableSeats;

    // --- NEW FIELD: Seat Map Tracking ---
    /**
     * List of seat numbers that are already booked for this specific trip.
     * This ensures seats 16 and 20 stay marked as 'Booked' for future users.
     */
    private List<Integer> filledSeats = new ArrayList<>();

    // --- Constructors ---

    public Schedule() {
    }

    // --- Getters and Setters ---

    @JsonProperty("id")
    public String getScheduleId() {
        return scheduleId;
    }

    public void setScheduleId(String scheduleId) {
        this.scheduleId = scheduleId;
    }

    public String getBusId() {
        return busId;
    }

    public void setBusId(String busId) {
        this.busId = busId;
    }

    public String getRouteId() {
        return routeId;
    }

    public void setRouteId(String routeId) {
        this.routeId = routeId;
    }

    public String getCode() {
        return code;
    }

    public void setCode(String code) {
        this.code = code;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public Double getPriceLkr() {
        return priceLkr;
    }

    public void setPriceLkr(Double priceLkr) {
        this.priceLkr = priceLkr;
    }

    // "from" alias for departureLocation (frontend compatibility)
    @JsonProperty("from")
    public String getDepartureLocation() {
        return departureLocation;
    }

    @JsonProperty("from")
    public void setDepartureLocation(String departureLocation) {
        this.departureLocation = departureLocation;
    }

    // "to" alias for arrivalLocation (frontend compatibility)
    @JsonProperty("to")
    public String getArrivalLocation() {
        return arrivalLocation;
    }

    @JsonProperty("to")
    public void setArrivalLocation(String arrivalLocation) {
        this.arrivalLocation = arrivalLocation;
    }

    public Instant getDepartureTime() {
        return departureTime;
    }

    public void setDepartureTime(Instant departureTime) {
        this.departureTime = departureTime;
    }

    public Instant getArrivalTime() {
        return arrivalTime;
    }

    public void setArrivalTime(Instant arrivalTime) {
        this.arrivalTime = arrivalTime;
    }

    public String getFrequency() {
        return frequency;
    }

    public void setFrequency(String frequency) {
        this.frequency = frequency;
    }

    @JsonProperty("seatsTotal")
    public Integer getTotalSeats() {
        return totalSeats;
    }

    @JsonProperty("seatsTotal")
    public void setTotalSeats(Integer totalSeats) {
        this.totalSeats = totalSeats;
    }

    @JsonProperty("seatsAvailable")
    public Integer getAvailableSeats() {
        return availableSeats;
    }

    @JsonProperty("seatsAvailable")
    public void setAvailableSeats(Integer availableSeats) {
        this.availableSeats = availableSeats;
    }

    // --- New Getters and Setters for filledSeats ---
    public List<Integer> getFilledSeats() {
        return filledSeats;
    }

    public void setFilledSeats(List<Integer> filledSeats) {
        this.filledSeats = filledSeats;
    }
}