import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Card, CardContent, CardMedia, Typography, Button, Container, Box } from '@mui/material';

export default function EventCard() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [bookingMsg, setBookingMsg] = useState('');
  const [showTicket, setShowTicket] = useState(false);
  const [ticket, setTicket] = useState(null);

  useEffect(() => {
    axios.get(`http://localhost:5000/api/events`).then(res => {
      const found = res.data.find(e => e._id === id);
      setEvent(found);
    });
  }, [id]);

  const handleBook = async () => {
    try {
      // For demo, userId is hardcoded. In production, get from auth.
      const res = await axios.post('http://localhost:5000/api/bookings', { eventId: id, userId: 'demo-user-id' });
      setBookingMsg('Booking successful!');
      setShowTicket(true);
      setTicket({
        time: event.date,
        price: event.price,
        location: event.location,
        title: event.title
      });
    } catch (err) {
      setBookingMsg('Booking failed');
    }
  };

  if (!event) return <Container><Typography>Loading...</Typography></Container>;

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 4 }}>
        <Card>
          {event.image && <CardMedia component="img" height="200" image={event.image} alt={event.title} />}
          <CardContent>
            <Typography variant="h5">{event.title}</Typography>
            <Typography>{event.description}</Typography>
            <Typography>Location: {event.location}</Typography>
            <Typography>Date: {new Date(event.date).toLocaleString()}</Typography>
            <Typography>Price: ${event.price}</Typography>
            <Button variant="contained" sx={{ mt: 2 }} onClick={handleBook}>Book Event</Button>
            {bookingMsg && <Typography sx={{ mt: 2 }}>{bookingMsg}</Typography>}
            {showTicket && ticket && (
              <Box sx={{ mt: 4, p: 2, border: '1px solid #ccc', borderRadius: 2, background: '#f9f9f9' }}>
                <Typography variant="h6">Your Ticket</Typography>
                <Typography>Event: {ticket.title}</Typography>
                <Typography>Time: {new Date(ticket.time).toLocaleString()}</Typography>
                <Typography>Price: ${ticket.price}</Typography>
                <Typography>Location: {ticket.location}</Typography>
              </Box>
            )}
          </CardContent>
        </Card>
      </Box>
    </Container>
  );
}
