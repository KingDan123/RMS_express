const express=require('express');
const app=express()
const connectDB = require('./config/db');
//const { userController, searchController } = require('./controller.js');
app.use(express.json());
connectDB();

app.listen(process.env.PORT || 3000,() => console.log(`Server running on port ${process.env.PORT}`));

// Import routes
const menuRoutes = require('./routes/menuRoutes.js');
const ordersRoutes = require('./routes/ordersRoutes.js');
const tablesRoutes = require('./routes/tablesRoutes.js');
const inventoryRoutes = require('./routes/inventoryRoutes.js');

// Use routes
app.use('/api/menu', menuRoutes);
app.use('/api/orders', ordersRoutes);
app.use('/api/tables', tablesRoutes);
app.use('/api/inventory', inventoryRoutes);


app.get('/',(req,res)=>{
    res.send('test get');
});