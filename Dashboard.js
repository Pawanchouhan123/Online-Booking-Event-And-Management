import React, { useEffect, useState } from 'react';
import { Container, Typography, Box, Grid, Card, CardContent, Button, Divider, Dialog, DialogTitle, DialogContent, DialogActions, ToggleButton, ToggleButtonGroup } from '@mui/material';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function Dashboard() {
  const [bookings, setBookings] = useState([]);
  const [events, setEvents] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false); // Replace with real auth check
  const navigate = useNavigate();
  const [seatDialogOpen, setSeatDialogOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedSeat, setSelectedSeat] = useState('');
  const [seatPrice, setSeatPrice] = useState(0);

  // Example seat map and prices
  const seatMap = [
    { id: 'A1', price: 2000 },
    { id: 'A2', price: 2000 },
    { id: 'B1', price: 1500 },
    { id: 'B2', price: 1500 },
    { id: 'C1', price: 1000 },
    { id: 'C2', price: 1000 }
  ];

  useEffect(() => {
    // Fetch bookings and events (admin/user demo)
    axios.get('http://localhost:5000/api/bookings').then(res => setBookings(res.data));
    axios.get('http://localhost:5000/api/events').then(res => {
      // Add static events for demo
      const demoEvents = [
        {
          _id: 'demo-neha-kakkar',
          title: 'Neha Kakkar Live Concert',
          date: new Date('2020-12-10T19:00:00'),
          location: 'Bhopal',
          price: 1500,
          description: 'Live performance by Neha Kakkar',
        },
        {
          _id: 'demo-honey-singh',
          title: 'Honey Singh Live Concert',
          date: new Date('2020-12-12T19:00:00'),
          location: 'Bhopal',
          price: 2000,
          description: 'Live performance by Honey Singh',
        },
        {
          _id: 'demo-mikka-singh',
          title: 'Mikka Singh Live Concert',
          date: new Date('2020-12-14T19:00:00'),
          location: 'Bhopal',
          price: 1800,
          description: 'Live performance by Mikka Singh',
        }
      ];
      const eventsWithDemo = [...demoEvents, ...res.data];
      setEvents(eventsWithDemo);
    });
    // setIsAdmin(true) if user is admin (demo)
  }, []);

  // Logout handler
  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const handleBookClick = (event) => {
    setSelectedEvent(event);
    setSeatDialogOpen(true);
    setSelectedSeat('');
    setSeatPrice(0);
  };

  const handleSeatSelect = (event, seatId) => {
    setSelectedSeat(seatId);
    const seat = seatMap.find(s => s.id === seatId);
    setSeatPrice(seat ? seat.price : 0);
  };

  const handleConfirmBooking = () => {
    // Here you would send booking info to backend
    setSeatDialogOpen(false);
    // Optionally show a success message
  };

  return (
    <Container maxWidth="lg">
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 6, mb: 4 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>Dashboard</Typography>
          <Typography variant="subtitle1" color="text.secondary" gutterBottom>
            Welcome to your dashboard. Manage events, view bookings, and access admin controls.
          </Typography>
        </Box>
        <Button variant="outlined" color="error" onClick={handleLogout}>Logout</Button>
      </Box>
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Card sx={{ minHeight: 300 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>My Bookings</Typography>
              <Divider sx={{ mb: 2 }} />
              {bookings.length === 0 ? (
                <Typography>No bookings found.</Typography>
              ) : (
                bookings.map(b => (
                  <Box key={b._id} sx={{ mb: 2, p: 2, border: '2px solid #1976d2', borderRadius: 3, background: '#e3f2fd', boxShadow: 2 }}>
                    <Typography variant="h6" color="primary" fontWeight={700} sx={{ mb: 1 }}>🎫 Event Ticket</Typography>
                    <Divider sx={{ mb: 2 }} />
                    <Typography><b>Event:</b> {b.event?.title}</Typography>
                    <Typography><b>Date:</b> {new Date(b.event?.date).toLocaleString()}</Typography>
                    <Typography><b>Location:</b> {b.event?.location}</Typography>
                    <Typography><b>Price:</b> ${b.event?.price}</Typography>
                    <Typography><b>Status:</b> {b.status}</Typography>
                    <Box sx={{ mt: 2, p: 1, background: '#fff', borderRadius: 1, border: '1px dashed #1976d2' }}>
                      <Typography variant="body2" color="secondary">Show this ticket at the event entrance.</Typography>
                    </Box>
                  </Box>
                ))
              )}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card sx={{ minHeight: 300, boxShadow: 4, borderRadius: 4, background: '#f5faff' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', fontWeight: 700 }}>Event Management</Typography>
              <Divider sx={{ mb: 2 }} />
              {isAdmin && (
                <Button variant="contained" color="primary" sx={{ mb: 2, borderRadius: 2 }}>Create New Event</Button>
              )}
              {events.length === 0 ? (
                <Typography>No events found.</Typography>
              ) : (
                events.map(e => (
                  <Box key={e._id} sx={{ mb: 2, p: 2, border: '1px solid #90caf9', borderRadius: 3, background: '#e3f2fd', boxShadow: 2 }}>
                    <Typography variant="subtitle1" fontWeight={700} sx={{ color: '#1976d2' }}>{e.title}</Typography>
                    <Typography><b>Date:</b> {new Date(e.date).toLocaleString()}</Typography>
                    <Typography><b>Location:</b> {e.location}</Typography>
                    <Typography><b>Price:</b> ${e.price}</Typography>
                    {isAdmin && (
                      <Box sx={{ mt: 1 }}>
                        <Button size="small" variant="outlined" color="info" sx={{ mr: 1, borderRadius: 2 }}>Edit</Button>
                        <Button size="small" variant="outlined" color="error" sx={{ borderRadius: 2 }}>Delete</Button>
                      </Box>
                    )}
                    <Button variant="contained" color="primary" sx={{ mt: 1, borderRadius: 2 }}>Book Now</Button>
                  </Box>
                ))
              )}
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={12}>
          <Card sx={{ minHeight: 300, mb: 4, boxShadow: 4, borderRadius: 4, background: '#f5faff' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', fontWeight: 700 }}>Upcoming Events</Typography>
              <Divider sx={{ mb: 2 }} />
              {events.length === 0 ? (
                <Typography>No upcoming events found.</Typography>
              ) : (
                <Grid container spacing={2}>
                  {events.map(e => (
                    <Grid item xs={12} sm={6} md={4} key={e._id}>
                      <Card sx={{ p: 2, border: '1px solid #90caf9', borderRadius: 3, background: '#e3f2fd', boxShadow: 2 }}>
                        <CardContent>
                          <Typography variant="subtitle1" fontWeight={700} sx={{ color: '#1976d2' }}>{e.title}</Typography>
                          <Typography><b>Date:</b> {new Date(e.date).toLocaleString()}</Typography>
                          <Typography><b>Location:</b> {e.location}</Typography>
                          <Typography><b>Price:</b> ${e.price}</Typography>
                          <Button variant="contained" color="primary" sx={{ mt: 1, borderRadius: 2 }} onClick={() => handleBookClick(e)}>Book Now</Button>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                </Grid>
              )}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      <Box sx={{ mt: 4, p: 2, border: '2px dashed #1976d2', borderRadius: 2, background: '#e3f2fd' }}>
        <Typography variant="h6" color="primary">Payment Gateway (Demo)</Typography>
        <Typography>Integrate Stripe, Razorpay, or PayPal here for real payments.</Typography>
        <Button variant="contained" color="secondary" sx={{ mt: 2 }}>Pay Now</Button>
      </Box>
      {/* Seat selection dialog */}
      <Dialog open={seatDialogOpen} onClose={() => setSeatDialogOpen(false)}>
        <DialogTitle>Select Your Seat</DialogTitle>
        <DialogContent>
          <Typography variant="subtitle1" sx={{ mb: 2 }}>Seating Area</Typography>
          <ToggleButtonGroup
            value={selectedSeat}
            exclusive
            onChange={handleSeatSelect}
            aria-label="seat selection"
            sx={{ mb: 2 }}
          >
            {seatMap.map(seat => (
              <ToggleButton key={seat.id} value={seat.id} aria-label={seat.id} sx={{ m: 1 }}>
                {seat.id} (${seat.price})
              </ToggleButton>
            ))}
          </ToggleButtonGroup>
          {selectedSeat && (
            <Typography variant="body1" sx={{ mt: 2 }}>
              Selected Seat: <b>{selectedSeat}</b> — Price: <b>${seatPrice}</b>
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setSeatDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleConfirmBooking} disabled={!selectedSeat} variant="contained" color="primary">Confirm Booking</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}