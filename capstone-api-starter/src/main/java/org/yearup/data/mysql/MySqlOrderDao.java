package org.yearup.data.mysql;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.sql.Statement;

import javax.sql.DataSource;

import org.springframework.stereotype.Component;
import org.yearup.data.OrderDao;
import org.yearup.data.ShoppingCartDao;
import org.yearup.models.Order;
import org.yearup.models.ShoppingCart;
import org.yearup.models.ShoppingCartItem;

@Component
public class MySqlOrderDao extends MySqlDaoBase implements OrderDao
{
    private final ShoppingCartDao shoppingCartDao;

    public MySqlOrderDao(DataSource dataSource, ShoppingCartDao shoppingCartDao)
    {
        super(dataSource);
        this.shoppingCartDao = shoppingCartDao;
    }

    @Override
    public Order create(int userId)
    {
        ShoppingCart cart = shoppingCartDao.getByUserId(userId);

        if (cart.getItems().isEmpty())
        {
            throw new RuntimeException("Cart is empty");
        }

        String orderSql = """
            INSERT INTO orders (user_id, date)
            VALUES (?, NOW())
        """;

        try (Connection conn = getConnection())
        {
            conn.setAutoCommit(false);

            PreparedStatement orderStmt =
                conn.prepareStatement(orderSql, Statement.RETURN_GENERATED_KEYS);
            orderStmt.setInt(1, userId);
            orderStmt.executeUpdate();

            ResultSet keys = orderStmt.getGeneratedKeys();
            keys.next();
            int orderId = keys.getInt(1);

            // ✅ CORRECT TABLE NAME
            String itemSql = """
                INSERT INTO order_line_items
                (order_id, product_id, sales_price, quantity, discount)
                VALUES (?, ?, ?, ?, 0)
            """;

            for (ShoppingCartItem item : cart.getItems().values())
            {
                PreparedStatement itemStmt = conn.prepareStatement(itemSql);
                itemStmt.setInt(1, orderId);
                itemStmt.setInt(2, item.getProduct().getProductId());
                itemStmt.setBigDecimal(3, item.getProduct().getPrice());
                itemStmt.setInt(4, item.getQuantity());
                itemStmt.executeUpdate();
            }


            shoppingCartDao.clearCart(userId);
            conn.commit();

            Order order = new Order();
            order.setOrderId(orderId);
            order.setUserId(userId);
            return order;
        }
        catch (SQLException e)
        {
            throw new RuntimeException("Checkout failed", e);
        }
    }
}
