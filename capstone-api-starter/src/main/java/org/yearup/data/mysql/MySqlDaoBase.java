package org.yearup.data.mysql;

import java.sql.Connection;
import java.sql.SQLException;

import javax.sql.DataSource;

public abstract class MySqlDaoBase
{
    private DataSource dataSource;

    public MySqlDaoBase(DataSource dataSource)
    {
        this.dataSource = dataSource;
    }

    protected Connection getConnection() throws SQLException
    {
        return dataSource.getConnection();
    }
}
