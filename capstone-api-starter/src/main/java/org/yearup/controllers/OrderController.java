package org.yearup.controllers;

import java.security.Principal;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.yearup.data.OrderDao;
import org.yearup.data.UserDao;
import org.yearup.models.Order;
import org.yearup.models.User;

@RestController
@RequestMapping("/orders")
public class OrderController
{
    private final OrderDao orderDao;
    private final UserDao userDao;

    public OrderController(OrderDao orderDao, UserDao userDao)
    {
        this.orderDao = orderDao;
        this.userDao = userDao;
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Order checkout(Principal principal)
    {
        try
        {
            User user = userDao.getByUserName(principal.getName());
            return orderDao.create(user.getId());
        }
        catch (Exception e)
        {
            throw new ResponseStatusException(
                HttpStatus.INTERNAL_SERVER_ERROR,
                "Checkout failed"
            );
        }
    }
}
