package com.campus.booking.controller;

import com.campus.booking.model.Ticket;
import com.campus.booking.repository.TicketRepository;
import com.campus.booking.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
@CrossOrigin(origins = "*")
public class TicketController {

    @Autowired
    private TicketRepository ticketRepository;

    @Autowired
    private NotificationService notificationService;

    @GetMapping
    public List<Ticket> getAllTickets() {
        return ticketRepository.findAll();
    }

    @PostMapping
    public Ticket raiseTicket(@RequestBody Ticket ticket) {
        Ticket savedTicket = ticketRepository.save(ticket);
        notificationService.createNotification(
            "New Ticket raised: " + ticket.getTitle() + " by " + ticket.getRaisedBy(),
            "TICKET"
        );
        return savedTicket;
    }
}
